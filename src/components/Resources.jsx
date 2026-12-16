import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function Resources() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <section id="resources" className="py-section border-t-[3px] border-surface-container-high">
      <div className="max-w-[1100px] mx-auto px-page-margin">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary mb-3 text-balance">
          Resources
        </h2>
        <p className="font-body text-body-lg text-on-surface-muted max-w-[620px] mb-9 text-pretty">
          {" Guides and materials for participants. Links will be added before kickoff. "}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <button type="button" className="text-left h-full bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col justify-between gap-gutter-md hover:border-primary cursor-pointer group" onClick={()=>openResource("rulebook")}>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-title text-title-lg text-on-secondary">
                  Rulebook
                </h3>
                <span className="font-label text-label-md text-primary" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-muted">
                Eligibility, judging criteria, and individual submission rules. Coming soon.
              </p>
            </div>
            <span className="font-label text-label-sm text-on-surface-subtle group-hover:text-primary">
              Preview guide →
            </span>
          </button>
          <button type="button" className="text-left h-full bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col justify-between gap-gutter-md hover:border-primary cursor-pointer group" onClick={()=>openResource("starter")}>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-title text-title-lg text-on-secondary">
                  Starter guides
                </h3>
                <span className="font-label text-label-md text-primary" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-muted">
                Intro material on cryptography and smart contracts. Coming soon.
              </p>
            </div>
            <span className="font-label text-label-sm text-on-surface-subtle group-hover:text-primary">
              Preview guide →
            </span>
          </button>
          <button type="button" className="text-left h-full bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col justify-between gap-gutter-md hover:border-primary cursor-pointer group" onClick={()=>openResource("community")}>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-title text-title-lg text-on-secondary">
                  Community
                </h3>
                <span className="font-label text-label-md text-primary" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-muted">
                Builder Discord server and mentor office hours. Coming soon.
              </p>
            </div>
            <span className="font-label text-label-sm text-on-surface-subtle group-hover:text-primary">
              Preview guide →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
