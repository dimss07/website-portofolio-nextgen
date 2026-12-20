import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Projects } from './components/Projects';
import { NextjsLab } from './components/NextjsLab';
import { StackMatcher } from './components/StackMatcher';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<'id' | 'en'>('id');

  const toggleLang = () => {
    setLang((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToLab = () => {
    const el = document.getElementById('lab');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* 3-Zone Navigation Header */}
      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        onOpenContact={scrollToContact}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          lang={lang}
          onExploreProjects={scrollToProjects}
          onExploreLab={scrollToLab}
        />

        {/* Subtle Animated Section Divider Marquee */}
        <Marquee />

        <Projects lang={lang} />

        <NextjsLab lang={lang} />

        <StackMatcher lang={lang} />

        <Experience lang={lang} />

        <About lang={lang} />

        <Contact lang={lang} />
      </main>

      {/* Quiet Minimalist Footer */}
      <Footer lang={lang} />
    </div>
  );
}
