import {TRACKS} from '../data';
import Starfield from './Starfield';
import {useApp} from '../context';

export default function Footer() {
  const {openPortal,goTo,openResource,view,menu,setMenu,track,setTrack,url,copied,copyLink,emailCopied,copyEmail,resource,closeModal} = useApp();
  return (
    <footer className="bg-surface border-t-[3px] border-outline py-10">
      <div className="max-w-[1100px] mx-auto px-page-margin flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-start">
          <div>
            <a href="#home" className="font-headline text-title-lg text-on-secondary hover:text-primary transition-colors" onClick={(e)=>{e.preventDefault();goTo("home")}}>
              <span className="inline-flex items-center gap-gutter-sm"><img src="/assets/logo.png" alt="" width="38" height="30" className="w-[38px] h-auto" loading="lazy" decoding="async" />Builders Challenge</span>
            </a>
            <p className="font-body text-body-md text-on-surface-muted mt-2 max-w-[300px]">
              {" An individual cryptography & blockchain innovation challenge presented by RBU × Blockchain. "}
            </p>
          </div>
          <div>
            <span className="font-label text-label-sm text-primary uppercase block mb-2">
              QUICK LINKS
            </span>
            <ul className="list-none m-0 p-0 grid grid-cols-2 gap-y-2 gap-x-4 font-label text-label-sm">
              <li>
                <a href="#about" className="text-on-surface-muted hover:text-primary" onClick={(e)=>{e.preventDefault();goTo("about")}}>
                  About
                </a>
              </li>
              <li>
                <a href="#tracks" className="text-on-surface-muted hover:text-primary" onClick={(e)=>{e.preventDefault();goTo("tracks")}}>
                  Tracks
                </a>
              </li>
              <li>
                <a href="#timeline" className="text-on-surface-muted hover:text-primary" onClick={(e)=>{e.preventDefault();goTo("timeline")}}>
                  Timeline
                </a>
              </li>
              <li>
                <a href="#prizes" className="text-on-surface-muted hover:text-primary" onClick={(e)=>{e.preventDefault();goTo("prizes")}}>
                  Prizes
                </a>
              </li>
              <li>
                <a href="#resources" className="text-on-surface-muted hover:text-primary" onClick={(e)=>{e.preventDefault();goTo("resources")}}>
                  Resources
                </a>
              </li>
              <li>
                <a href="#faq" className="text-on-surface-muted hover:text-primary" onClick={(e)=>{e.preventDefault();goTo("faq")}}>
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-on-surface-muted hover:text-primary" onClick={(e)=>{e.preventDefault();goTo("contact")}}>
                  Contact
                </a>
              </li>
              <li>
                <button type="button" className="text-gold hover:text-primary cursor-pointer" onClick={()=>openPortal()}>
                  Loophouse ↗
                </button>
              </li>
            </ul>
          </div>
          <div>
            <span className="font-label text-label-sm text-primary uppercase block mb-2">
              CONNECT
            </span>
            <div className="flex flex-col gap-2 font-body text-body-md">
              <a href="mailto:25lahotims@rbunagpur.in" className="text-on-surface hover:text-primary break-all">
                25lahotims@rbunagpur.in
              </a>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-label-sm text-on-surface-muted">
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Discord ↗
                </a>
                <span aria-hidden="true">
                  ·
                </span>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  GitHub ↗
                </a>
                <span aria-hidden="true">
                  ·
                </span>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  X ↗
                </a>
                <span aria-hidden="true">
                  ·
                </span>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t-2 border-surface-container-high pt-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-label text-label-sm text-on-surface-subtle">
          <span>
            RBU × Blockchain · #BuildersChallenge
          </span>
          <span>
            Individual Student Innovation Challenge
          </span>
        </div>
      </div>
    </footer>
  );
}
