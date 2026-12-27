import React from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import resumeDeUrl from '../assets/EL_AMRI_OMAR_Lebenslauf.pdf';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { ExploreIndicator } from './ExploreIndicator';
import { StayOrbShowcase } from './StayOrbShowcase';

export const Hero: React.FC = () => {
  const { copy, statusOf } = useCopyFeedback();
  const copyStatus = statusOf('email');

  return (
    <section
      id="about"
      className="relative flex min-h-svh flex-col justify-end pt-20 pb-24 sm:pt-24 sm:pb-28 md:justify-center md:pt-28"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center gap-12 px-5 sm:px-8 md:px-12">
        <div className="w-full min-w-0 max-w-3xl lg:w-auto">
          <p className="mb-4 text-sm text-white/60 sm:mb-5">{DEVELOPER_PROFILE.location}</p>

          <h1
            className="mb-3 font-medium tracking-[-0.02em] text-white sm:mb-4"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 5.5rem)', lineHeight: 1.04 }}
          >
            {DEVELOPER_PROFILE.name}
          </h1>

          <p className="mb-5 text-lg leading-snug text-white/80 sm:mb-6 sm:text-xl md:text-2xl">
            {DEVELOPER_PROFILE.title}
          </p>

          <p className="mb-5 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base md:text-[17px]">
            {DEVELOPER_PROFILE.bio}
          </p>

          {/* What recruiters check first */}
          <ul className="mb-7 space-y-1.5 text-sm leading-snug text-white/90 sm:mb-8 sm:text-[15px]">
            {DEVELOPER_PROFILE.hiringFacts.map((fact) => (
              <li key={fact} className="flex items-start gap-2.5">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-[3px] shrink-0 text-emerald-400" aria-hidden="true">
                  <path d="M2.5 7.5 5.5 10.5 11.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {fact}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            <a href="#projects" className="btn btn-primary grow sm:grow-0">
              Projects
            </a>
            <a href={resumeUrl} download="EL_AMRI_OMAR_Resume.pdf" className="btn btn-outline grow sm:grow-0">
              Resume (EN)
            </a>
            <a href={resumeDeUrl} download="EL_AMRI_OMAR_Lebenslauf.pdf" className="btn btn-outline grow sm:grow-0">
              <span><span lang="de">Lebenslauf</span> (DE)</span>
            </a>

            <button
              type="button"
              onClick={() => copy('email', DEVELOPER_PROFILE.email)}
              title="Copy email address"
              className="btn btn-outline group grow px-4 sm:grow-0"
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
                <span className="underline underline-offset-2">{DEVELOPER_PROFILE.email}</span>
              </span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="shrink-0">
                <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.2" />
                <path d="M2 8H1.5A0.5 0.5 0 0 1 1 7.5V1.5A0.5 0.5 0 0 1 1.5 1h6a0.5 0.5 0 0 1 0.5 0.5V2" stroke="currentColor" strokeWidth="1.2" />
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
