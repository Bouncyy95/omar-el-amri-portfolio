import React from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import resumeDeUrl from '../assets/EL_AMRI_OMAR_Lebenslauf.pdf';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

/** Kept outside <main> so screen readers list it as the page footer. */
export const Footer: React.FC = () => (
  <footer className="border-t border-white/10 py-12 text-xs text-white/60">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:px-12 xl:flex-row">
      <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
        <span className="text-base font-medium text-white">Omar El Amri</span>
        <span aria-hidden="true">·</span>
        <span>{DEVELOPER_PROFILE.title}</span>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 text-white/70">
        <a href={resumeUrl} download="EL_AMRI_OMAR_Resume.pdf" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Download resume</a>
        <a href={resumeDeUrl} download="EL_AMRI_OMAR_Lebenslauf.pdf" className="inline-flex min-h-11 items-center transition-colors hover:text-white"><span><span lang="de">Lebenslauf</span> (DE)</span></a>
        <a href="#projects" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Projects</a>
        <a href="#skills" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Skills</a>
        <a href="#education" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Education</a>
        <a href="#contact" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Contact</a>
      </nav>

      <div className="flex shrink-0 flex-col items-center gap-1 font-mono xl:items-end">
        <span className="whitespace-nowrap">{DEVELOPER_PROFILE.email}</span>
        <span className="whitespace-nowrap">+49 1520 6952679 (phone or WhatsApp)</span>
      </div>
    </div>
  </footer>
);
