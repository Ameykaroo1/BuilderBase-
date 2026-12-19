import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function Faq() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <section id="faq" className="py-section border-t-[3px] border-surface-container-high">
      <div className="max-w-[1100px] mx-auto px-page-margin">
        <span className="eyebrow" data-reveal>06 / FAQ</span>
            <h2 data-reveal className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary mb-8 text-balance">
          Questions
        </h2>
        <div data-stagger className="flex flex-col gap-gutter-md">
          <details className="bg-surface-container border-[3px] border-outline-subtle group">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer px-gutter-lg py-gutter-md list-none text-on-secondary hover:bg-surface-container-high">
              <span className="font-title text-title-md">
                Who can participate?
              </span>
              <span className="material-symbols-outlined text-primary transition-transform group-open:rotate-180 shrink-0" aria-hidden="true">
                expand_more
              </span>
            </summary>
            <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-outline-subtle">
              <p className="font-body text-body-md text-on-surface-muted">
                Any student. Builders Challenge is an individual event — every participant builds and submits solo.
              </p>
            </div>
          </details>
          <details className="bg-surface-container border-[3px] border-outline-subtle group">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer px-gutter-lg py-gutter-md list-none text-on-secondary hover:bg-surface-container-high">
              <span className="font-title text-title-md">
                Do I need blockchain experience?
              </span>
              <span className="material-symbols-outlined text-primary transition-transform group-open:rotate-180 shrink-0" aria-hidden="true">
                expand_more
              </span>
            </summary>
            <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-outline-subtle">
              <p className="font-body text-body-md text-on-surface-muted">
                No. Beginners are welcome, and mentors help during the build phase.
              </p>
            </div>
          </details>
          <details className="bg-surface-container border-[3px] border-outline-subtle group">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer px-gutter-lg py-gutter-md list-none text-on-secondary hover:bg-surface-container-high">
              <span className="font-title text-title-md">
                Does it cost anything to register?
              </span>
              <span className="material-symbols-outlined text-primary transition-transform group-open:rotate-180 shrink-0" aria-hidden="true">
                expand_more
              </span>
            </summary>
            <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-outline-subtle">
              <p className="font-body text-body-md text-on-surface-muted">
                Registration on Loophouse is free to start. Final details will be confirmed by the organizers.
              </p>
            </div>
          </details>
          <details className="bg-surface-container border-[3px] border-outline-subtle group">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer px-gutter-lg py-gutter-md list-none text-on-secondary hover:bg-surface-container-high">
              <span className="font-title text-title-md">
                Can I change my track later?
              </span>
              <span className="material-symbols-outlined text-primary transition-transform group-open:rotate-180 shrink-0" aria-hidden="true">
                expand_more
              </span>
            </summary>
            <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-outline-subtle">
              <p className="font-body text-body-md text-on-surface-muted">
                Yes. Contact the organizers before the idea submission deadline to switch your selected track.
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
