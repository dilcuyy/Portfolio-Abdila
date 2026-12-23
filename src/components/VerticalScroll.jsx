import React, { useRef, useEffect, useCallback } from 'react';

/**
 * VerticalScroll
 * Layout vertikal murni (semua ukuran layar): tiap section ditumpuk ke bawah,
 * scroll pakai scrollbar/wheel/touch natural. Komponen ini hanya mengurus:
 *  - progress bar di FrameOverlay
 *  - deteksi section aktif untuk menu & overlay
 *  - navigasi programatik (menu, tombol, keyboard)
 */
export default function VerticalScroll({
  children,
  onActiveSectionChange,
  frameOverlayRef,
  registerScrollTo,
  isPaused = false,
}) {
  const trackRef = useRef(null);
  const currentSectionRef = useRef('home');
  const pausedRef = useRef(isPaused);
  pausedRef.current = isPaused;

  // Header mobile fixed setinggi 56px; di desktop tidak ada header atas.
  const getTopOffset = () => (window.innerWidth < 768 ? 56 : 0);

  const getPanels = useCallback(() => {
    if (!trackRef.current) return [];
    return Array.from(trackRef.current.querySelectorAll('[data-section-id]'));
  }, []);

  const getPanelTop = useCallback((panel) => {
    return panel.getBoundingClientRect().top + window.scrollY;
  }, []);

  const scrollToSection = useCallback(
    (sectionId) => {
      const panels = getPanels();
      const targetPanel = panels.find((p) => p.getAttribute('data-section-id') === sectionId);
      if (!targetPanel) return;

      currentSectionRef.current = sectionId;
      if (onActiveSectionChange) {
        onActiveSectionChange(sectionId);
      }

      const targetTop = Math.max(0, getPanelTop(targetPanel) - getTopOffset());
      window.scrollTo({
        top: targetTop,
        behavior: 'smooth',
      });
    },
    [getPanels, getPanelTop, onActiveSectionChange]
  );

  const goToNext = useCallback(() => {
    const panels = getPanels();
    if (!panels.length) return;

    const currentPos = window.scrollY + getTopOffset() + 24;
    const nextPanel = panels.find((p) => getPanelTop(p) > currentPos + 25);

    if (nextPanel) {
      scrollToSection(nextPanel.getAttribute('data-section-id'));
    } else {
      scrollToSection(panels[panels.length - 1].getAttribute('data-section-id'));
    }
  }, [getPanels, getPanelTop, scrollToSection]);

  const goToPrev = useCallback(() => {
    const panels = getPanels();
    if (!panels.length) return;

    const currentPos = window.scrollY + getTopOffset() + 24;
    const prevPanel = [...panels].reverse().find((p) => getPanelTop(p) < currentPos - 25);

    if (prevPanel) {
      scrollToSection(prevPanel.getAttribute('data-section-id'));
    } else {
      scrollToSection(panels[0].getAttribute('data-section-id'));
    }
  }, [getPanels, getPanelTop, scrollToSection]);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Progress bar overlay (vertikal)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;

      if (frameOverlayRef && frameOverlayRef.current) {
        frameOverlayRef.current.updateProgress(progress);
      }

      // 2. Deteksi section aktif berdasarkan posisi scroll vertikal
      const panels = getPanels();
      if (!panels.length) return;

      const probe = window.scrollY + getTopOffset() + window.innerHeight * 0.35;
      let activeId = panels[0].getAttribute('data-section-id');

      panels.forEach((panel) => {
        const top = getPanelTop(panel);
        if (probe >= top && probe < top + panel.offsetHeight) {
          activeId = panel.getAttribute('data-section-id');
        }
      });

      // Kalau sudah mentok paling bawah, pastikan section terakhir aktif
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        activeId = panels[panels.length - 1].getAttribute('data-section-id');
      }

      if (activeId !== currentSectionRef.current) {
        currentSectionRef.current = activeId;
        if (onActiveSectionChange) {
          onActiveSectionChange(activeId);
        }
      }
    };

    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        handleScroll();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    handleScroll();

    // KEYBOARD SHORTCUTS: navigasi antar section (vertikal)
    const handleKeyDown = (e) => {
      if (pausedRef.current) return;
      const target = e.target;
      if (
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      ) {
        return;
      }

      if (
        e.key === 'Enter' ||
        e.key === 'ArrowDown' ||
        e.key === 'ArrowRight' ||
        e.key === 'PageDown'
      ) {
        e.preventDefault();
        goToNext();
      } else if (
        e.key === 'ArrowUp' ||
        e.key === 'ArrowLeft' ||
        e.key === 'PageUp' ||
        (e.key === 'Enter' && e.shiftKey)
      ) {
        e.preventDefault();
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [frameOverlayRef, getPanels, getPanelTop, goToNext, goToPrev, onActiveSectionChange]);

  useEffect(() => {
    if (registerScrollTo) {
      registerScrollTo(scrollToSection, goToNext, goToPrev);
    }
  }, [registerScrollTo, scrollToSection, goToNext, goToPrev]);

  return (
    <div className="relative w-full">
      <div ref={trackRef} className="flex flex-col w-full">
        {children}
      </div>
    </div>
  );
}
