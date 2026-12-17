import React, { useState, useEffect } from 'react';

export const ExploreIndicator: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Hide once the user has actually scrolled down; show again near the top
    const handleScroll = () => {
      setVisible(window.scrollY < 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2.5 select-none transition-all duration-700 ease-out bg-transparent border-0 cursor-pointer group ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-white/70 font-body drop-shadow-sm group-hover:text-white transition-colors">
        Scroll to explore
      </span>

      {/* Cascading double chevron */}
      <span className="flex flex-col items-center -space-y-1.5 text-white/80 group-hover:text-white transition-colors">
        <svg
          width="16"
          height="16"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="scroll-chevron"
        >
          <path d="M3 5.25L7 9.25L11 5.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg
          width="16"
          height="16"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="scroll-chevron scroll-chevron-delayed"
        >
          <path d="M3 5.25L7 9.25L11 5.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
};
