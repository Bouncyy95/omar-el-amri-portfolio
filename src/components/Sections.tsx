import React from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import resumeDeUrl from '../assets/EL_AMRI_OMAR_Lebenslauf.pdf';
import { Projects } from './Projects';
import { Skills } from './Skills';
import { Education } from './Education';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';

export const Sections: React.FC = () => {
  const { copy, statusOf } = useCopyFeedback();

  const copyLabel = (key: string) => {
    const status = statusOf(key);
    if (status === 'copied') return 'Copied!';
    return status === 'failed' ? "Couldn't copy" : 'Copy';
  };

  return (
    <div className="relative z-10 bg-[#0b0d14]/85 border-t border-white/10 text-white">
      {/* 01 · MOBILE PROJECTS COMPONENT */}
      <Projects />

      {/* 02 · TECHNICAL PROFICIENCIES & SKILLS COMPONENT */}
      <Skills />

      {/* 03 · ACADEMIC FORMATION & CERTIFICATIONS */}
      <Education />

      {/* 04 · CONTACT */}
      <section id="contact" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-white/60 font-mono mb-3">
              04 · Contact
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight max-w-2xl text-balance">
              Get in touch.
            </h2>
          </div>
          <div className="flex flex-col gap-3 max-w-sm">
            <p className="text-sm text-white/60">
              Available for mobile engineering opportunities, architectural consultations, and technical collaborations.
            </p>
            <div className="text-xs font-mono text-white/60 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
              <span>Gummersbach, Germany · CET (UTC+1) · Remote-ready</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={resumeUrl}
                download="EL_AMRI_OMAR_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 bg-white text-black rounded-full text-sm font-medium min-h-11 px-5 hover:bg-black hover:text-white border border-transparent hover:border-white/40 transition-colors"
              >
                Download Resume
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
              </a>
              <a
                href={resumeDeUrl}
                download="EL_AMRI_OMAR_Lebenslauf.pdf"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-white rounded-full text-sm font-medium min-h-11 px-5 border border-white/40 hover:bg-white hover:text-black transition-colors"
              >
                Lebenslauf (Deutsch)
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Contact cards: GitHub, LinkedIn, Email, WhatsApp */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 1. GitHub */}
          <div className="group relative p-6 rounded-2xl card-pop transition-all duration-300 flex flex-col justify-between gap-6 focus-within:ring-2 focus-within:ring-indigo-300/70">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </div>
                <span className="text-xs font-mono uppercase text-white/60">Code</span>
              </div>
              <div className="text-xs text-white/60 font-mono uppercase tracking-wider mb-1">GitHub</div>
              <h3 className="text-lg font-medium text-white mb-2 break-all">
                <a href="https://github.com/OmaarElAmri" target="_blank" rel="noopener noreferrer" className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']">
                  github.com/OmaarElAmri
                </a>
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Open source repositories, Android samples, and side projects.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <a
                href="https://github.com/OmaarElAmri"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 md:min-h-8 text-white/70 hover:text-white underline underline-offset-2 transition-colors"
              >
                View Repositories ↗
              </a>
            </div>
          </div>

          {/* 2. LinkedIn */}
          <div className="group relative p-6 rounded-2xl card-pop transition-all duration-300 flex flex-col justify-between gap-6 focus-within:ring-2 focus-within:ring-indigo-300/70">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <span className="text-xs font-mono uppercase text-blue-400">Professional</span>
              </div>
              <div className="text-xs text-white/60 font-mono uppercase tracking-wider mb-1">LinkedIn</div>
              <h3 className="text-lg font-medium text-white mb-2 break-all">
                <a href="https://linkedin.com/in/omar-el-amri" target="_blank" rel="noopener noreferrer" className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']">
                  in/omar-el-amri
                </a>
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Professional history, recommendations, and updates.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <a
                href="https://linkedin.com/in/omar-el-amri"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 md:min-h-8 text-white/70 hover:text-white underline underline-offset-2 transition-colors"
              >
                View Profile ↗
              </a>
            </div>
          </div>

          {/* 3. Email */}
          <div className="group relative p-6 rounded-2xl card-pop transition-all duration-300 flex flex-col justify-between gap-6 focus-within:ring-2 focus-within:ring-indigo-300/70">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <span className="text-xs font-mono uppercase text-white/60">Direct</span>
              </div>
              <div className="text-xs text-white/60 font-mono uppercase tracking-wider mb-1">Email</div>
              <h3 className="text-lg font-medium text-white mb-2 break-all">
                <a href="mailto:omar_el_amri@icloud.com" className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']">
                  omar_el_amri@icloud.com
                </a>
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Direct inbox for employment, proposals, and consultation inquiries.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
              <a
                href="mailto:omar_el_amri@icloud.com"
                className="inline-flex items-center min-h-11 md:min-h-8 text-white/70 hover:text-white underline underline-offset-2 transition-colors"
              >
                Send Email ↗
              </a>
              <button
                type="button"
                onClick={() => copy('email', 'omar_el_amri@icloud.com')}
                aria-label="Copy email address"
                className="min-h-11 md:min-h-8 px-4 rounded-full border border-white/20 text-white/80 hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                {copyLabel('email')}
              </button>
            </div>
          </div>

          {/* 4. WhatsApp */}
          <div className="group relative p-6 rounded-2xl card-pop transition-all duration-300 flex flex-col justify-between gap-6 focus-within:ring-2 focus-within:ring-indigo-300/70">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </div>
                <span className="text-xs font-mono uppercase text-emerald-400/80">Chat</span>
              </div>
              <div className="text-xs text-white/60 font-mono uppercase tracking-wider mb-1">WhatsApp</div>
              <h3 className="text-lg font-medium text-white mb-2">
                <a
                  href="https://wa.me/4915206952679"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                >
                  +49 1520 6952679
                </a>
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Instant messaging for quick syncs and technical discussions.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
              <a
                href="https://wa.me/4915206952679"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 md:min-h-8 text-emerald-400 hover:text-emerald-300 underline underline-offset-2 transition-colors"
              >
                Chat on WhatsApp ↗
              </a>
              <button
                type="button"
                onClick={() => copy('whatsapp', '+49 1520 6952679')}
                aria-label="Copy WhatsApp number"
                className="min-h-11 md:min-h-8 px-4 rounded-full border border-white/20 text-white/80 hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                {copyLabel('whatsapp')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="py-12 px-5 sm:px-8 md:px-12 text-white/60 text-xs">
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
    </div>
  );
};
