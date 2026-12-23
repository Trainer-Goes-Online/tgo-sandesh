import { StarIcon } from './icons';

/** BEAT 0b · the hero's proof strip (Sandesh's copy, 23 Dec 2026). */
const CREDS: readonly { num: string; lbl: string; star?: true }[] = [
  { num: '1000+', lbl: 'Working Professionals' },
  { num: '15 Kg', lbl: 'Average Lost' },
  { num: '1 Year+', lbl: 'Still Fit After' },
];

export function TrustRow() {
  return (
    <div className="sdp-cred-row">
      {CREDS.map((c) => (
        <div className="sdp-cred-card" key={c.lbl}>
          <div className="sdp-cred-num">
            {c.num}
            {c.star && (
              <span className="sdp-cred-star" role="img" aria-label="star">
                <StarIcon size={30} />
              </span>
            )}
          </div>
          <div className="sdp-cred-lbl">{c.lbl}</div>
        </div>
      ))}
    </div>
  );
}
