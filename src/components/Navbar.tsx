import React, { useEffect, useState } from 'react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-20 w-full px-5 sm:px-8 md:px-10 py-1.5 sm:py-2 flex justify-between items-center select-none border-b transition-colors duration-300 ${
        scrolled ? 'bg-[#0b0d14]/95 backdrop-blur-md border-white/10' : 'bg-transparent border-transparent'
      }`}
    >
      <a
        href="#about"
        className="inline-flex items-center min-h-11 text-[17px] sm:text-[19px] text-white font-medium tracking-tight hover:opacity-70 transition-opacity"
      >
        Omar El Amri
      </a>
      <button
        type="button"
        onClick={handleContact}
        className="inline-flex items-center min-h-11 text-[17px] sm:text-[19px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity cursor-pointer bg-transparent border-0 p-0"
      >
        Get in touch
      </button>
    </header>
  );
};
