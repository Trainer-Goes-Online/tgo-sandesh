import { feeLabel } from '@/lib/site';

/**
 * What is being sold, read by the checkout, the booking page, the thank-you and
 * the policy pages. Every string is from funnel-copy/source.md unless marked.
 */
export const OFFER_PENDING = false;

/** The checkout line item and the payment sheet. */
export const START_TITLE = 'The 1-on-1 Permanent Physique Strategy Call';

export const START_WITH = 'With Sandesh Soans';

/* ⚠️ Not in the copy. Empty hides it on the thank-you. */
export const START_DURATION = '';

/* ⚠️ Not in the copy: what the call itself covers. Empty renders a visible
   [TODO] on the checkout and a pre-launch note on the thank-you. */
export const START_COVERS: string[] = [];

/* ⚠️ From the ₹97 booking-fee clause of Sandesh's earlier refund policy
   (tgo-sandesh, 4 Sep 2026), names updated to this offer. Confirm it still holds. */
export const START_SCOPE = `The ${feeLabel} is a one-time booking fee for your 1-on-1 Permanent Physique Strategy Call with Sandesh. It is separate from The Last Restart™ programme, which you may choose to join after the call.`;

/* Neutral labels for Razorpay's sheet, the GA4 item and Pabbly. They never reach
   Meta, and are kept apart from START_TITLE so an offer word cannot leak into
   a tracked payload when that is edited. */
export const PRODUCT_LABEL = 'Strategy Call Booking';
export const GA4_ITEM_ID = 'sandesh-restart-call';

export const PROGRAMME_TITLE = 'The Last Restart™';

/** "EVERYTHING YOU NEED TO BUILD YOUR PHYSIQUE. AND KEEP IT.", the 8 deliverables. */
export const PROGRAMME_COMPONENTS = [
  'PERSONAL 1-ON-1 COACHING WITH SANDESH',
  'PRECISION NUTRITION WITH YOUR REGULAR FOOD',
  'CAREER-COMPATIBLE TRAINING PLAN',
  'EATING-OUT & SOCIAL OCCASION PLAYBOOK',
  'TRAVEL & BUSY-WEEK PROTOCOL',
  'WEEKLY PROGRESS AUDITS & PLAN ADJUSTMENTS',
  'WHATSAPP SUPPORT & EXERCISE FORM REVIEWS',
  'YOUR LIFETIME PHYSIQUE MAINTENANCE PLAYBOOK',
] as const;

export const GUARANTEE_NAME = '100% Results Guarantee';

export const GUARANTEES = [
  {
    name: '100% RESULTS GUARANTEE',
    line: "Get Results Or I'll Coach You For Free.",
    body: "Follow the programme for 90 days. If you don't see a visible transformation, I'll continue coaching you for free until you do.*",
  },
  {
    name: '6-MONTH RESULTS PROTECTION GUARANTEE',
    line: 'Your Results Are Protected Even After Your Coaching Ends.',
    body: "If your progress starts slipping within 6 months of completing the programme, I'll personally help you get back on track, without charging you again.*",
  },
] as const;

export const GUARANTEE_FOOTNOTE =
  '*Subject to following the recommended nutrition & training guidelines and meeting the guarantee terms & conditions.';

export const FAQ_WHO = {
  q: 'Will I be coached personally by Sandesh?',
  a: [
    'Yes. Throughout the 90-day programme, Sandesh personally oversees your nutrition, training and physique progression. This includes weekly 1-on-1 check-ins, plan adjustments, exercise form reviews and WhatsApp support. He takes on a limited number of clients to ensure every transformation receives his personal attention.',
  ],
};

export const FAQ_SCHEDULE = {
  q: 'I have a demanding job and unpredictable working hours. Will this work for me?',
  a: [
    "The programme is specifically designed for working men with demanding schedules. Your training frequency, workout duration and nutrition are planned around the time you realistically have. We also build alternative strategies for late meetings, business trips and particularly busy weeks, so a change in schedule doesn't have to mean a break in progress.",
  ],
};

/** What PHASE 01 (MAP) is built from, with the copy's own words for each. */
export const HAVE_READY: { title: string; body: string }[] = [
  {
    title: 'Your work hours',
    body: 'Your transformation is structured around the time you actually have.',
  },
  {
    title: 'Your eating habits',
    body: 'Your regular dal, roti, rice, sabzi and food preferences.',
  },
  {
    title: 'Your training history',
    body: 'Gym or home-based, and your available time and recovery capacity.',
  },
  {
    title: 'Your travel and busy weeks',
    body: 'Business trips, hotel stays, demanding work weeks and unexpected schedule changes.',
  },
  {
    title: 'Your current physique',
    body: 'Where you are now, and the smaller waist, well-developed upper body and visible muscle definition you want.',
  },
];
