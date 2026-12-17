import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExploreIndicator } from './components/ExploreIndicator';
import { Sections } from './components/Sections';

export default function App() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden font-body select-text scroll-smooth bg-[#0b0d14] text-white">
      {/* Aurora backdrop: slow-drifting indigo & teal glows */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="aurora-blob aurora-indigo" />
        <div className="aurora-blob aurora-teal" />
        <div className="aurora-blob aurora-violet" />
      </div>
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.035]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* NAVBAR (fixed) */}
      <Navbar />

      {/* HERO SECTION */}
      <main>
        <Hero />
      </main>

      {/* Scroll to Explore indicator at bottom center */}
      <ExploreIndicator />

      {/* DETAILED CONTENT SECTIONS (Projects, Skills, Education, Contact) */}
      <Sections />
    </div>
  );
}
