import './landing.css';

import { AnnounceStrip } from './AnnounceStrip';
import { Expert } from './Expert';
import { Faq } from './Faq';
import { Finale } from './Finale';
import { ForYouIf } from './ForYouIf';
import { Guarantee } from './Guarantee';
import { Hero } from './Hero';
import { Included } from './Included';
import { Method } from './Method';
import { ScrollReveal } from './ScrollReveal';
import { StickyCta } from './StickyCta';
import { Transformations } from './Transformations';

/**
 * Sandesh Soans · The Last Restart™, the 1-on-1 Permanent Physique Strategy
 * Call. SDP VSL skin, themed in Atul's lime, carbon and off-white palette:
 *
 *   0a announcement strip   the offer's name               black bar
 *   1  hero                 H1 + artwork + CTA + stats     light stage
 *   3/4 proof               b/a rail + video rail          LIGHT-ALT
 *   2  this is for you if   numbered self-recognition      LIGHT
 *   5  the man behind it    pair + journey + bio TEXT      DARK
 *   6  mechanism            4 phases on a spine            LIGHT-ALT
 *   7  programme            §3 eight icon cards            LIGHT
 *   8  double guarantee     two seal cards                 DARK
 *   10 faq                  §5 ruled ledger                LIGHT
 *   11 finale               the peak                       DARK
 *   12 sticky cta           chrome
 *
 * Proof sits above For-You-If because the copy puts it there. Beat 9 (Two
 * Choices) is absent: the copy has none.
 */
export default function LandingPage() {
  return (
    <>
      <main className="sdp-root">
        <ScrollReveal />
        <AnnounceStrip />
        <Hero />
        <Transformations />
        <ForYouIf />
        <Expert />
        <Method />
        <Included />
        <Guarantee />
        <Faq />
        <Finale />
        <StickyCta />
      </main>
    </>
  );
}
