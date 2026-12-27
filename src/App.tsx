import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Sections } from './components/Sections';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-white">
      <Navbar />

      {/* tabIndex lets the back-to-top button hand keyboard focus to the start of the page */}
      <main tabIndex={-1} className="outline-none">
        <Hero />
        {/* Projects, Skills, Education, Contact */}
        <Sections />
      </main>

      <Footer />
      <BackToTop />

      <Analytics />
    </div>
  );
}
