import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function PortalView() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <main id="portalView" className={`flex-1 bg-surface min-w-0 ${view==='portal'?'':'hidden'}`}>
      <section className="hero-bg border-b-[3px] border-outline py-8 sm:py-10">
        <div className="max-w-[1100px] mx-auto px-page-margin">
          <button id="backHomeBtn" type="button" onClick={()=>goTo("home")} className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-gold mb-6 cursor-pointer">
            <span aria-hidden="true">
              ←
            </span>
            <span>
              Back to Builders Challenge
            </span>
          </button>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-gold block mb-2 uppercase">
                EXTERNAL HANDOFF · RBU × BLOCKCHAIN
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary text-balance">
                Loophouse Registration Portal
              </h1>
              <p className="font-body text-body-lg text-on-surface-muted max-w-[640px] mt-2 text-pretty">
                {" All participant registrations are handled on the official Loophouse platform. Confirm your track below, continue to Loophouse, and review what happens after you submit. "}
              </p>
            </div>
            <div className="font-label text-label-sm text-on-surface-subtle shrink-0">
              Individual event · Free entry
            </div>
          </div>
        </div>
      </section>
      <section className="py-8 sm:py-12">
        <div className="max-w-[1100px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <div className="lg:col-span-7 min-w-0 flex flex-col gap-gutter-lg">
            <div className="bg-surface-container border-[3px] border-primary p-gutter-md sm:p-gutter-xl shadow-[4px_4px_0_#070b2a] sm:shadow-[6px_6px_0_#070b2a] flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-gutter-sm sm:gap-gutter-md border-b-[3px] border-outline-subtle pb-gutter-md">
                <div>
                  <span className="font-label text-label-sm text-gold uppercase block mb-1">
                    STEP 1 · CONTINUE TO LOOPHOUSE
                  </span>
                  <h2 className="font-headline text-title-lg sm:text-headline-md text-on-secondary">
                    Register externally on Loophouse
                  </h2>
                </div>
                <span className="font-label text-label-sm text-primary shrink-0">
                  SOLO ENTRY
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <label htmlFor="portalTrackSelect" className="font-title text-title-md text-on-secondary">
                  Selected challenge track
                </label>
                <select id="portalTrackSelect" className="w-full min-w-0 text-[16px] sm:text-body-md bg-surface-container-low border-[3px] border-outline-subtle text-on-secondary font-body text-body-md px-3 py-3 sm:px-3.5 sm:py-2.5 focus:border-primary focus:outline-none" value={track.title} onChange={(e)=>setTrack(e.target.value)}>
                  {TRACKS.map((t,i)=>(<option key={t.id} value={t.title}>{String(i+1).padStart(2,'0')}. {t.title} ({t.cat==='crypto'?'Crypto & Security':'Apps & Impact'})</option>))}
                </select>
                <p id="portalTrackDesc" className="font-body text-body-md text-on-surface-muted">
                  {track.desc}
                </p>
                <div id="portalTrackFocus" className="text-label-sm font-label text-on-surface-muted flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-primary">Focus areas:</span> {track.focusAreas.join(" · ")}
                </div>
              </div>
              <div className="bg-surface-container-low border-2 border-outline-subtle p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-on-surface-subtle uppercase">
                  LOOPHOUSE REDIRECT URL
                </span>
                <code id="portalRedirectUrlCode" className="font-body text-label-sm sm:text-body-md text-primary break-all">
                  {url}
                </code>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-gutter-sm sm:gap-gutter-md">
                <a id="portalRedirectLink" href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-gutter-sm font-label bg-primary text-on-primary border-[3px] border-ice px-6 py-3 shadow-[4px_4px_0_#2f5bff] transition-transform duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#2f5bff] w-full sm:w-auto text-center">
                  <span className="text-label-lg uppercase">
                    Continue to Loophouse ↗
                  </span>
                </a>
                <button id="portalCopyLinkBtn" type="button" className="px-5 py-3 font-label text-label-md uppercase bg-surface-container-low text-on-surface border-[3px] border-outline-subtle hover:border-primary cursor-pointer w-full sm:w-auto" onClick={copyLink}>
                  {copied ? 'Link copied!' : 'Copy Loophouse link'}
                </button>
              </div>
            </div>
            <div className="fx-card p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-gold uppercase">
                INDIVIDUAL PARTICIPATION
              </span>
              <h3 className="font-title text-title-md text-on-secondary">
                Solo builder format only
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {" Builders Challenge is strictly an individual competition. Register with your own student profile on Loophouse — each participant designs, builds, and demos one independent project. "}
              </p>
            </div>
          </div>
          <aside className="lg:col-span-5 min-w-0 flex flex-col gap-gutter-lg">
            <div className="bg-surface-container-low border-[3px] border-outline p-gutter-lg shadow-[6px_6px_0_#070b2a] flex flex-col gap-gutter-md">
              <div className="border-b-2 border-outline-subtle pb-gutter-sm">
                <span className="font-label text-label-sm text-primary uppercase block mb-1">
                  AFTER REGISTRATION
                </span>
                <h2 className="font-headline text-title-lg text-on-secondary">
                  What happens next?
                </h2>
              </div>
              <ol className="list-none m-0 p-0 flex flex-col gap-gutter-md">
                <li className="bg-surface-container border-2 border-outline-subtle p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-gold tabular-nums">
                    STEP 01
                  </span>
                  <h3 className="font-title text-title-md text-on-secondary">
                    Loophouse Confirmation & Pass
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Right after submitting on Loophouse, you receive an email confirmation with your individual registration pass and track tag.
                  </p>
                </li>
                <li className="bg-surface-container border-2 border-outline-subtle p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-gold tabular-nums">
                    STEP 02
                  </span>
                  <h3 className="font-title text-title-md text-on-secondary">
                    Discord & Starter Kit Access
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Join the RBU × Blockchain Discord channel using your Loophouse invite to receive the rulebook, starter repos, and mentor office-hour schedule.
                  </p>
                </li>
                <li className="bg-surface-container border-2 border-outline-subtle p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-gold tabular-nums">
                    STEP 03
                  </span>
                  <h3 className="font-title text-title-md text-on-secondary">
                    Individual Idea Submission
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Before the cutoff date, submit a brief solo proposal outlining the privacy, security, or blockchain problem you plan to solve.
                  </p>
                </li>
                <li className="bg-surface-container border-2 border-outline-subtle p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-gold tabular-nums">
                    STEP 04
                  </span>
                  <h3 className="font-title text-title-md text-on-secondary">
                    Solo Build & Live Demo Showcase
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Develop your working prototype with mentor feedback, then present your live demo to judges for track prizes and certificates.
                  </p>
                </li>
              </ol>
            </div>
            <div className="fx-card p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-secondary">
                Need help registering?
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {" Reach the organizers if you need to change tracks before the idea submission deadline or run into any issue on Loophouse. "}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
                <a href="mailto:25lahotims@rbunagpur.in" className="px-3 py-1.5 font-label text-label-sm uppercase bg-surface-container-low text-primary border-2 border-outline-subtle hover:border-primary whitespace-nowrap shrink-0">
                  Email organizers ↗
                </a>
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 font-label text-label-sm uppercase bg-surface-container-low text-on-surface border-2 border-outline-subtle hover:border-primary whitespace-nowrap shrink-0">
                  Join Discord ↗
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
