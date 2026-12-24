import type { CSSProperties } from 'react';
import { SpotsLeft } from '@/components/shared/SpotsLeft';
import { CtaButton } from './CtaLockup';
import { HeroCard } from './HeroCard';
import { TrustRow } from './TrustRow';

/** BEAT 1 · hero, laid out to Atul's mockup (2026-12-08). Copy: Sandesh, 23 Dec 2026. */

const d = (s: string) => ({ '--d': s }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="sdp-hero">
      <div className="sdp-wrap sdp-hero-inner">
        <div className="sdp-eyebrow-pill" data-sdp-reveal>
          <span>For Working Professionals 30+ Who Keep Restarting Their Fitness Journey</span>
        </div>

        <h1 className="sdp-h1" data-sdp-reveal style={d('.06s')}>
          <span className="sdp-h1-main">
            Lose Up To <span className="sdp-slab">10–15 Kgs</span> in 90 Days.
          </span>{' '}
          <span className="sdp-h1-after">Then Never Restart Again!</span>
        </h1>

        <p className="sdp-hero-tagline" data-sdp-reveal style={d('.1s')}>
          Our Permanent Physique Method is made for working men who travel, work late, eat out, and never have a
          fixed schedule.
        </p>

        <div data-sdp-reveal style={d('.14s')}>
          <HeroCard />
        </div>

        <div className="sdp-hero-cta" data-sdp-reveal style={d('.2s')}>
          <CtaButton />
          <SpotsLeft />
        </div>

        <div data-sdp-reveal style={d('.26s')}>
          <TrustRow />
        </div>
      </div>
    </section>
  );
}
