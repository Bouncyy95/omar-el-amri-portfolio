import React, { useState, useEffect } from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { ExploreIndicator } from './ExploreIndicator';
import { StayOrbShowcase } from './StayOrbShowcase';

export const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { copy, statusOf } = useCopyFeedback();
  const copyStatus = statusOf('email');

  useEffect(() => {
    // Skip the entrance animation for users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsLoaded(true);
      return;
    }
    const raf = requestAnimationFrame(() => {
      setIsLoaded(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative z-[1] w-full min-h-svh flex flex-col justify-end pt-24 pb-28 md:justify-center md:pt-28 px-5 sm:px-8 md:px-10"
    >
      <div
        className={`relative z-10 w-full flex items-center gap-12 transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="max-w-3xl w-full lg:w-auto min-w-0">
          {/* Eyebrow */}
          <div className="text-xs uppercase tracking-[0.25em] text-white/60 font-mono mb-4 sm:mb-5">
            {DEVELOPER_PROFILE.location}
          </div>

          {/* Name */}
          <h1
            className="font-heading text-white font-medium tracking-tight mb-3 sm:mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
            }}
          >
            {DEVELOPER_PROFILE.name}
          </h1>

          {/* Title */}
          <p
            className="text-white/80 mb-5 sm:mb-6"
            style={{ fontSize: 'clamp(18px, 3vw, 24px)', lineHeight: 1.3, fontWeight: 400 }}
          >
            {DEVELOPER_PROFILE.title}
          </p>

          {/* Bio */}
          <p
            className="text-white/70 mb-5 max-w-xl"
            style={{ fontSize: 'clamp(15px, 2.2vw, 17px)', lineHeight: 1.55, fontWeight: 400 }}
          >
            {DEVELOPER_PROFILE.bio}
          </p>

          {/* What recruiters check first */}
          <ul className="mb-7 sm:mb-8 space-y-1.5 text-white/90 text-[14px] sm:text-[15px] leading-snug">
            {DEVELOPER_PROFILE.hiringFacts.map((fact) => (
              <li key={fact} className="flex items-start gap-2.5">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-[3px] shrink-0 text-emerald-400" aria-hidden="true">
                  <path d="M2.5 7.5 5.5 10.5 11.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {fact}
              </li>
            ))}
          </ul>

          {/* Action pill buttons */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 max-w-sm sm:max-w-none">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-3 grow sm:grow-0 sm:px-5 min-h-11 md:min-h-9 whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Projects
            </button>

            <a
              href={resumeUrl}
              download="EL_AMRI_OMAR_Resume.pdf"
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-3 grow sm:grow-0 sm:px-5 min-h-11 md:min-h-9 whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200"
            >
              Resume <span aria-hidden="true" className="hidden sm:inline ml-1.5">↓</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('skills')}
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-3 grow sm:grow-0 sm:px-5 min-h-11 md:min-h-9 whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Skills
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('education')}
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-3 grow sm:grow-0 sm:px-5 min-h-11 md:min-h-9 whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Education
            </button>

            {/* Outline pill button: copy email */}
            <button
              type="button"
              onClick={() => copy('email', DEVELOPER_PROFILE.email)}
              title="Click to copy email address"
              className="text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 min-h-11 md:min-h-9 whitespace-nowrap inline-flex items-center justify-center gap-2 sm:gap-3 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer group"
            >
              {/* Only the short label changes, so the pill never outgrows a small screen */}
              <span>
                <span
                  role="status"
                  className={
                    copyStatus === 'copied'
                      ? 'text-emerald-400 group-hover:text-emerald-700'
                      : copyStatus === 'failed'
                        ? 'text-amber-300 group-hover:text-amber-700'
                        : ''
                  }
                >
                  {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'failed' ? "Can't copy:" : 'Email me:'}
                </span>{' '}
                <span className="underline underline-offset-1">{DEVELOPER_PROFILE.email}</span>
              </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="shrink-0 transition-transform group-hover:scale-110"
                >
                  <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.2" />
                  <path
                    d="M2 8H1.5A0.5 0.5 0 0 1 1 7.5V1.5A0.5 0.5 0 0 1 1.5 1h6a0.5 0.5 0 0 1 0.5 0.5V2"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
            </button>
          </div>
        </div>

        <StayOrbShowcase />
      </div>

      <ExploreIndicator />
    </section>
  );
};
