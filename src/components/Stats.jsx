import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function Stats() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <section className="bg-surface-container-low border-t-[3px] border-outline">
      <div className="max-w-[1100px] mx-auto px-page-margin py-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <svg className="w-10 h-10 shrink-0" viewBox="0 0 32 32" fill="none" stroke="#3fd0ff" strokeWidth="2.5" aria-hidden="true">
            <circle cx="16" cy="9" r="4" />
            <circle cx="6" cy="13" r="3" />
            <circle cx="26" cy="13" r="3" />
            <path d="M8 27v-5a8 8 0 0116 0v5M1 25v-3a5 5 0 014-4M31 25v-3a5 5 0 00-4-4" />
          </svg>
          <div>
            <b className="block font-headline text-headline-md text-on-secondary tabular-nums">
              8,500+
            </b>
            <span className="font-body text-label-sm text-on-surface-muted">
              Student participants
            </span>
          </div>
        </div>
        <div className="flex items-center gap-gutter-md lg:border-l-2 lg:border-outline lg:pl-gutter-lg">
          <svg className="w-10 h-10 shrink-0" viewBox="0 0 32 32" fill="none" stroke="#3fd0ff" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
            <path d="M16 3l11 6v14l-11 6-11-6V9zM5 9l11 6 11-6M16 15v14" />
          </svg>
          <div>
            <b className="block font-headline text-headline-md text-on-secondary tabular-nums">
              20+
            </b>
            <span className="font-body text-label-sm text-on-surface-muted">
              Past innovations
            </span>
          </div>
        </div>
        <div className="flex items-center gap-gutter-md lg:border-l-2 lg:border-outline lg:pl-gutter-lg">
          <svg className="w-10 h-10 shrink-0" viewBox="0 0 32 32" fill="none" stroke="#3fd0ff" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 2L7 18h8l-2 12 12-16h-8z" />
          </svg>
          <div>
            <b className="block font-headline text-headline-md text-on-secondary tabular-nums">
              12+
            </b>
            <span className="font-body text-label-sm text-on-surface-muted">
              Challenge tracks
            </span>
          </div>
        </div>
        <div className="flex items-center gap-gutter-md lg:border-l-2 lg:border-outline lg:pl-gutter-lg">
          <svg className="w-10 h-10 shrink-0" viewBox="0 0 32 32" fill="none" stroke="#3fd0ff" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 4h14v9a7 7 0 01-14 0zM9 7H4v2a5 5 0 005 5M23 7h5v2a5 5 0 01-5 5M16 20v5M10 29h12" />
          </svg>
          <div>
            <b className="block font-headline text-headline-md text-on-secondary">
              Prizes
            </b>
            <span className="font-body text-label-sm text-on-surface-muted">
              & recognition
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
