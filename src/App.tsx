import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-white">
      <Navbar />

      {/* tabIndex lets the back-to-top button hand keyboard focus to the start of the page */}
      <main tabIndex={-1} className="outline-none">
        <Hero />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      <Analytics />
    </div>
  );
}
