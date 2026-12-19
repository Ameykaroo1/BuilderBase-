import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useApp } from '../context';

const LINKS = [
  { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'tracks', label: 'Tracks' },
  { id: 'timeline', label: 'Timeline' }, { id: 'prizes', label: 'Prizes' }, { id: 'resources', label: 'Resources' },
  { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' },
];

// little flakes that fall off the Register button while it is hovered (positions are fixed so it stays tidy)
const REG_FLAKES = [
  { l: '8%', s: 3, d: '0s', t: '1.3s', x: '-3px' }, { l: '22%', s: 4, d: '.5s', t: '1.6s', x: '4px' },
  { l: '36%', s: 3, d: '.2s', t: '1.2s', x: '-2px' }, { l: '50%', s: 4, d: '.8s', t: '1.5s', x: '3px' },
  { l: '64%', s: 3, d: '.35s', t: '1.35s', x: '-4px' }, { l: '78%', s: 4, d: '.1s', t: '1.55s', x: '2px' },
  { l: '91%', s: 3, d: '.65s', t: '1.25s', x: '-3px' },
];


export default function Header() {
  const { openPortal, goTo, view, menu, setMenu } = useApp();
  const [active, setActive] = useState('home');
  const [hover, setHover] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const wrapRef = useRef(null);

  const inPortal = view === 'portal';
  const lit = inPortal ? null : (hover || active);

  // compact bar after the first bit of scrolling
  useEffect(() => {
    let tick = false;
    const on = () => { if (tick) return; tick = true; requestAnimationFrame(() => { setScrolled(scrollY > 24); tick = false; }); };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  // scroll-spy: the section crossing a thin band at the middle of the screen is "active"
  useEffect(() => {
    if (inPortal || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-42% 0px -53% 0px' });
    LINKS.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [inPortal]);

  // slide the highlight under the lit link (measured here, moved by CSS transform)
  useLayoutEffect(() => {
    const wrap = wrapRef.current; if (!wrap) return;
    const place = () => {
      const a = lit && wrap.querySelector('[data-id="' + lit + '"]');
      if (!a || !a.offsetWidth) { wrap.style.setProperty('--o', '0'); return; }
      wrap.style.setProperty('--x', a.offsetLeft + 'px'); wrap.style.setProperty('--w', a.offsetWidth + 'px'); wrap.style.setProperty('--o', '1');
    };
    place(); addEventListener('resize', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    return () => removeEventListener('resize', place);
  }, [lit]);

  const go = (e, id) => { e.preventDefault(); setMenu(false); goTo(id); };

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell bg-surface-container-low border-[3px] border-outline">
        <div className="nav-row px-3 sm:px-4 flex items-center justify-between gap-gutter-sm">
          <a href="#home" className="flex items-center gap-gutter-sm no-underline font-headline text-[16px] sm:text-title-lg text-on-secondary leading-none whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-2" onClick={(e) => go(e, 'home')}>
            <img src="/assets/logo.png" alt="" width="46" height="37" className="logo-mark shrink-0 w-[34px] sm:w-[42px] h-auto" decoding="async" />
            <span>Builders<br />Challenge</span>
          </a>

          <nav aria-label="Main" className="hidden xl:block">
            <div className="nl-wrap" ref={wrapRef} onMouseLeave={() => setHover(null)}>
              <span className="nl-ind" aria-hidden="true" />
              {LINKS.map((l) => (
                <a key={l.id} data-id={l.id} href={'#' + l.id} aria-current={!inPortal && active === l.id ? 'true' : undefined}
                  className={`nl px-2.5 py-2 font-label text-label-md uppercase whitespace-nowrap ${lit === l.id ? 'is-lit' : ''}`}
                  onMouseEnter={() => setHover(l.id)} onFocus={() => setHover(l.id)} onBlur={() => setHover(null)} onClick={(e) => go(e, l.id)}>
                  {l.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
            
            <span className="reg-wrap">
              <span className="reg-cap" aria-hidden="true" />
              <button id="headerPortalBtn" type="button" className={`reg-btn inline-flex items-center justify-center font-label border-[3px] border-ice px-2.5 py-2 min-[400px]:px-4 min-[400px]:py-2.5 sm:px-5 sm:py-2.5 shadow-[3px_3px_0_#2f5bff] sm:shadow-[4px_4px_0_#2f5bff] transition-transform duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#2f5bff] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold whitespace-nowrap shrink-0 cursor-pointer ${inPortal ? 'bg-gold text-on-gold' : 'bg-primary text-on-primary'}`} onClick={() => openPortal()}>
              <span id="headerPortalBtnLabel" className="text-[12px] min-[400px]:text-label-md sm:text-label-lg uppercase">
                {inPortal ? 'Loophouse Portal' : 'Register now ↗'}
              </span>
            </button>
              <span className="reg-flakes" aria-hidden="true">
                {REG_FLAKES.map((f, i) => <i key={i} style={{ left: f.l, width: f.s, height: f.s, '--d': f.d, '--t': f.t, '--dx': f.x }} />)}
              </span>
            </span>
            <button id="mobileMenuToggle" type="button" aria-expanded={menu} aria-controls="mobileMenuDrawer" aria-label="Toggle navigation menu" className={`burger xl:hidden ${menu ? 'is-open' : ''}`} onClick={() => setMenu(!menu)}>
              <i /><i /><i />
            </button>
          </div>
        </div>

        <div id="mobileMenuDrawer" className={`m-drawer xl:hidden ${menu ? 'open' : ''}`}>
          <div className="m-drawer-in">
            <nav aria-label="Mobile" className="flex flex-col px-3 sm:px-4 pb-gutter-sm">
              {LINKS.map((l, i) => (
                <a key={l.id} href={'#' + l.id} style={{ '--i': i }} className={`m-link ${!inPortal && active === l.id ? 'is-active' : ''}`} onClick={(e) => go(e, l.id)}>
                  <span className="m-num">0{i + 1}</span><span className="m-txt">{l.label}</span><span className="m-go" aria-hidden="true">›</span>
                </a>
              ))}
              
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
