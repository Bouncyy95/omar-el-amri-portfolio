import React, { useEffect, useState } from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? 'bg-ink/90 backdrop-blur border-white/10' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-1.5 sm:px-8 sm:py-2 md:px-12">
        <a
          href="#about"
          className="inline-flex min-h-11 items-center text-[17px] font-medium tracking-tight text-white transition-opacity hover:opacity-70 sm:text-lg"
        >
          Omar El Amri
        </a>
        <nav aria-label="Primary" className="flex items-center gap-5 text-[15px] sm:gap-7 sm:text-base">
          <a href={resumeUrl} download="EL_AMRI_OMAR_Resume.pdf" className="inline-flex min-h-11 items-center text-white/80 transition-colors hover:text-white">
            Resume
          </a>
          <a href="#contact" className="inline-flex min-h-11 items-center text-white/80 transition-colors hover:text-white">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};
