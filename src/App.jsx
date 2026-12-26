import React, { useState, useRef, useCallback, useEffect } from 'react';
import Preloader from './components/Preloader';
import FrameOverlay from './components/FrameOverlay';
import EditorialMenuModal from './components/EditorialMenuModal';
import VerticalScroll from './components/VerticalScroll';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Stack from './components/Stack';
import Gallery from './components/Gallery';
import Marquee from './components/Marquee';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import { initScrollReveal } from './lib/reveal';

export default function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('portfolio-preloader-seen');
    } catch {
      return true;
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isProjectFocused, setIsProjectFocused] = useState(false);

  const frameOverlayRef = useRef(null);
  const scrollToSectionRef = useRef(null);
  const nextSectionRef = useRef(null);
  const prevSectionRef = useRef(null);

  const handleRegisterScrollTo = useCallback((fn, nextFn, prevFn) => {
    scrollToSectionRef.current = fn;
    if (nextFn) nextSectionRef.current = nextFn;
    if (prevFn) prevSectionRef.current = prevFn;
  }, []);

  const handleSelectSection = useCallback((sectionId) => {
    if (scrollToSectionRef.current) {
      scrollToSectionRef.current(sectionId);
    }
  }, []);

  const handleNextSection = useCallback(() => {
    if (nextSectionRef.current) {
      nextSectionRef.current();
    }
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    try {
      sessionStorage.setItem('portfolio-preloader-seen', '1');
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  // Reveal elemen [data-reveal] saat masuk viewport
  useEffect(() => {
    const cleanup = initScrollReveal();
    return cleanup;
  }, []);

  return (
    <>
      {loading && <Preloader onComplete={handlePreloaderComplete} />}

      <div className="bg-[#0B0B09] text-[#F2EEE5] relative w-full min-h-screen overflow-x-hidden">
        {/* Subtle Grain Texture */}
        <div className="editorial-grain" />

        {/* Outer Editorial Frame Overlay (Fixed Frame inspired by khanhnguyen.design) */}
        <FrameOverlay
          ref={frameOverlayRef}
          activeSection={activeSection}
          onOpenMenu={() => setIsMenuOpen(true)}
          onNextSection={handleNextSection}
          onSelectSection={handleSelectSection}
        />

        {/* Fullscreen Editorial Navigation Menu */}
        <EditorialMenuModal
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />

        {/* Main Vertical Track Container */}
        <VerticalScroll
          onActiveSectionChange={setActiveSection}
          frameOverlayRef={frameOverlayRef}
          registerScrollTo={handleRegisterScrollTo}
          isPaused={isMenuOpen || isResumeOpen || isProjectFocused}
        >
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onExploreWork={() => handleSelectSection('projects')}
          />
          <About />
          <Experience />
          <Education />
          <Certificates />
          <Stack />
          <Gallery onFocusChange={setIsProjectFocused} />
          <Marquee />
          <Contact onScrollToTop={() => handleSelectSection('home')} />
        </VerticalScroll>

        {/* Resume Lightbox Modal */}
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </>
  );
}
