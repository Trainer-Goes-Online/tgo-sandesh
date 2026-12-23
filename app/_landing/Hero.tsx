import type { CSSProperties } from 'react';
import { SpotsLeft } from '@/components/shared/SpotsLeft';
import { CtaButton } from './CtaLockup';
import { HeroCard } from './HeroCard';
import { ShieldCheckIcon } from './icons';
import { TrustRow } from './TrustRow';

/** BEAT 1 · hero, laid out to Atul's mockup (2026-12-08). */

const d = (s: string) => ({ '--d': s }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="sdp-hero">
      <div className="sdp-wrap sdp-hero-inner">
        <p className="sdp-hero-kicker" data-sdp-reveal>
          To help you build a physique that lasts &amp; make this
        </p>
        <p className="sdp-hero-hook" data-sdp-reveal style={d('.03s')}>
          <span className="sdp-slab">The Last Restart You’ll Ever Need.</span>
        </p>

        <div className="sdp-eyebrow-pill" data-sdp-reveal style={d('.06s')}>
          <span className="sdp-pill-icon" aria-hidden>
            <ShieldCheckIcon size={16} />
          </span>
          <span>Backed By 100% Results Guarantee + 6-Month Results Protection Guarantee</span>
        </div>

        <h1 className="sdp-h1" data-sdp-reveal style={d('.1s')}>
          <span className="sdp-h1-pre">Coach To 1,000+ Working Men Reveals His</span>{' '}
          <span className="sdp-h1-main">
            <span className="sdp-slab">Permanent</span>{' '}<span style={{ whiteSpace: 'nowrap' }}>Fat-Loss</span> Method
          </span>{' '}
          <span className="sdp-h1-sub">
            To Help Men In Their 30s &amp; 40s <span className="sdp-slab">Lose 10–25 Kgs</span> Without Crash Diets
            Or 2-Hour Gym Sessions
          </span>
        </h1>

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
