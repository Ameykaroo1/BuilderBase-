import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function Header() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <header className="sticky top-0 z-30 bg-surface-container-low border-b-[3px] border-outline">
      <div className="max-w-[1100px] mx-auto px-page-margin py-gutter-sm min-h-[68px] flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md min-w-0">
          <a href="#home" className="flex items-center gap-gutter-sm no-underline font-headline text-title-lg text-on-secondary leading-none whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-2" onClick={(e)=>{e.preventDefault();goTo("home")}}>
            <svg width="34" height="34" viewBox="0 0 32 32" fill="none" stroke="#3fd0ff" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
              <path d="M16 3l7 4v7l-7 4-7-4V7zM9 14l-6 3.5v7L9 28l7-3.5M23 14l6 3.5v7L23 28l-7-3.5M9 14l7 4 7-4M16 18v6" />
            </svg>
            <span>
              Builders
              <br />
              Challenge
            </span>
          </a>
          <nav aria-label="Main" className="hidden lg:flex items-center gap-gutter-xs pl-gutter-md border-l-[3px] border-outline">
            <a href="#home" className="nav-link px-2.5 py-1.5 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-2 bg-primary text-on-primary border-primary" onClick={(e)=>{e.preventDefault();goTo("home")}}>
              Home
            </a>
            <a href="#about" className="nav-link px-2.5 py-1.5 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-2 text-on-surface border-transparent hover:border-outline" onClick={(e)=>{e.preventDefault();goTo("about")}}>
              About
            </a>
            <a href="#tracks" className="nav-link px-2.5 py-1.5 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-2 text-on-surface border-transparent hover:border-outline" onClick={(e)=>{e.preventDefault();goTo("tracks")}}>
              Tracks
            </a>
            <a href="#timeline" className="nav-link px-2.5 py-1.5 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-2 text-on-surface border-transparent hover:border-outline" onClick={(e)=>{e.preventDefault();goTo("timeline")}}>
              Timeline
            </a>
            <a href="#prizes" className="nav-link px-2.5 py-1.5 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-2 text-on-surface border-transparent hover:border-outline" onClick={(e)=>{e.preventDefault();goTo("prizes")}}>
              Prizes
            </a>
            <a href="#resources" className="nav-link px-2.5 py-1.5 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-2 text-on-surface border-transparent hover:border-outline" onClick={(e)=>{e.preventDefault();goTo("resources")}}>
              Resources
            </a>
            <a href="#faq" className="nav-link px-2.5 py-1.5 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-2 text-on-surface border-transparent hover:border-outline" onClick={(e)=>{e.preventDefault();goTo("faq")}}>
              FAQ
            </a>
            <a href="#contact" className="nav-link px-2.5 py-1.5 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-2 text-on-surface border-transparent hover:border-outline" onClick={(e)=>{e.preventDefault();goTo("contact")}}>
              Contact
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button id="headerPortalBtn" type="button" className={`inline-flex items-center justify-center gap-gutter-sm font-label border-[3px] border-ice px-4 py-2.5 sm:px-5 sm:py-3 shadow-[4px_4px_0_#2f5bff] transition-transform duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#2f5bff] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold whitespace-nowrap shrink-0 cursor-pointer ${view==='portal'?'bg-gold text-on-gold':'bg-primary text-on-primary'}`} onClick={()=>openPortal()}>
            <span id="headerPortalBtnLabel" className="text-label-lg uppercase">
              {view==='portal' ? 'Loophouse Portal' : 'Register now ↗'}
            </span>
          </button>
          <button id="mobileMenuToggle" type="button" aria-expanded={menu} aria-label="Toggle navigation menu" className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-surface-container border-[3px] border-outline-subtle text-on-surface hover:border-primary cursor-pointer" onClick={()=>setMenu(!menu)}>
            <span id="mobileMenuIcon" className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {menu ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>
      <div id="mobileMenuDrawer" className={`lg:hidden bg-surface-container border-t-[3px] border-outline px-page-margin py-gutter-md ${menu?'':'hidden'}`}>
        <nav aria-label="Mobile" className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-xs">
          <a href="#home" className="mobile-nav-link px-3 py-2 font-label text-label-md uppercase text-center border-2 bg-primary text-on-primary border-primary whitespace-nowrap" onClick={(e)=>{e.preventDefault();goTo("home")}}>
            Home
          </a>
          <a href="#about" className="mobile-nav-link px-3 py-2 font-label text-label-md uppercase text-center border-2 bg-surface-container-low text-on-surface border-outline-subtle hover:border-primary whitespace-nowrap" onClick={(e)=>{e.preventDefault();goTo("about")}}>
            About
          </a>
          <a href="#tracks" className="mobile-nav-link px-3 py-2 font-label text-label-md uppercase text-center border-2 bg-surface-container-low text-on-surface border-outline-subtle hover:border-primary whitespace-nowrap" onClick={(e)=>{e.preventDefault();goTo("tracks")}}>
            Tracks
          </a>
          <a href="#timeline" className="mobile-nav-link px-3 py-2 font-label text-label-md uppercase text-center border-2 bg-surface-container-low text-on-surface border-outline-subtle hover:border-primary whitespace-nowrap" onClick={(e)=>{e.preventDefault();goTo("timeline")}}>
            Timeline
          </a>
          <a href="#prizes" className="mobile-nav-link px-3 py-2 font-label text-label-md uppercase text-center border-2 bg-surface-container-low text-on-surface border-outline-subtle hover:border-primary whitespace-nowrap" onClick={(e)=>{e.preventDefault();goTo("prizes")}}>
            Prizes
          </a>
          <a href="#resources" className="mobile-nav-link px-3 py-2 font-label text-label-md uppercase text-center border-2 bg-surface-container-low text-on-surface border-outline-subtle hover:border-primary whitespace-nowrap" onClick={(e)=>{e.preventDefault();goTo("resources")}}>
            Resources
          </a>
          <a href="#faq" className="mobile-nav-link px-3 py-2 font-label text-label-md uppercase text-center border-2 bg-surface-container-low text-on-surface border-outline-subtle hover:border-primary whitespace-nowrap" onClick={(e)=>{e.preventDefault();goTo("faq")}}>
            FAQ
          </a>
          <a href="#contact" className="mobile-nav-link px-3 py-2 font-label text-label-md uppercase text-center border-2 bg-surface-container-low text-on-surface border-outline-subtle hover:border-primary whitespace-nowrap" onClick={(e)=>{e.preventDefault();goTo("contact")}}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
