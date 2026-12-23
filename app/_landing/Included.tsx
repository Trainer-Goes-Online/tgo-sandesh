import type { CSSProperties, ReactNode } from 'react';
import {
  AwardIcon,
  BookIcon,
  ChatSupportIcon,
  CutleryIcon,
  DumbbellIcon,
  PlaneIcon,
  PlateIcon,
  TrendIcon,
} from './icons';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 7 · the programme (§3 accumulation, LIGHT). Eight components that run
 * together, so one distinct glyph per card and NO ordinal (blueprint beat
 * 7): the copy's "01." to "08." are dropped. Titles and descriptions verbatim.
 */
const ITEMS: { title: string; desc: string; icon: ReactNode }[] = [
  {
    title: 'PERSONAL 1-ON-1 COACHING WITH SANDESH',
    desc: 'Work directly with Sandesh throughout your transformation, with every decision tailored to your physique, progress and lifestyle.',
    icon: <AwardIcon />,
  },
  {
    title: 'PRECISION NUTRITION WITH YOUR REGULAR FOOD',
    desc: 'Personalised macro and micronutrient planning built around your regular dal, roti, rice, sabzi and food preferences.',
    icon: <PlateIcon />,
  },
  {
    title: 'CAREER-COMPATIBLE TRAINING PLAN',
    desc: 'Gym or home-based training with frequency, volume and intensity matched to your physique goals, available time and recovery capacity.',
    icon: <DumbbellIcon />,
  },
  {
    title: 'EATING-OUT & SOCIAL OCCASION PLAYBOOK',
    desc: 'Know exactly how to navigate office lunches, client dinners, restaurant meals, weddings and weekend gatherings without undoing your progress.',
    icon: <CutleryIcon />,
  },
  {
    title: 'TRAVEL & BUSY-WEEK PROTOCOL',
    desc: 'Alternative nutrition and training strategies for business trips, hotel stays, demanding work weeks and unexpected schedule changes.',
    icon: <PlaneIcon />,
  },
  {
    title: 'WEEKLY PROGRESS AUDITS & PLAN ADJUSTMENTS',
    desc: 'Weekly reviews with Sandesh to assess your physique, strength, nutrition and adherence, with adjustments based on how your body responds.',
    icon: <TrendIcon />,
  },
  {
    title: 'WHATSAPP SUPPORT & EXERCISE FORM REVIEWS',
    desc: 'Get your questions resolved, exercise technique reviewed and natural supplement requirements assessed throughout your transformation.',
    icon: <ChatSupportIcon />,
  },
  {
    title: 'YOUR LIFETIME PHYSIQUE MAINTENANCE PLAYBOOK',
    desc: 'A personalised framework to manage your nutrition, training and body composition independently, without needing to depend on a coach forever.',
    icon: <BookIcon />,
  },
];

export function Included() {
  return (
    <section id="programme" className="sdp-prog sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          eyebrow="The Permanent Physique Transformation Programme"
          title={
            <>
              Everything You Need To Build Your Physique. <br className="sdp-br-desk" />
              <em>And Keep It.</em>
            </>
          }
          sub="90 days of personalised 1-on-1 coaching with Sandesh Soans."
          delay=".06s"
        />

        <div className="sdp-prog-grid">
          {ITEMS.map((it, i) => (
            <article
              className="sdp-prog-card"
              key={it.title}
              data-sdp-reveal
              style={{ '--d': `${0.04 + (i % 4) * 0.05}s` } as CSSProperties}
            >
              <span className="sdp-prog-icon" aria-hidden>
                {it.icon}
              </span>
              <h3 className="sdp-prog-title">{it.title}</h3>
              <p className="sdp-prog-desc">{it.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
