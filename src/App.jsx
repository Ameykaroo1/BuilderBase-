import { useEffect, useState } from 'react';
import { Ctx } from './context';
import { TRACKS, RESOURCES, LOOPHOUSE_REGISTRATION_URL } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import { snow } from './snow';
import About from './components/About';
import Tracks from './components/Tracks';
import Timeline from './components/Timeline';
import Prizes from './components/Prizes';
import Resources from './components/Resources';
import Faq from './components/Faq';
import Contact from './components/Contact';
import PortalView from './components/PortalView';
import Footer from './components/Footer';
import ResourceModal from './components/ResourceModal';

export default function App() {
  const [view, setView] = useState('home');
  const [menu, setMenu] = useState(false);
  useEffect(() => { snow.start(); }, []);
  const [trackTitle, setTrackTitle] = useState(TRACKS[0].title);
  const [resKey, setResKey] = useState(null);
  const [pending, setPending] = useState(null);
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const track = TRACKS.find((t) => t.title === trackTitle) || TRACKS[0];
  const url = LOOPHOUSE_REGISTRATION_URL + (LOOPHOUSE_REGISTRATION_URL.includes('?') ? '&' : '?') + 'track=' + encodeURIComponent(track.title);
  const flash = (set) => { set(true); setTimeout(() => set(false), 2000); };

  const api = {
    view, menu, setMenu, track, url, copied, emailCopied, resource: resKey ? RESOURCES[resKey] : null,
    setTrack: setTrackTitle,
    openPortal: (title) => { setTrackTitle(title || TRACKS[0].title); setView('portal'); setMenu(false); window.scrollTo({ top: 0, behavior: 'instant' }); },
    goTo: (id) => { setMenu(false); setView('home'); setPending(id || 'home'); },
    openResource: setResKey,
    closeModal: () => setResKey(null),
    copyLink: () => navigator.clipboard?.writeText(url).then(() => flash(setCopied)),
    copyEmail: () => navigator.clipboard?.writeText('25lahotims@rbunagpur.in').then(() => flash(setEmailCopied)),
  };

  useEffect(() => {
    if (!pending || view !== 'home') return;
    const el = document.getElementById(pending);
    if (pending === 'home' || !el) window.scrollTo({ top: 0, behavior: 'smooth' });
    else el.scrollIntoView({ behavior: 'smooth' });
    setPending(null);
  }, [pending, view]);

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setResKey(null);
    addEventListener('keydown', esc);
    import('./animations.js'); // boot screen, progress bar, toasts, stat counters, cat
    return () => removeEventListener('keydown', esc);
  }, []);

  return (
    <Ctx.Provider value={api}>
      <Header />
      <main id="homeView" className={`flex-1 ${view === 'home' ? '' : 'hidden'}`}>
        <Hero /><Ticker /><About /><Tracks /><Timeline /><Prizes /><Resources /><Faq /><Contact />
      </main>
      <PortalView />
      <Footer />
      <ResourceModal />
    </Ctx.Provider>
  );
}
