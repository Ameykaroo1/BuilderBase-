import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function ResourceModal() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <div id="resourceModal" className={`fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-surface/90 ${resource?'':'hidden'}`} role="dialog" aria-modal="true" aria-labelledby="resourceModalTitle" onClick={(e)=>{if(e.target===e.currentTarget)closeModal()}}>
      <div id="resourceModalBox" className="w-full max-w-[640px] bg-surface-container border-[3px] border-primary shadow-[8px_8px_0_#070b2a] p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg max-h-[90dvh] overflow-y-auto overscroll-contain">
        <div className="flex items-start justify-between gap-gutter-md border-b-[3px] border-outline-subtle pb-gutter-md">
          <div>
            <span className="font-label text-label-sm text-gold block mb-1 uppercase">
              BUILDER RESOURCE
            </span>
            <h2 id="resourceModalTitle" className="font-headline text-headline-md text-on-secondary">
              {resource?.title}
            </h2>
            <p id="resourceModalSubtitle" className="font-body text-body-md text-on-surface-muted mt-1">
              {resource?.subtitle}
            </p>
          </div>
          <button id="resourceModalCloseBtn" type="button" aria-label="Close modal" className="w-10 h-10 shrink-0 grid place-items-center bg-surface-container-low border-2 border-outline-subtle text-on-surface hover:border-primary hover:text-primary cursor-pointer" onClick={closeModal}>
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div id="resourceModalItems" className="flex flex-col gap-gutter-md">
          {resource?.items.map((it)=>(<div key={it.heading} className="bg-surface-container-low border-2 border-outline-subtle p-gutter-md"><h3 className="font-title text-title-md text-primary mb-1">{it.heading}</h3><p className="font-body text-body-md text-on-surface-muted">{it.detail}</p></div>))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t-[3px] border-outline-subtle">
          <span className="font-label text-label-sm text-on-surface-subtle">
            Full downloadable kit unlocks before kickoff
          </span>
          <div className="flex items-center gap-gutter-sm">
            <button id="resourceModalCancelBtn" type="button" className="px-4 py-2 font-label text-label-md uppercase bg-surface-container-low text-on-surface border-2 border-outline-subtle hover:border-primary cursor-pointer whitespace-nowrap shrink-0" onClick={closeModal}>
              Close
            </button>
            <button id="resourceModalPortalBtn" type="button" className="px-4 py-2 font-label text-label-md uppercase bg-primary text-on-primary border-2 border-ice shadow-[3px_3px_0_#2f5bff] cursor-pointer whitespace-nowrap shrink-0" onClick={()=>{closeModal();openPortal()}}>
              Register now ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
