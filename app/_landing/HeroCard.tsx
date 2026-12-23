import { asset } from './asset-version';
import { CalendarIcon, DumbbellIcon, LockIcon, ShieldTickIcon } from './icons';

const CUTOUT: { src: string; w: number; h: number } | null = { src: '/sandesh/hero-casual.webp', w: 900, h: 1324 };

const PHASES = [
  { name: 'Map Phase™', lines: ['Build around', 'your real week'], Icon: CalendarIcon },
  { name: 'Build Phase™', lines: ['The physique', 'starts changing'], Icon: DumbbellIcon },
  { name: 'Proof Phase™', lines: ['Built to', 'survive', 'real life'], Icon: ShieldTickIcon },
  { name: 'Lock Phase™', lines: ['Yours', 'for life'], Icon: LockIcon },
] as const;

export function HeroCard() {
  return (
    <div className="sdp-lr-card">
      <div className="sdp-lr-figure">
        {CUTOUT && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(CUTOUT.src)}
            alt="Sandesh Soans"
            width={CUTOUT.w}
            height={CUTOUT.h}
            decoding="async"
          />
        )}
      </div>

      <div className="sdp-lr-body">
        <p className="sdp-lr-title">The Last Restart™</p>
        <p className="sdp-lr-tag">Permanent Physique Transformation For Working Men</p>
        <ul className="sdp-lr-phases">
          {PHASES.map(({ name, lines, Icon }) => (
            <li key={name}>
              <span className="sdp-lr-icon" aria-hidden>
                <Icon size={28} />
              </span>
              <div>
                <p className="sdp-lr-name">{name}</p>
                <p className="sdp-lr-lines">
                  {lines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
