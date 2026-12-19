import { useEffect, useState } from 'react';
import { EVENT_START } from '../data';

const pad = (n) => String(n).padStart(2, '0');

export default function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const left = Math.max(0, new Date(EVENT_START) - now);
  if (left === 0) return <p className="font-headline text-headline-md text-gold mb-gutter-xl">The challenge is live!</p>;
  const s = Math.floor(left / 1000);
  const parts = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s / 3600) % 24], ['Min', Math.floor(s / 60) % 60], ['Sec', s % 60]];
  return (
    <div className="mb-gutter-xl" role="timer" aria-label={`${parts[0][1]} days left until the challenge starts`}>
      <p className="font-label text-label-md text-primary mb-gutter-sm">Challenge starts in</p>
      <div className="grid grid-cols-4 gap-gutter-sm sm:gap-gutter-md max-w-[460px]">
        {parts.map(([label, v]) => (
          <div key={label} className="px-cut p-[3px] bg-primary min-w-0">
            <div className="px-cut bg-surface-container-low py-gutter-sm sm:py-gutter-md text-center">
              <b className="block font-display text-[18px] min-[380px]:text-[22px] sm:text-[32px] text-on-secondary tabular-nums">{pad(v)}</b>
              <span className="font-label text-[11px] sm:text-label-sm text-on-surface-muted">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
