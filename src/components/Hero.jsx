import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function Hero() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <section id="home" className="hero-bg relative overflow-hidden text-center pt-10 sm:pt-12 pb-28 sm:pb-36">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <symbol id="px-cloud" viewBox="0 0 24 6">
            <rect x="8" y="0" width="8" height="1" fill="#f6c3ee" />
            <rect x="5" y="1" width="13" height="1" fill="#f6c3ee" />
            <rect x="2" y="2" width="20" height="1" fill="#e7a9ea" />
            <rect x="0" y="3" width="24" height="2" fill="#b98ae8" />
            <rect x="2" y="5" width="20" height="1" fill="#7f6be0" />
          </symbol>
          <symbol id="px-bush" viewBox="0 0 20 9">
            <rect x="6" y="0" width="8" height="1" fill="#1f7a3a" />
            <rect x="3" y="1" width="14" height="1" fill="#1f7a3a" />
            <rect x="1" y="2" width="18" height="1" fill="#1f7a3a" />
            <rect x="0" y="3" width="20" height="6" fill="#1f7a3a" />
            <g fill="#46b84a">
              <rect x="5" y="2" width="2" height="1" />
              <rect x="11" y="1" width="2" height="1" />
              <rect x="15" y="3" width="2" height="1" />
              <rect x="3" y="4" width="2" height="1" />
              <rect x="9" y="4" width="3" height="1" />
              <rect x="14" y="5" width="2" height="1" />
              <rect x="6" y="6" width="2" height="1" />
            </g>
          </symbol>
        </defs>
      </svg>
      <div id="heroStarfield" className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Starfield />
      </div>
      <svg className="hidden md:block absolute left-12 top-28 w-36 h-auto" viewBox="0 0 24 6" aria-hidden="true">
        <use href="#px-cloud" />
      </svg>
      <svg className="hidden md:block absolute left-1/4 top-56 w-28 h-auto" viewBox="0 0 24 6" aria-hidden="true">
        <use href="#px-cloud" />
      </svg>
      <svg className="hidden md:block absolute right-12 top-28 w-36 h-auto" viewBox="0 0 24 6" aria-hidden="true">
        <use href="#px-cloud" />
      </svg>
      <svg className="hidden md:block absolute right-1/4 top-48 w-28 h-auto" viewBox="0 0 24 6" aria-hidden="true">
        <use href="#px-cloud" />
      </svg>
      <span className="star-twinkle hidden md:block absolute left-1/4 top-20 text-gold text-headline-md" aria-hidden="true">
        ✦
      </span>
      <span className="star-twinkle hidden md:block absolute left-1/3 top-32 text-gold text-title-lg" style={{"animationDelay":"1s"}} aria-hidden="true">
        ✦
      </span>
      <span className="star-twinkle hidden md:block absolute right-1/4 top-32 text-gold text-headline-md" style={{"animationDelay":"2s"}} aria-hidden="true">
        ✦
      </span>
      <span className="pixel-star-blink hidden md:block absolute left-1/3 top-20 text-on-surface-subtle font-label text-title-md" style={{"animationDelay":"0.5s"}} aria-hidden="true">
        +
      </span>
      <span className="pixel-star-blink hidden md:block absolute right-1/3 top-20 text-on-surface-subtle font-label text-title-md" style={{"animationDelay":"1.4s"}} aria-hidden="true">
        +
      </span>
      <div className="hidden lg:block absolute bottom-16 left-0 w-1/3 h-48 bg-surface-container-high pixel-hill-l opacity-70" aria-hidden="true" />
      <div className="hidden lg:block absolute bottom-16 right-0 w-1/3 h-48 bg-surface-container-high pixel-hill-r opacity-70" aria-hidden="true" />
      <svg className="hidden lg:block absolute bottom-16 left-0 w-28 h-auto" viewBox="0 0 20 9" aria-hidden="true">
        <use href="#px-bush" />
      </svg>
      <svg className="hidden lg:block absolute bottom-16 left-1/4 w-24 h-auto" viewBox="0 0 20 9" aria-hidden="true">
        <use href="#px-bush" />
      </svg>
      <svg className="hidden lg:block absolute bottom-16 right-1/4 w-24 h-auto" viewBox="0 0 20 9" aria-hidden="true">
        <use href="#px-bush" />
      </svg>
      <svg className="hidden lg:block absolute bottom-16 right-0 w-28 h-auto" viewBox="0 0 20 9" aria-hidden="true">
        <use href="#px-bush" />
      </svg>
      <div className="sc-lamp hidden lg:block absolute" aria-hidden="true">
        <div className="sc-lamp-pole absolute" />
        <div className="sc-lamp-arm absolute" />
        <div className="sc-lamp-head absolute" />
        <div className="sc-lamp-bulb absolute" />
        <div className="sc-lamp-cone lamp-cone absolute" />
        <div className="sc-bench absolute">
          <div className="sc-bench-plank absolute top-0" />
          <div className="sc-bench-plank absolute top-6" />
          <div className="sc-bench-plank absolute top-12" />
          <div className="sc-bench-leg absolute left-6" />
          <div className="sc-bench-leg absolute right-6" />
          <div className="sc-bench-seat absolute" />
          <img src="/assets/cat.png" alt="Sleeping pixel cat" referrerPolicy="no-referrer" className="sc-cat absolute z-10 h-auto" />
        </div>
        <span className="sc-zz zz-float absolute font-headline text-title-lg text-primary tracking-widest">
          zZ
        </span>
      </div>
      <div className="sc-shop hidden lg:block absolute" aria-hidden="true">
        <div className="sc-shop-sign absolute grid place-items-center bg-surface-container-high border-[3px] border-primary text-primary font-label text-label-sm">
          BUILDERS_CHALLENGE.EXE
        </div>
        <div className="sc-shop-trim absolute" />
        <div className="sc-shop-awning shop-awning absolute" />
        <div className="sc-shop-body absolute">
          <div className="sc-shop-win absolute bg-surface flex items-center justify-between p-1.5">
            <span className="sc-shop-blind shop-blinds block" />
            <img src="/assets/logo.png" alt="" className="w-16 h-auto" />
            <span className="sc-shop-blind shop-blinds block" />
          </div>
          <div className="sc-shop-door absolute">
            <span className="sc-shop-knob absolute" />
          </div>
          <span className="sc-shop-pan absolute left-3" />
          <span className="sc-shop-pan absolute left-16" />
          <span className="sc-shop-pan absolute left-28" />
        </div>
      </div>
      <div className="max-w-[1100px] mx-auto px-page-margin relative z-10 flex flex-col items-center gap-gutter-lg hero-stagger">
        <div className="w-full flex items-center justify-between text-on-surface-subtle font-label text-label-md">
          <span>
            #BUILDERSCHALLENGE
          </span>
          <span>
            RBU × BLOCKCHAIN
          </span>
        </div>
        <div className="hero-logo-wrap">
          <img src="/assets/logo.png" alt="Builders Challenge logo" width="92" height="73" className="hero-logo w-[72px] sm:w-[96px] h-auto" />
        </div>
        <h1 className="hero-title font-display text-display-lg-mobile md:text-display-lg text-on-secondary text-balance">
          <span className="relative inline-block">
            {" BUILDERS "}
            <span className="code-badge hidden md:inline-block absolute left-full -top-1 ml-4 font-headline text-title-lg px-3 py-1">
              {"</>"}
            </span>
          </span>
          <br />
          {" CHALLENGE "}
        </h1>
        <div className="hero-pill inline-block px-4 sm:px-6 py-2.5 bg-ice text-surface-container-low font-label text-label-md rounded-lg border-[3px] border-on-secondary">
          <span>
            A CRYPTOGRAPHY & BLOCKCHAIN
            <br className="sm:hidden" />
            {" INNOVATION CHALLENGE"}
          </span>
        </div>
        <p className="font-body text-body-lg text-on-surface max-w-[560px] mx-auto text-pretty">
          {" Design, build, and showcase solutions that use cryptography and blockchain to create a more secure, private, and decentralized world. "}
        </p>
        <div className="w-full flex flex-col min-[420px]:flex-row min-[420px]:flex-wrap items-stretch min-[420px]:items-center justify-center gap-gutter-md">
          <button type="button" className="inline-flex items-center justify-center gap-gutter-sm font-label bg-primary text-on-primary border-[3px] border-ice px-6 py-3 shadow-[4px_4px_0_#2f5bff] transition-transform duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#2f5bff] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold whitespace-nowrap cursor-pointer" onClick={()=>openPortal()}>
            <span className="text-label-lg uppercase">
              Register now ↗
            </span>
          </button>
          <a href="#about" className="inline-flex items-center justify-center gap-gutter-sm font-label bg-surface-container-low text-on-surface border-[3px] border-outline-subtle px-6 py-3 transition-colors duration-100 hover:bg-surface-container focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold whitespace-nowrap">
            <span className="text-label-lg uppercase">
              Learn more
            </span>
          </a>
        </div>
      </div>
      <div className="pixel-ground absolute left-0 right-0 bottom-0 h-16" aria-hidden="true" />
    </section>
  );
}
