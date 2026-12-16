import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function Prizes() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <section id="prizes" className="py-section border-t-[3px] border-surface-container-high">
      <div className="max-w-[1100px] mx-auto px-page-margin">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary mb-3 text-balance">
          Prizes and recognition
        </h2>
        <p className="font-body text-body-lg text-on-surface-muted max-w-[620px] mb-9 text-pretty">
          {" Details of the prize pool will be shared soon. Every finalist is recognized. "}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="h-full bg-surface-container border-[3px] border-gold p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col gap-gutter-sm">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-gold">
                FEATURED
              </span>
              <h3 className="font-title text-title-lg text-on-secondary">
                Winners
              </h3>
            </header>
            <p className="font-body text-body-md text-on-surface-muted">
              Top individual builders in each track receive cash prizes, swag, and featured placement.
            </p>
          </article>
          <article className="h-full bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col gap-gutter-sm">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary">
                ALL BUILDERS
              </span>
              <h3 className="font-title text-title-lg text-on-secondary">
                Certificates
              </h3>
            </header>
            <p className="font-body text-body-md text-on-surface-muted">
              Verified participation and achievement certificates for all registered solo builders.
            </p>
          </article>
          <article className="h-full bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col gap-gutter-sm">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary">
                FINALISTS
              </span>
              <h3 className="font-title text-title-lg text-on-secondary">
                Mentorship
              </h3>
            </header>
            <p className="font-body text-body-md text-on-surface-muted">
              Standout individual projects get access to industry mentors and ecosystem support.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
