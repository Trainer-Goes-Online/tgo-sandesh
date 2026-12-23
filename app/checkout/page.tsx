'use client';

/**
 * /checkout
 *
 *   mount            -> trackBeginCheckout() + trackAddToCart()
 *   submit           -> trackInitiateCheckout()
 *                    -> POST /api/razorpay/create-order
 *                    -> new window.Razorpay({...}).open()
 *   handler(payment) -> /book-a-call?p=<payment_id>
 *
 * The handler only navigates. Purchase belongs to the webhook.
 */

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

import { feeLabel } from '@/lib/site';
import { LEGAL } from '@/lib/legal';
import { OFFER_PENDING, START_TITLE } from '@/lib/offer';
import { collectSignals } from '@/lib/client-signals';
import { countryByCode } from '@/lib/countries';
import { trackAddToCart, trackBeginCheckout, trackInitiateCheckout } from '@/lib/track';
import { readVisitor } from '@/lib/visitor-cookie';
import { asset } from '@/app/_landing/asset-version';
import { SiteFooter } from '@/components/shared/SiteFooter';
import { CHRISTMAS_BAR, ChristmasBar } from './ChristmasBar';
import { PaymentLogos } from '@/components/shared/PaymentLogos';
import { SpotsLeft } from '@/components/shared/SpotsLeft';
import {
  ArrowRightIcon,
  CardIcon,
  CheckIcon,
  LockIcon,
} from '@/components/shared/icons';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

// Side-profile crop from the event photo until a portrait is supplied.
const PHOTO_SRC = '/sandesh/headshot.webp';

/** Razorpay renders `image` in its own iframe, so it must be an absolute url. */
const SQUARE_LOGO = '/sandesh/square.png';

/* Only what START_SCOPE states; lib/offer.ts has no covers for this call yet. */
const INCLUDED: { n: string; t: string; d: string }[] = [
  { n: '01', t: 'Your 1-on-1 call with Sandesh', d: 'Your Permanent Physique Strategy Call, booked directly with Sandesh Soans.' },
  {
    n: '02',
    t: 'Your choice, after the call',
    d: 'The Last Restart™ programme is separate. You decide whether to join only after this call.',
  },
];

const RZP_SDK = 'https://checkout.razorpay.com/v1/checkout.js';

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false);
    if (window.Razorpay) return resolve(true);
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${RZP_SDK}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const el = document.createElement('script');
    el.src = RZP_SDK;
    el.async = true;
    el.onload = () => resolve(true);
    el.onerror = () => resolve(false);
    document.body.appendChild(el);
  });
}

/* ISO-2 travels with the dial code: Meta wants the country as alpha-2. */
const COUNTRIES: { iso: string; dial: string; label: string }[] = [
  { iso: 'in', dial: '+91', label: 'India (+91)' },
  { iso: 'sg', dial: '+65', label: 'Singapore (+65)' },
  { iso: 'ae', dial: '+971', label: 'UAE (+971)' },
  { iso: 'sa', dial: '+966', label: 'Saudi Arabia (+966)' },
  { iso: 'qa', dial: '+974', label: 'Qatar (+974)' },
  { iso: 'om', dial: '+968', label: 'Oman (+968)' },
  { iso: 'kw', dial: '+965', label: 'Kuwait (+965)' },
  { iso: 'bh', dial: '+973', label: 'Bahrain (+973)' },
  { iso: 'us', dial: '+1', label: 'USA (+1)' },
  { iso: 'ca', dial: '+1', label: 'Canada (+1)' },
  { iso: 'gb', dial: '+44', label: 'UK (+44)' },
  { iso: 'ie', dial: '+353', label: 'Ireland (+353)' },
  { iso: 'au', dial: '+61', label: 'Australia (+61)' },
  { iso: 'nz', dial: '+64', label: 'New Zealand (+64)' },
  { iso: 'my', dial: '+60', label: 'Malaysia (+60)' },
  { iso: 'hk', dial: '+852', label: 'Hong Kong (+852)' },
  { iso: 'de', dial: '+49', label: 'Germany (+49)' },
  { iso: 'za', dial: '+27', label: 'South Africa (+27)' },
];

/* The landing page's visitor form offers every country. One that is not listed
   above is appended, or that visitor's carried-over number would lose its code. */
