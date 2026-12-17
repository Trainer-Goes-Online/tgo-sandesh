import crypto from 'crypto';
import { NextResponse, after } from 'next/server';

import { ATTR_COOKIE, readAttrCookie } from '@/lib/attribution-edge';
import { CHECKOUT_CONFIG, capiReady, isTestMode } from '@/lib/checkout-config';
import { countryByCode, toE164 } from '@/lib/countries';
import { sendCapiEvent, sha256Hex } from '@/lib/meta-capi';
import { sendPabblyVisitor, visitorWebhookReady, type VisitorRecord } from '@/lib/pabbly-visitor';
import { readClientIp, readClientUserAgent, readRequestCookie } from '@/lib/request-signals';
import { OTHER, tidy, validateVisitor, type VisitorAnswers } from '@/lib/visitor';

/**
 * The landing page's visitor form: forwarded to its own Pabbly workflow, and
 * reported to Meta as `Lead`. Server-side so the workflow url never reaches the
 * browser, and validated again with the form's own rules because the endpoint
 * is public.
 */

const str = (v: unknown, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** The ad-level parameters Meta fills into an ad's url. They are read from the
 *  page url first: the stored landing url is capped and may have lost them. */
function readAdParams(...urls: string[]) {
  const queries = urls.map((u) => {
    try {
      return new URL(u).searchParams;
    } catch {
      return new URLSearchParams();
    }
  });
  return (...names: string[]) => {
    for (const q of queries) for (const n of names) if (q.get(n)) return str(q.get(n));
    return '';
  };
}

/** Meta's `Lead`, the only place it fires. No value: nothing was sold. The
 *  profession stays out of it, custom_data being what Meta reads unhashed. */
async function sendLead(v: VisitorRecord) {
  const result = await sendCapiEvent({
    pixelId: CHECKOUT_CONFIG.meta.pixelId,
    accessToken: CHECKOUT_CONFIG.meta.accessToken,
    eventName: 'Lead',
    /* Deterministic, so a retry or a second submit by the same person within
       Meta's 48h window is one lead. */
    eventId: sha256Hex(`${v.email}|Lead`),
    eventSourceUrl: v.event_source_url || CHECKOUT_CONFIG.fallbackEventSourceUrl,
    user: {
      email: v.email,
      phone: v.phone,
      firstName: v.first_name,
      lastName: v.last_name,
      country: v.country_code,
      externalId: v.external_id,
      fbc: v.fbc,
      fbp: v.fbp,
      clientIp: v.client_ip_address,
      clientUserAgent: v.client_user_agent,
    },
    valueRupees: 0,
    currency: CHECKOUT_CONFIG.currency,
    testEventCode: CHECKOUT_CONFIG.meta.testEventCode || undefined,
  });
  if (!result.ok) console.error('[meta] Lead failed', result.status, JSON.stringify(result.body));
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== 'object') throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, reason: 'bad-json' }, { status: 400 });
  }

  const answers: VisitorAnswers = {
    name: str(body.name),
    email: str(body.email),
    countryCode: str(body.countryCode, 2),
    phone: str(body.phone, 30),
    profession: str(body.profession),
    professionOther: str(body.professionOther),
  };
  const errors = validateVisitor(answers);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, reason: 'invalid', errors }, { status: 400 });
  }

  const name = tidy(answers.name);
  const [firstName, ...rest] = name.split(' ');
  const country = countryByCode(answers.countryCode);

  /* The browser's copy first, then the edge cookie, which survives when
     storage is blocked (the Instagram and Facebook in-app browsers). */
  const edge = readAttrCookie(readRequestCookie(req, ATTR_COOKIE));
  const utm = (body.utm && typeof body.utm === 'object' ? body.utm : {}) as Record<string, unknown>;
  const pageUrl = str(body.eventSourceUrl, 2000);
  const landingUrl = str(body.landingUrl, 1000) || str(edge.landingUrl);
  const ad = readAdParams(pageUrl, landingUrl);

  const record: VisitorRecord = {
    lead_id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    name,
    first_name: firstName,
    last_name: rest.join(' '),
    email: answers.email.toLowerCase(),
    phone: toE164(answers.countryCode, answers.phone),
    dial_code: country.dial,
    country_code: country.code,
    country: country.name,
    profession: answers.profession === OTHER ? tidy(answers.professionOther) : answers.profession,

    utm_source: str(utm.source) || str(edge.utmSource),
    utm_medium: str(utm.medium) || str(edge.utmMedium),
    utm_campaign: str(utm.campaign) || str(edge.utmCampaign),
    utm_content: str(utm.content) || str(edge.utmContent),
    utm_term: str(utm.term) || str(edge.utmTerm),
    utm_id: ad('utm_id'),

    fbclid: str(body.fbclid) || str(edge.fbclid),
    fbc: str(body.fbc) || str(readRequestCookie(req, '_fbc')),
    fbp: str(body.fbp) || str(readRequestCookie(req, '_fbp')),
    campaign_id: ad('campaign_id'),
    adset_id: ad('adset_id'),
    ad_id: ad('ad_id'),
    campaign_name: ad('campaign_name'),
    adset_name: ad('adset_name'),
    ad_name: ad('ad_name'),
    placement: ad('placement'),
    site_source_name: ad('site_source_name'),

    external_id: str(body.externalId),
    client_ip_address: readClientIp(req),
    client_user_agent: readClientUserAgent(req),
    event_source_url: pageUrl,
    landing_url: landingUrl,
    referrer: str(body.referrer) || str(edge.referrer),
    is_test: isTestMode(),
  };

  /* After the response, so a slow Meta never keeps the visitor waiting, and
     whatever the webhook does: they submitted either way. */
  if (capiReady()) after(() => sendLead(record));

  if (!visitorWebhookReady()) {
    console.error('[pabbly] PABBLY_VISITOR_WEBHOOK_URL is unset: a visitor form was not delivered');
    return NextResponse.json({ ok: false, reason: 'webhook-not-configured' }, { status: 503 });
  }
  const ok = await sendPabblyVisitor(record);

  return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
}
