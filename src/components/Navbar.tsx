import React from 'react';

export const Navbar: React.FC = () => {
  const handleContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-20 w-full px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center select-none bg-gradient-to-b from-black/80 via-black/40 to-transparent">
      <a
        href="#about"
        className="text-[17px] sm:text-[19px] text-white font-medium tracking-tight hover:opacity-70 transition-opacity"
      >
        Omar El Amri
      </a>
      <button
        type="button"
        onClick={handleContact}
        className="text-[17px] sm:text-[19px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity cursor-pointer bg-transparent border-0 p-0"
      >
        Get in touch
      </button>
    </header>
  );
};
