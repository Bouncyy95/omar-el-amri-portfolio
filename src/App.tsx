import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Sections } from './components/Sections';

export default function App() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden font-body select-text scroll-smooth bg-[#0b0d14] text-white">
      {/* Aurora backdrop: drifting glows that crossfade between hues */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="aurora-blob aurora-a1" />
        <div className="aurora-blob aurora-a2" />
        <div className="aurora-blob aurora-b1" />
        <div className="aurora-blob aurora-b2" />
        <div className="aurora-blob aurora-c1" />
        <div className="aurora-blob aurora-c2" />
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

      {/* DETAILED CONTENT SECTIONS (Projects, Skills, Education, Contact) */}
      <Sections />

      <Analytics />
      <SpeedInsights />
    </div>
  );
}
