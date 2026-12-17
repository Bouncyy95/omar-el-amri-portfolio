import React, { useState, useEffect } from 'react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="about"
      className="relative z-[1] w-full h-screen min-h-screen flex flex-col justify-end pb-16 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden"
    >
      <div
        className={`max-w-3xl relative z-10 w-full transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Eyebrow */}
        <div className="text-xs uppercase tracking-[0.25em] text-white/50 font-mono mb-4 sm:mb-5">
          Mobile Developer · Gummersbach, Germany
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
          className="text-white/65 mb-7 sm:mb-8 max-w-xl"
          style={{ fontSize: 'clamp(15px, 2.2vw, 17px)', lineHeight: 1.55, fontWeight: 400 }}
        >
          {DEVELOPER_PROFILE.bio}
        </p>

        {/* Action pill buttons */}
        <div className="flex flex-wrap gap-y-1">
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Projects
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('skills')}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Skills
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('education')}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Education
          </button>

          {/* Outline pill button: copy email */}
          <button
            type="button"
            onClick={handleCopyEmail}
            title="Click to copy email address"
            className="text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap inline-flex items-center justify-center gap-2 sm:gap-3 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer group"
          >
            <span>
              Email me:{' '}
              <span className="underline underline-offset-1">{DEVELOPER_PROFILE.email}</span>
            </span>
            {copied ? (
              <span className="inline-flex items-center text-xs font-medium text-emerald-400 group-hover:text-emerald-700">
                Copied!
              </span>
            ) : (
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
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