function countryOptions(iso: string) {
  if (COUNTRIES.some((c) => c.iso === iso)) return COUNTRIES;
  const c = countryByCode(iso.toUpperCase());
  return [...COUNTRIES, { iso, dial: c.dial, label: `${c.name} (${c.dial})` }];
}

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  phone: string;
};

export default function CheckoutPage() {
  const [f, setF] = useState<Fields>({
    firstName: '',
    lastName: '',
    email: '',
    country: 'in',
    phone: '',
  });
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');

  /* Filled from the landing page's visitor form, if they sent it. Only blanks:
     never over something already typed. */
  useEffect(() => {
    const saved = readVisitor();
    if (!saved) return;
    setF((s) => ({
      firstName: s.firstName || saved.firstName,
      lastName: s.lastName || saved.lastName,
      email: s.email || saved.email,
      ...(s.phone
        ? { country: s.country, phone: s.phone }
        : { country: saved.countryCode.toLowerCase(), phone: saved.phone }),
    }));
  }, []);

  /* The sticky button shows only while the inline one is off screen, so the
     page never shows two copies of the same CTA at once. */
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* The only Meta event a direct arrival gets. Ref-guarded against StrictMode. */
  const arrived = useRef(false);
  useEffect(() => {
    if (arrived.current) return;
    arrived.current = true;
    trackBeginCheckout();
    trackAddToCart();
  }, []);

  const v = useMemo(() => {
    const digits = f.phone.replace(/\D/g, '');
    return {
      firstName: f.firstName.trim().length > 1,
      lastName: f.lastName.trim().length > 0,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()),
      /* Subscriber number only, the dial code comes from the picker. */
      phone: f.country === 'in' ? digits.length === 10 : digits.length >= 7 && digits.length <= 12,
    };
  }, [f]);
  const valid = v.firstName && v.lastName && v.email && v.phone;

  const countries = countryOptions(f.country);
  const dial = countries.find((c) => c.iso === f.country)?.dial ?? '+91';
  const e164 = `${dial}${f.phone}`.replace(/\D/g, '');

  const startPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    setFailed('');
    if (!valid || busy) return;
    setBusy(true);

    trackInitiateCheckout({
      email: f.email.trim(),
      phone: e164,
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      country: f.country,
    });

    try {
      const sdk = await loadRazorpay();
      if (!sdk) throw new Error('sdk');

      const res = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          firstName: f.firstName.trim(),
          lastName: f.lastName.trim(),
          email: f.email.trim(),
          phone: e164,
          country: f.country,
          dialCode: dial,
          ...collectSignals(),
        }),
      });
      const order = await res.json();

      if (!res.ok || !order?.ok) {
        setBusy(false);
        setFailed(
          order?.reason === 'not-configured'
            ? 'Payments are not switched on yet. Nothing has been charged.'
            : 'We could not start the payment. Please try again.',
        );
        return;
      }

      const rzp = new window.Razorpay!({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        /* The REGISTERED name: it is what appears on the card statement. */
        name: LEGAL.entity,
        ...(SQUARE_LOGO ? { image: `${window.location.origin}${asset(SQUARE_LOGO)}` } : {}),
        /* Names the basket the SERVER priced, not the one the browser thinks it ticked. */
        description: START_TITLE,
        prefill: {
          name: `${f.firstName.trim()} ${f.lastName.trim()}`.trim(),
          email: f.email.trim(),
          contact: e164,
        },
        theme: { color: readToken('--brand', '#C6FF00') },
        modal: { ondismiss: () => setBusy(false) },
        handler: (r: { razorpay_payment_id: string }) => {
          window.location.href = `/book-a-call?p=${encodeURIComponent(r.razorpay_payment_id)}`;
        },
      });
      rzp.open();
    } catch {
      setBusy(false);
      setFailed('We could not start the payment. Please try again.');
    }
  };

  return (
    <div className={CHRISTMAS_BAR ? 'sm-pay sm-xmas' : 'sm-pay'}>
      {CHRISTMAS_BAR && <ChristmasBar />}
      <nav className="pay-steps" aria-label="Booking progress">
        <span className="pay-step is-on">
          <span className="pay-step-n">1</span>
          Confirm your call
        </span>
        <span className="pay-step-rail" aria-hidden />
        <span className="pay-step">
          <span className="pay-step-n">2</span>
          Pick your time
        </span>
        <span className="pay-step-rail" aria-hidden />
        <span className="pay-step">
          <span className="pay-step-n">3</span>
          Call booked
        </span>
      </nav>

      <section className="pay-body">
        <div className="wrap">
          {OFFER_PENDING && (
            <div className="pay-pending" role="note">
              <b>Pre-launch · not ready to take money</b>
              <p>
                What this {feeLabel} buys (the call, who takes it, how long it runs and whether
                it is refundable) has not been supplied, so placeholders stand where it should
                be described. Fill <code>lib/offer.ts</code> and set <code>OFFER_PENDING</code>{' '}
                to false.
              </p>
            </div>
          )}

          <div className="pay-grid">
            {/* id is load-bearing: the sticky bar submits this form by `form="pay-form"`. */}
            <form id="pay-form" className="pay-card" onSubmit={startPayment} noValidate>
              <p className="pay-eyebrow">YOUR DETAILS</p>
              <p className="pay-hint">Your booking confirmation is sent here.</p>

              <div className="pay-fields">
                <div className="pay-two">
                  <Field
                    label="First name"
                    type="text"
                    autoComplete="given-name"
                    placeholder="First name"
                    value={f.firstName}
                    onChange={(x) => setF((s) => ({ ...s, firstName: x }))}
                    bad={touched && !v.firstName}
                  />
                  <Field
                    label="Last name"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Last name"
                    value={f.lastName}
                    onChange={(x) => setF((s) => ({ ...s, lastName: x }))}
                    bad={touched && !v.lastName}
                  />
                </div>

                <Field
                  label="Email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={f.email}
                  onChange={(x) => setF((s) => ({ ...s, email: x }))}
                  bad={touched && !v.email}
                />

                <label>
                  <span className="f-label">WhatsApp number</span>
                  <div className="pay-phone">
                    <select
                      autoComplete="tel-country-code"
                      aria-label="Country dialling code"
                      value={f.country}
                      onChange={(e) => setF((s) => ({ ...s, country: e.target.value }))}
                    >
                      {countries.map((c) => (
                        <option key={c.iso} value={c.iso}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="98XXX XXXXX"
                      value={f.phone}
                      onChange={(e) => setF((s) => ({ ...s, phone: e.target.value }))}
                      aria-invalid={(touched && !v.phone) || undefined}
                    />
                  </div>
                </label>
              </div>

              {touched && !valid && (
                <p className="pay-error">Please add your name, a working email and a valid number.</p>
              )}
              {failed && <p className="pay-error">{failed}</p>}

              {/* Razorpay's handler is what opens the calendar, so a buyer who
                  closes the tab on "success" is paid with no slot. */}
              <p className="pay-wait">
                <ClockIcon />
                <span>After paying, stay on this page. Your calendar opens within 10 seconds.</span>
              </p>

              <SpotsLeft className="pay-spots" />

              <button type="submit" className="pay-cta" disabled={busy} ref={ctaRef}>
                {busy ? <span>Opening payment</span> : <CtaLabel />}
                <span className="arrow" aria-hidden>
                  <ArrowRightIcon size={13} />
                </span>
              </button>

              <ul className="pay-points">
                <li>
                  <LockIcon />
                  Secure Razorpay checkout
                </li>
                <li>
                  <CardIcon />
                  UPI, cards, netbanking
                </li>
                <li>
                  <CheckIcon size={12} />
                  One-time booking fee
                </li>
              </ul>

              <p className="pay-privacy">
                Your personal data is used to process this payment, to arrange your booking, and
                for the purposes described in our <Link href="/privacy">privacy policy</Link>. See
                our{' '}
                <Link href="/refund">refund &amp; guarantee policy</Link>.
              </p>

              <div className="pay-methods">
                <span className="pay-methods-label">100% secure and safe payments</span>
                <PaymentLogos />
              </div>
            </form>

            <div className="pay-sum-col">
              <WhoPanel />
            </div>
          </div>

          <p className="pay-back">
            <Link href="/">Back to the page</Link>
          </p>
        </div>
      </section>

      {/* Phones only, and only while the inline button is off screen. */}
      <div className={`pay-stuck${stuck ? ' is-on' : ''}`} aria-hidden={!stuck}>
        <button
          type="submit"
          form="pay-form"
          className="pay-stuck-go"
          disabled={busy}
          tabIndex={stuck ? 0 : -1}
        >
          {busy ? <span>Opening payment</span> : <CtaLabel />}
          <span className="arrow" aria-hidden>
            <ArrowRightIcon size={12} />
          </span>
        </button>
      </div>

      <SiteFooter />
    </div>
  );
}

/* Razorpay's sheet takes a literal hex; reading the token keeps it on-theme. */
function readToken(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return /^#[0-9a-f]{3,8}$/i.test(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

/** One label for the pay button and the sticky bar. */
function CtaLabel() {
  return <span>Pay {feeLabel} &amp; Pick My Slot</span>;
}

/**
 * Who the call is with, and what the fee covers. On a phone it sits above the
 * form with the list collapsed; from 1000px it is the sticky right column with
 * the list open and the running total under it.
 */
function WhoPanel() {
  return (
    <div className="who">
      <header className="who-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="who-photo" src={asset(PHOTO_SRC)} alt="Sandesh Soans" width={84} height={84} />
        <div className="who-body">
          <span className="who-eyebrow">Your strategy call is with</span>
          <h1 className="who-name">Sandesh Soans</h1>
          <p className="who-role">Coach to 1,000+ working men · 10+ years</p>
          <p className="who-cred">
            <strong>1,000+</strong> success stories. His method helps working men{' '}
            <strong>lose 10–25 kg</strong> and build a physique they can{' '}
            <strong>maintain for life</strong>.
          </p>
        </div>
      </header>

      <Included />

      {/* Phones only (client, 23 Dec 2026): proof before the form. */}
      <figure className="who-story">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset('/sandesh/client-michael-ajay.webp')}
          alt="Michael Ajay before and after 2 months of coaching with Sandesh"
          width={630}
          height={400}
          loading="lazy"
        />
        <figcaption>
          <span className="who-story-eyebrow">Celebrity client</span>
          <span className="who-story-name">
            Michael Ajay
            <svg className="who-story-tick" viewBox="0 0 24 24" aria-label="Verified on Instagram" role="img">
              <circle cx="12" cy="12" r="11" fill="#3897f0" />
              <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <ul className="who-story-chips">
            <li>
              <strong>312K</strong> Instagram followers
            </li>
            <li>Bigg Boss</li>
            <li>MTV Roadies</li>
          </ul>
          <b>7 kg down in 2 months, while balancing life as a celebrity</b>
          <span className="who-story-q">
            “After his Bigg Boss stint he found himself out of shape. He was spot-on with every plan, and in just 2
            months we shed 7 kilos.”
          </span>
          <span className="who-story-by">Sandesh, on coaching Michael</span>
        </figcaption>
      </figure>

      <div className="who-desk">
        <div className="sum-total">
          <span className="sum-total-label">Total</span>
          <span className="sum-total-fig">{feeLabel}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * <details> hides its children through UA behaviour CSS cannot reliably
 * override, so `open` is driven from a media query: closed on a phone, open
 * and not clickable from 1000px.
 */
function Included() {
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1000px)');
    const apply = () => {
      setLocked(mq.matches);
      setOpen(mq.matches);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  return (
    <details className={`inc${locked ? ' is-locked' : ''}`} open={open}>
      <summary
        className="inc-sum"
        onClick={(e) => {
          e.preventDefault();
          if (!locked) setOpen((o) => !o);
        }}
      >
        <span>What&rsquo;s included in your {feeLabel} strategy call</span>
        <svg
          className="inc-chev"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <ol className="inc-list">
        {INCLUDED.map((i) => (
          <li key={i.n}>
            <span className="inc-n">{i.n}</span>
            <span>
              <b>{i.t}</b>
              <span>{i.d}</span>
            </span>
          </li>
        ))}
      </ol>
    </details>
  );
}

function ClockIcon() {
  return (
    <svg
      className="pay-wait-ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

function Field({
  label,
  type,
  autoComplete,
  placeholder,
  value,
  onChange,
  bad,
  note,
}: {
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  bad: boolean;
  note?: string;
}) {
  return (
    <label>
      <span className="f-label">{label}</span>
      <input
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={bad || undefined}
      />
      {note && <span className="f-note">{note}</span>}
    </label>
  );
}
