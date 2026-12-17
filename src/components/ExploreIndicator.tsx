import React from 'react';

const Chevron: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`scroll-chevron ${className}`}
    aria-hidden="true"
  >
    <path d="M3 5.25L7 9.25L11 5.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Sits at the bottom of the hero, which reserves padding for it, so it can't cover the buttons. */
export const ExploreIndicator: React.FC = () => (
  <button
    type="button"
    onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
    className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 select-none bg-transparent border-0 cursor-pointer group whitespace-nowrap"
  >
    <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-white/70 font-body group-hover:text-white transition-colors">
      Scroll to explore
    </span>
    <span className="flex flex-col items-center -space-y-1.5 text-white/80 group-hover:text-white transition-colors">
      <Chevron />
      <Chevron className="scroll-chevron-delayed" />
    </span>
  </button>
);
