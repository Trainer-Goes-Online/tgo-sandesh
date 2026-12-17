'use client';

import { useEffect, useState } from 'react';

import { asset } from '@/app/_landing/asset-version';
import { feeLabel } from '@/lib/site';
import './christmas.css';

/** Temporary Christmas top bar and pay-button colours. Set to false to bring the usual ones back. */
export const CHRISTMAS_BAR = true;

const SANTA = asset('/xmas/santa.webp');
const SANTA_WAIT_MS = 2500;
const TITLE = `₹999 CONSULTATION AT JUST ${feeLabel}!`;

/* eslint-disable @next/next/no-img-element */
export function ChristmasBar() {
  /* wait: empty bar · fly: Santa crosses once · offer: text and snowman */
  const [stage, setStage] = useState<'wait' | 'fly' | 'offer'>('wait');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage('offer');
      return;
    }
    /* Fly only once the picture is ready; on a slow or failed load, skip to the offer. */
    const leaveWait = (next: 'fly' | 'offer') => setStage((s) => (s === 'wait' ? next : s));
    const timer = window.setTimeout(() => leaveWait('offer'), SANTA_WAIT_MS);
    const img = new Image();
    img.onload = () => leaveWait('fly');
    img.onerror = () => leaveWait('offer');
    img.src = SANTA;
    return () => {
      window.clearTimeout(timer);
      img.onload = null;
      img.onerror = null;
    };
  }, []);

  return (
    <div className={`xmas-bar xmas-${stage}`} role="note">
      {/* In the server HTML, so Santa downloads before the page scripts have run. */}
      <link rel="preload" as="image" href={SANTA} />
      <span className="xmas-snow" aria-hidden />
      <span className="xmas-lights xmas-lights-gold" aria-hidden />
      <span className="xmas-lights xmas-lights-green" aria-hidden />
      {stage === 'fly' && (
        <span
          className="xmas-santa"
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) setStage('offer');
          }}
          aria-hidden
        >
          <img src={SANTA} alt="" width={568} height={126} />
        </span>
      )}
      <img className="xmas-art xmas-snowman" src={asset('/xmas/snowman.svg')} alt="" width={803} height={965} decoding="async" />
      <p className="xmas-kicker">LIMITED-TIME CHRISTMAS OFFER</p>
      <p className="xmas-title">
        <span className="xmas-sr">{TITLE}</span>
        <span aria-hidden>
          {TITLE.split('').map((ch, i) => (
            <span key={i} className="xmas-letter" style={{ ['--i' as string]: i }}>
              {ch}
            </span>
          ))}
        </span>
      </p>
      <p className="xmas-sub">Claim your festive price before the offer ends.</p>
    </div>
  );
}
