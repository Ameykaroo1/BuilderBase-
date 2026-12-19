import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function About() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <section id="about" className="py-section border-t-[3px] border-surface-container-high">
      <div className="max-w-[1100px] mx-auto px-page-margin">
        <span className="eyebrow" data-reveal>01 / ABOUT</span>
            <h2 data-reveal className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary mb-3 text-balance">
          What is Builders Challenge?
        </h2>
        <p className="font-body text-body-lg text-on-surface-muted max-w-[620px] mb-9 text-pretty">
          {" An individual student innovation challenge by RBU × Blockchain. Pick a problem, apply cryptography or blockchain to it, and present your solo working solution to a panel of judges. "}
        </p>
        <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="h-full fx-card p-gutter-lg flex flex-col gap-gutter-sm" data-n="01">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary">
                01 · PHASE
              </span>
              <h3 className="font-title text-title-lg text-on-secondary">
                Design
              </h3>
            </header>
            <p className="font-body text-body-md text-on-surface-muted">
              Start with a real problem in privacy, security, or trust, and plan your individual solution.
            </p>
          </article>
          <article className="h-full fx-card p-gutter-lg flex flex-col gap-gutter-sm" data-n="02">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary">
                02 · PHASE
              </span>
              <h3 className="font-title text-title-lg text-on-secondary">
                Build
              </h3>
            </header>
            <p className="font-body text-body-md text-on-surface-muted">
              Ship a working solo prototype: smart contracts, zero-knowledge proofs, secure apps, or developer tooling.
            </p>
          </article>
          <article className="h-full fx-card p-gutter-lg flex flex-col gap-gutter-sm" data-n="03">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary">
                03 · PHASE
              </span>
              <h3 className="font-title text-title-lg text-on-secondary">
                Showcase
              </h3>
            </header>
            <p className="font-body text-body-md text-on-surface-muted">
              Demo your project live, get feedback from industry mentors, and compete for recognition.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
