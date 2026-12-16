import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function Contact() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <section id="contact" className="py-section border-t-[3px] border-outline bg-surface-container-low">
      <div className="max-w-[1100px] mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-8">
          <div>
            <span className="font-label text-label-sm text-gold block mb-2 uppercase">
              ORGANIZER DESK · RBU × BLOCKCHAIN
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary text-balance">
              Contact & community
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted max-w-[600px] mt-2 text-pretty">
              {" Have a question about tracks, eligibility, or your Loophouse registration? Reach the organizers directly or join the builder Discord. "}
            </p>
          </div>
          <button type="button" className="inline-flex items-center justify-center gap-gutter-sm font-label bg-primary text-on-primary border-[3px] border-ice px-6 py-3 shadow-[4px_4px_0_#2f5bff] transition-transform duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#2f5bff] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto" onClick={()=>openPortal()}>
            <span className="text-label-lg uppercase">
              Go to Loophouse Portal ↗
            </span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <div className="bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-primary uppercase block mb-1">
                ORGANIZER EMAIL
              </span>
              <h3 className="font-title text-title-lg text-on-secondary mb-2">
                Direct support
              </h3>
              <a href="mailto:25lahotims@rbunagpur.in" className="font-body text-body-md text-on-surface hover:text-primary break-all underline underline-offset-4">
                25lahotims@rbunagpur.in
              </a>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <button id="copyEmailBtn" type="button" className="px-3 py-1.5 font-label text-label-sm uppercase bg-surface-container-low text-on-surface border-2 border-outline-subtle hover:border-primary cursor-pointer whitespace-nowrap shrink-0" onClick={copyEmail}>
                {emailCopied ? 'Email copied!' : 'Copy email'}
              </button>
              <a href="mailto:25lahotims@rbunagpur.in" className="px-3 py-1.5 font-label text-label-sm uppercase text-primary hover:text-gold whitespace-nowrap shrink-0">
                Send mail ↗
              </a>
            </div>
          </div>
          <div className="bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-primary uppercase block mb-1">
                BUILDER COMMUNITY
              </span>
              <h3 className="font-title text-title-lg text-on-secondary mb-2">
                Discord server
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Announcement channel, kickoff alerts, and mentor office hours for solo builders.
              </p>
            </div>
            <div>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-xs px-3 py-1.5 font-label text-label-sm uppercase bg-surface-container-low text-primary border-2 border-outline-subtle hover:border-primary whitespace-nowrap shrink-0">
                Join RBU × Blockchain Discord ↗
              </a>
            </div>
          </div>
          <div className="bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-primary uppercase block mb-1">
                FOLLOW UPDATES
              </span>
              <h3 className="font-title text-title-lg text-on-secondary mb-2">
                Social channels
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Track spotlights, starter repositories, and finalist announcements.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 font-label text-label-sm uppercase bg-surface-container-low text-on-surface border-2 border-outline-subtle hover:border-primary whitespace-nowrap shrink-0">
                GitHub ↗
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 font-label text-label-sm uppercase bg-surface-container-low text-on-surface border-2 border-outline-subtle hover:border-primary whitespace-nowrap shrink-0">
                X ↗
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 font-label text-label-sm uppercase bg-surface-container-low text-on-surface border-2 border-outline-subtle hover:border-primary whitespace-nowrap shrink-0">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
