import type { CSSProperties } from 'react';
import { asset } from './asset-version';
import { ArrowRightIcon } from './icons';
import { SectionMasthead } from './SectionMasthead';
import { Journey } from './Stories';

/**
 * BEAT 5 · the man behind the method (DARK: authority). Copy order: the
 * headline, his before/after, the name line, the journey strip, the bio.
 *
 * The before/after is the copy's image2 rebuilt from its two full-size
 * originals (the supplied composite is 423px wide). The bio is first-person
 * story told in third person, prose with no list inside it, so it is TEXT.
 */
type Pic = { src: string; w: number; h: number; alt: string; pos: string };

const PAIR: [Pic, Pic] = [
  { src: '/sandesh/story-1.webp', w: 900, h: 1200, alt: 'Sandesh before: a skinny teenager, flexing', pos: '50% 30%' },
  { src: '/sandesh/portrait.webp', w: 950, h: 1689, alt: 'Sandesh after: seated in the gym in a navy tank', pos: '50% 38%' },
];

function PairShot({ p }: { p: Pic }) {
  return (
    <figure className="sdp-pair-shot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(p.src)}
        alt={p.alt}
        width={p.w}
        height={p.h}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: p.pos }}
      />
    </figure>
  );
}

export function Expert() {
  return (
    <section id="coach" className="sdp-coach sdp-dark">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              He Did It The Natural Way. <br className="sdp-br-desk" />
              No Steroids. No Crash Diets. <br className="sdp-br-desk" />
              <em>Now He Helps Busy Men Get Fit Without Either</em>
            </>
          }
          delay=".06s"
        />

        <div className="sdp-pair" data-sdp-reveal>
          <PairShot p={PAIR[0]} />
          <span className="sdp-pair-arrow" aria-hidden>
            <ArrowRightIcon size={20} />
          </span>
          <PairShot p={PAIR[1]} />
        </div>

        <p className="sdp-coach-name" data-sdp-reveal>
          <b>SANDESH SOANS</b> <span className="sdp-coach-name-sep">-</span> The Man Behind{' '}
          <em>The Last Restart</em>
        </p>

        <div className="sdp-journey-wrap" data-sdp-reveal style={{ '--d': '.08s' } as CSSProperties}>
          <Journey />
        </div>

        <div className="sdp-coach-body" data-sdp-reveal>
          <p className="lede">
            Sandesh earned 4 Natural Bodybuilding Pro Cards without steroids, shortcuts or a coach. That&apos;s
            exactly why he&apos;ll never put you on extreme diets or punishing routines: he knows what actually works
            naturally, and what a busy man can realistically keep doing.
          </p>
          <p>
            But after 10+ years of coaching, he recognised a fundamental problem: most fitness programmes teach
            people how to transform their physique, but rarely teach them how to maintain it around the demands of
            everyday life.
          </p>
          <p>
            <strong>That&apos;s why he created The Last Restart™</strong>, a Permanent Physique Transformation Method
            designed to help working men achieve the physique they&apos;ve always wanted, around the life they already
            have, and develop the knowledge to maintain it independently.
          </p>
        </div>
      </div>
    </section>
  );
}
