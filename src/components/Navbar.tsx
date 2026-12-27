import React, { useEffect, useState } from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTIONS = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
const SECTION_IDS = SECTIONS.map(({ id }) => id);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? 'border-white/10 bg-ink/90 backdrop-blur' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-1.5 sm:px-8 sm:py-2 md:px-12">
        <a
          href="#about"
          className="inline-flex min-h-11 items-center text-[17px] font-semibold tracking-tight text-white transition-opacity hover:opacity-70 sm:text-lg"
        >
          Omar El Amri
        </a>
        <nav aria-label="Primary" className="flex items-center gap-5 text-[15px] sm:gap-7 sm:text-base">
          {SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? 'location' : undefined}
              // Phones have room for Contact only; the other sections are one swipe away
              className={`min-h-11 items-center border-y-2 border-transparent text-white/75 transition-colors hover:text-white aria-[current]:border-b-emerald-400 aria-[current]:text-white ${
                id === 'contact' ? 'inline-flex' : 'hidden md:inline-flex'
              }`}
            >
              {label}
            </a>
          ))}
          <a
            href={resumeUrl}
            download="EL_AMRI_OMAR_Resume.pdf"
            className="inline-flex min-h-9 items-center rounded-full border border-white/35 px-4 text-white transition-colors hover:border-white hover:bg-white hover:text-ink pointer-coarse:min-h-11"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};
