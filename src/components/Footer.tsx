import React from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import resumeDeUrl from '../assets/EL_AMRI_OMAR_Lebenslauf.pdf';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

/** Kept outside <main> so screen readers list it as the page footer. */
export const Footer: React.FC = () => (
  <footer className="relative z-10 bg-[#0b0d14]/85 py-12 px-5 sm:px-8 md:px-12 text-white/60 text-xs">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-3">
        <span className="text-base text-white font-medium">
          Omar El Amri
        </span>
        <span className="text-white leading-none">·</span>
        <span className="text-white/60 font-mono">{DEVELOPER_PROFILE.title}</span>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-x-6 text-white/70">
        <a href={resumeUrl} download="EL_AMRI_OMAR_Resume.pdf" className="inline-flex items-center min-h-11 hover:text-white transition-colors">Download Resume</a>
        <a href={resumeDeUrl} download="EL_AMRI_OMAR_Lebenslauf.pdf" className="inline-flex items-center min-h-11 hover:text-white transition-colors">Lebenslauf (DE)</a>
        <a href="#projects" className="inline-flex items-center min-h-11 hover:text-white transition-colors">Projects</a>
        <a href="#skills" className="inline-flex items-center min-h-11 hover:text-white transition-colors">Skills</a>
        <a href="#education" className="inline-flex items-center min-h-11 hover:text-white transition-colors">Education</a>
        <a href="#contact" className="inline-flex items-center min-h-11 hover:text-white transition-colors">Contact</a>
      </div>

      <div className="text-white/60 font-mono flex flex-wrap justify-center gap-x-4 gap-y-1">
        <span className="whitespace-nowrap">omar_el_amri@icloud.com</span>
        <span className="whitespace-nowrap">WhatsApp +49 1520 6952679</span>
      </div>
    </div>
  </footer>
);
