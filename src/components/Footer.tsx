import React from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import resumeDeUrl from '../assets/EL_AMRI_OMAR_Lebenslauf.pdf';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

/** Kept outside <main> so screen readers list it as the page footer. */
export const Footer: React.FC = () => (
  <footer className="border-t border-white/10 py-8 text-sm text-white/65">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-x-6 gap-y-2 px-5 sm:px-8 md:flex-row md:px-12">
      <p>
        <span className="font-medium text-white">{DEVELOPER_PROFILE.name}</span>, {DEVELOPER_PROFILE.title}
      </p>
      <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6">
        <a href={resumeUrl} download="EL_AMRI_OMAR_Resume.pdf" className="inline-flex min-h-11 items-center transition-colors hover:text-white">
          Resume (EN)
        </a>
        <a href={resumeDeUrl} download="EL_AMRI_OMAR_Lebenslauf.pdf" className="inline-flex min-h-11 items-center transition-colors hover:text-white">
          <span><span lang="de">Lebenslauf</span> (DE)</span>
        </a>
        <a href={`mailto:${DEVELOPER_PROFILE.email}`} className="inline-flex min-h-11 items-center transition-colors hover:text-white">
          {DEVELOPER_PROFILE.email}
        </a>
      </nav>
    </div>
  </footer>
);
