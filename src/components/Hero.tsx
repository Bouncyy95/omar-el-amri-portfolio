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
      className="relative flex min-h-svh flex-col overflow-hidden pt-18 sm:pt-24 lg:justify-center lg:pb-24"
    >
      <div className="mx-auto flex w-full max-w-7xl grow flex-col px-5 sm:px-8 md:px-12 lg:grow-0 lg:flex-row lg:items-center lg:gap-10">
        <div className="relative z-10 w-full max-w-xl shrink-0 lg:w-[47%]">
          <p className="mb-2 text-[15px] text-white/65 sm:mb-4 sm:text-base">{DEVELOPER_PROFILE.location}</p>

          <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-white">
            {DEVELOPER_PROFILE.name}
          </h1>
          <p className="mt-1.5 text-xl text-white/85 sm:mt-3 sm:text-2xl">{DEVELOPER_PROFILE.title}</p>

          <p className="mt-3 text-[15px] leading-normal text-white/75 sm:mt-6 sm:text-lg sm:leading-relaxed">
            {DEVELOPER_PROFILE.bio}
          </p>

          {/* What recruiters check first */}
          <ul className="mt-3 space-y-1 text-sm leading-snug tracking-tight max-[379px]:text-[13px] text-white sm:mt-6 sm:space-y-2 sm:text-base sm:tracking-normal">
            {DEVELOPER_PROFILE.hiringFacts.map((fact) => (
              <li key={fact} className="flex items-start gap-2 sm:gap-2.5">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 shrink-0 text-emerald-400 sm:mt-1" aria-hidden="true">
                  <path d="M2.5 7.5 5.5 10.5 11.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {fact}
              </li>
            ))}
          </ul>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap">
            <a href="#projects" className="btn btn-primary">
              Projects
            </a>
            <a href={`mailto:${DEVELOPER_PROFILE.email}`} className="btn btn-outline sm:hidden">
              Email me
            </a>
            <a href={resumeUrl} download="EL_AMRI_OMAR_Resume.pdf" className="btn btn-outline">
              Resume (EN)
            </a>
            <a href={resumeDeUrl} download="EL_AMRI_OMAR_Lebenslauf.pdf" className="btn btn-outline">
              <span><span lang="de">Lebenslauf</span> (DE)</span>
            </a>

            {/* Only the short label changes, so the pill keeps its width when it reports the result */}
            <button
              type="button"
              onClick={() => copy('email', DEVELOPER_PROFILE.email)}
              title="Copy email address"
              className="btn btn-outline group hidden sm:inline-flex"
            >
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

      {/* Below lg the phones run off the bottom of the screen, so they fade out behind the scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-ink from-55% to-transparent sm:h-40 lg:hidden" aria-hidden="true" />
      <ExploreIndicator />
    </section>
  );
};
