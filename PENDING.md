# tgo-sandesh-restart · PENDING

VSL funnel for Sandesh Soans: "The 1-on-1 Permanent Physique Strategy Call", ₹97, into
The Last Restart™ (90-day 1-on-1 coaching). Built by LAUNCH (VSL mode) on 2026-12-07,
landing by SHAPE. Copy source (Atul's, verbatim): `funnel-copy/source.md`.
Commerce cloned from tgo-dinesh (standard events + `Schedule`, flat notes, `notes.kind` gate,
edge attribution); its ₹497 add-on and the retired occupation field are removed.

Surfaces: `/` landing · `/checkout` · `/book-a-call` · `/thank-you` ·
`/privacy` · `/terms` · `/refund` · one `SiteFooter` on every surface.

Nothing below is invented. Every open item is UNKNOWN until Atul or Sandesh supplies it.

---

## 1 · Blocks money or a booking

- [ ] **Env values** (`.env.example` → `.env.local` + Vercel): all of Razorpay, Meta, GA4, Clarity, Pabbly, `NEXT_PUBLIC_SITE_URL`.
- [ ] **Visitor form webhook.** `PABBLY_VISITOR_WEBHOOK_URL` (`.env.local` + Vercel): the Pabbly workflow for the landing page's visitor form (the modal with four questions). Separate from `PABBLY_WEBHOOK_URL`, which only receives sales. Until it is set, the form shows visitors a "could not send" message.
- [ ] **Cal.com event.** `lib/booking.ts` `CAL_LINK = 'transformmebro/1-1-physique-transformation'` is carried from the old funnel (the free Extreme or Nothing call). Confirm it is the event for this ₹97 strategy call, or send the new one. Leave the event type's own redirect EMPTY in Cal, or `Schedule` never fires and the buyer skips `/thank-you`.
- [ ] **What the ₹97 call covers.** `START_COVERS` in `lib/offer.ts` is empty, so the checkout shows `[TODO: the line items this ₹97 includes]` (desktop) and the thank-you shows a "Pre-launch · this section is not written yet" note. The copy never describes the call itself. `START_DURATION` (call length) is empty and simply hidden.

## 2 · Carried from the old funnel, confirm still true

- Legal facts in `lib/legal.ts` from tgo-sandesh (Atul, 4 Sep 2026): TRANSFORMMEBRO PVT LTD., 201 SRK Habitat Bengaluru, +91 81051 95782, support@transformmebro.com, jurisdiction Bengaluru, Karnataka. `effectiveDate` 7 December 2026.
- ₹97 fee terms: the checkout scope note (`START_SCOPE`) and Refund §1 ("non-refundable", "separate from the programme") are the old policy's booking-fee clause with the new names.
- Footer disclaimer is the house standard (no client disclaimer exists).

## 3 · Assets

All in `public/`, every path through `asset()`; bump `ASSET_V` in `app/_landing/asset-version.ts` on any swap.

- [x] **Video testimonials** (`app/_landing/ConversationWall.tsx`): the old funnel's 15 Vimeo films (develop branch, same order), posters from Vimeo in `public/testimonials/`. The copy's 4 Instagram links are not used.
- [ ] **Before/afters**: `ba-01..09` (the old funnel's 9 transformmebro "Success Stories" cards) are assumed to be the copy's 9 Instagram posts, in order. Confirm or send the right images (`BEFORE_AFTERS` in `Transformations.tsx`).
- [ ] **Hero infographic** is the doc's 406px image, shown at most 406px wide. Send an export at least 812px wide.
- [ ] **Journey frame 5** (two men in a gym) exists only inside the low-res strip.
- Image2 (before/after of Sandesh) is rebuilt from the full-size `sandesh/story-1.webp` and `sandesh/portrait.webp`. Checkout chip and Razorpay sheet image are face crops of the portrait (`sandesh/chip.webp`, `sandesh/square.png`).

## 4 · Build flags (not edited, for Atul)

- CTA block repeated after the guarantee and at the finale (the copy places it only after the hero and after For You If). Label verbatim.
- Finale repeats the opening lines (the copy has no closing section).
- The copy's 01 to 08 numbering on the deliverables is dropped (icon per card, house rule); For You If keeps 01 to 05.
- The guarantee footnote and the two guarantee FAQs say "subject to the guarantee terms and conditions"; no such terms exist yet. The Refund Policy reproduces the copy's guarantee text and the two FAQ answers verbatim and nothing more.
- No occupation field and no `QualifiedLead`: the audience is working men only, so the split has nothing to segment.
- Pay button: "Book My Consultation Now - ₹97" (house VSL label).
- Fonts load from `next/font/google` (Barlow Condensed + Inter), so the build fetches Google Fonts.

## 5 · To go live

1. `npm install`, then `npx tsc --noEmit --incremental false` and `npm run build` (none run by LAUNCH).
2. Domain: apex as Vercel's primary, then `curl -sS -o /dev/null -D - https://<domain> | grep -iE '^HTTP/|^location:'`; `NEXT_PUBLIC_SITE_URL` = the host returning 200, no trailing slash.
3. Fill `.env.local` and Vercel env.
4. Razorpay → Settings → Webhooks: register `https://<domain>/api/razorpay/webhook` for `payment.captured`; its secret is `RAZORPAY_WEBHOOK_SECRET` (not the API keys). The webhook only acts on `notes.kind = 'sandesh_restart'` and returns 200 for anything else.
5. Meta: test purchase with `META_CAPI_TEST_EVENT_CODE`, check `Purchase`, `Lead` (submit the landing page visitor form) and (after a test booking) `Schedule` in Test Events, then **delete the test code**. Set `Purchase` and `Schedule` as AEM priority events.
6. Pabbly: POST a sample with `is_test: true`, map every column, then one with `is_test: false`.
7. GA4 + Clarity ids into env (Clarity script id is `ms-clarity`).
8. One real ₹97 payment end to end: checkout → Razorpay → `/book-a-call` → Cal → `/thank-you`.
