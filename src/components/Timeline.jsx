import { TIMELINE } from '../data';
import Countdown from './Countdown';

const DAY = 86400000;
const fmt = (d) => new Date(d + 'T00:00:00+05:30').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

export default function Timeline() {
  const now = Date.now();
  const at = (s) => (s.date ? new Date(s.date + 'T00:00:00+05:30').getTime() : null);
  const nextIdx = TIMELINE.findIndex((s) => at(s) && at(s) > now);
  return (
    <section id="timeline" className="py-section border-t-[3px] border-surface-container-high">
      <div className="max-w-[1100px] mx-auto px-page-margin">
        <span className="eyebrow" data-reveal>03 / TIMELINE</span>
            <h2 data-reveal className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary mb-3 text-balance">Timeline</h2>
        <p className="font-body text-body-lg text-on-surface-muted max-w-[620px] mb-8 text-pretty">Follow every stage of the challenge. Dates marked "to be announced" will appear here as soon as they are fixed.</p>
        <Countdown />
        <ol data-stagger className="list-none m-0 p-0 border-l-4 border-outline ml-2.5 flex flex-col gap-gutter-xl">
          {TIMELINE.map((s, i) => {
            const t = at(s);
            const done = t !== null && t <= now;
            const next = i === nextIdx;
            const days = t ? Math.ceil((t - now) / DAY) : null;
            return (
              <li key={s.title} className="relative pl-8">
                <span aria-hidden="true" className={'absolute -left-[12px] top-1 w-5 h-5 border-[3px] border-surface ' + (done ? 'bg-success' : next ? 'bg-gold animate-pulse' : 'bg-primary')} />
                <h3 className="font-title text-title-lg text-on-secondary mb-1">{s.title}</h3>
                <div className="flex flex-wrap items-center gap-gutter-sm mb-1.5">
                  <span className="font-label text-label-sm text-gold">{s.date ? fmt(s.date) : 'Date to be announced'}</span>
                  {done && <span className="px-2 py-0.5 bg-success text-on-secondary font-label text-label-sm">Done</span>}
                  {next && <span className="px-2 py-0.5 bg-gold text-on-gold font-label text-label-sm">{days === 1 ? '1 day left' : days + ' days left'}</span>}
                </div>
                <p className="font-body text-body-md text-on-surface-muted max-w-prose">{s.desc}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
