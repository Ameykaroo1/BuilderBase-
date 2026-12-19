import { useState } from 'react';
import { TRACKS } from '../data';
import { useApp } from '../context';

const ICON = { zkp: 'visibility_off', security: 'bug_report', defi: 'payments', identity: 'badge', supply: 'local_shipping', health: 'health_and_safety', voting: 'how_to_vote', crosschain: 'swap_horiz', ownership: 'token', pqc: 'lock_clock', tooling: 'build', social: 'volunteer_activism' };
const TABS = [['all', 'All'], ['crypto', 'Crypto & Security'], ['apps', 'Apps & Impact']];
const count = (f) => (f === 'all' ? TRACKS.length : TRACKS.filter((t) => t.cat === f).length);
const pad = (t) => String(TRACKS.indexOf(t) + 1).padStart(2, '0');

export default function Tracks() {
  const { openPortal } = useApp();
  const [filter, setFilter] = useState('all');
  const [selId, setSelId] = useState(TRACKS[0].id);
  const list = TRACKS.filter((t) => filter === 'all' || t.cat === filter);
  const cur = list.find((t) => t.id === selId) || list[0];
  const step = (d) => setSelId(list[(list.indexOf(cur) + d + list.length) % list.length].id);
  const pick = (f) => { setFilter(f); const first = TRACKS.find((t) => f === 'all' || t.cat === f); if (!(f === 'all' || cur.cat === f)) setSelId(first.id); };

  return (
    <section id="tracks" className="py-section border-t-[3px] border-surface-container-high">
      <div className="max-w-[1100px] mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-md mb-8">
          <div>
            <span className="eyebrow" data-reveal>02 / TRACKS</span>
            <h2 data-reveal className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary mb-3 text-balance">Challenge tracks</h2>
            <p className="font-body text-body-lg text-on-surface-muted max-w-[620px] text-pretty">Pick a track to see what you could build. Choose it when you register on Loophouse.</p>
          </div>
          <div className="flex flex-wrap gap-gutter-xs" role="tablist" aria-label="Filter tracks">
            {TABS.map(([f, label]) => (
              <button key={f} type="button" role="tab" aria-selected={filter === f} onClick={() => pick(f)}
                className={'px-cut px-3 py-1.5 font-label text-label-md whitespace-nowrap cursor-pointer ' + (filter === f ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface hover:bg-surface-container-high')}>
                {label} ({count(f)})
              </button>
            ))}
          </div>
        </div>

        <div data-reveal className="grid lg:grid-cols-[1fr_380px] gap-gutter-xl items-start">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm sm:gap-gutter-md" role="listbox" aria-label="Tracks">
            {list.map((t, i) => {
              const on = t.id === cur.id;
              return (
                <button key={t.id} type="button" role="option" aria-selected={on} onClick={() => setSelId(t.id)}
                  style={{ animationDelay: i * 50 + 'ms' }}
                  className={'px-in px-cut p-[3px] text-left cursor-pointer transition-transform duration-100 hover:-translate-y-1 ' + (on ? 'bg-primary' : 'bg-outline-subtle hover:bg-secondary')}>
                  <span className={'px-cut flex flex-col items-center gap-gutter-sm text-center px-gutter-sm py-gutter-md h-full ' + (on ? 'bg-surface-container-high' : 'bg-surface-container')}>
                    <span className={'material-symbols-outlined text-[34px] ' + (on ? 'text-gold' : 'text-primary')} aria-hidden="true">{ICON[t.id]}</span>
                    <span className="font-title text-title-md text-on-secondary leading-tight">{t.title}</span>
                    <span className="font-label text-label-sm text-on-surface-subtle">#{pad(t)}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <aside key={cur.id} className="px-in px-cut p-[3px] bg-primary lg:sticky lg:top-24" aria-live="polite">
            <div className="px-cut bg-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-primary">TRACK {pad(cur)} / {String(TRACKS.length).padStart(2, '0')}</span>
                <span className="flex gap-gutter-xs">
                  {[['‹', -1, 'Previous track'], ['›', 1, 'Next track']].map(([g, d, l]) => (
                    <button key={l} type="button" aria-label={l} onClick={() => step(d)} className="w-9 h-9 bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary font-label text-label-lg cursor-pointer">{g}</button>
                  ))}
                </span>
              </div>
              <span className="material-symbols-outlined text-[56px] text-gold" aria-hidden="true">{ICON[cur.id]}</span>
              <h3 className="font-headline text-headline-md text-on-secondary">{cur.title}</h3>
              <p className="font-body text-body-md text-on-surface-muted">{cur.desc}</p>
              <div>
                <p className="font-label text-label-sm text-primary mb-gutter-sm">What you could build</p>
                <ul className="flex flex-wrap gap-gutter-xs">
                  {cur.focusAreas.map((a) => <li key={a} className="px-2 py-1 bg-surface-container text-on-surface font-label text-label-sm">{a}</li>)}
                </ul>
              </div>
              <button type="button" onClick={() => openPortal(cur.title)}
                className="inline-flex items-center justify-center gap-gutter-sm font-label bg-primary text-on-primary border-[3px] border-ice px-4 sm:px-6 py-3 shadow-[4px_4px_0_#2f5bff] transition-transform duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#2f5bff] cursor-pointer text-center">
                <span className="text-label-lg uppercase">Register for this track ↗</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
