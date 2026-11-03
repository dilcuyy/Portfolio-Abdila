import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { portfolioData } from '../data/portfolio';
import { X } from './Icons';
import ContourBackground from './ContourBackground';

// Posisi acak (deterministik) tiap thumbnail — sumbu X & Y, ukuran & rotasi beda
const SCATTER = [
  { x: 0, y: 2, w: 25, xm: 0, wm: 68, r: -2.6, z: 3 },
  { x: 24, y: 38, w: 22, xm: 26, wm: 58, r: 2.2, z: 4 },
  { x: 48, y: 0, w: 27, xm: 8, wm: 72, r: -1.4, z: 2 },
  { x: 71, y: 34, w: 27, xm: 20, wm: 62, r: 2.8, z: 5 },
  { x: 38, y: 64, w: 24, xm: 12, wm: 70, r: -1.8, z: 6 },
];

export default function Gallery({ onFocusChange }) {
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [mounted, setMounted] = useState(false);
  const overlayRef = useRef(null);

  const projects = portfolioData.projects || [];
  const focusedProject = focusedIndex !== null ? projects[focusedIndex] : null;

  // Sync focus state to parent HorizontalPan
  useEffect(() => {
    if (onFocusChange) {
      onFocusChange(focusedIndex !== null);
    }
  }, [focusedIndex, onFocusChange]);

  // Thumbnails fade/scale in on mount (staggered)
  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 150);
    return () => window.clearTimeout(t);
  }, []);

  // While the preview is open, keep wheel / touch from panning the site behind it
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    const stop = (e) => e.stopPropagation();
    el.addEventListener('wheel', stop, { passive: true });
    el.addEventListener('touchmove', stop, { passive: true });
    return () => {
      el.removeEventListener('wheel', stop);
      el.removeEventListener('touchmove', stop);
    };
  }, [focusedIndex]);

  // Keyboard navigation when a project is focused
  useEffect(() => {
    if (focusedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setFocusedIndex(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedIndex((prev) => (prev < projects.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : projects.length - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedIndex, projects.length]);

  const step = (dir) =>
    setFocusedIndex((prev) =>
      dir > 0
        ? prev < projects.length - 1
          ? prev + 1
          : 0
        : prev > 0
        ? prev - 1
        : projects.length - 1
    );

  return (
    <section
      id="projects"
      data-section-id="projects"
      className="w-full md:w-screen md:min-w-[100vw] min-h-[100dvh] md:h-[100dvh] shrink-0 md:snap-start md:snap-always flex flex-col justify-between pt-16 pb-6 md:pt-14 md:pb-8 px-4 sm:px-6 md:pl-28 md:pr-14 lg:pl-32 border-b md:border-b-0 md:border-r border-[#36332F] bg-[#1C1B18] relative select-none overflow-hidden isolate"
    >
      <ContourBackground index={4} className="absolute inset-0 -z-10" />
      {/* Top Header Eyebrow */}
      <div className="flex justify-between items-center pb-1.5 border-b border-[#36332F] w-full shrink-0">
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#D5CEC4] uppercase">
          05 — FEATURED PROJECTS
        </span>
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#8C8880] uppercase hidden sm:inline">
          SCATTERED THUMBNAIL SHOWCASE • ABDILA ASY SYAFIQ
        </span>
      </div>

      {/* Main Section Header */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end border-b border-[#36332F] pb-1.5 w-full shrink-0">
        <div className="sm:col-span-7 flex items-baseline space-x-2.5">
          <h2 className="font-serif-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-[#ECE8E1] font-normal tracking-tight uppercase leading-none">
            ALL WORK
          </h2>
          <span className="font-serif-display text-base sm:text-xl md:text-2xl text-[#8C8880]">
            ({projects.length})
          </span>
          <span className="text-[9px] sm:text-[10px] font-mono text-[#A29D93] uppercase tracking-wider ml-2 hidden lg:inline">
            [KLIK THUMBNAIL UNTUK FOKUS DETAIL PROYEK]
          </span>
        </div>

        {/* Legend + Total */}
        <div className="sm:col-span-5 flex items-center justify-between sm:justify-end sm:space-x-5">
          <div className="hidden sm:flex items-center space-x-2 font-mono text-[9px] sm:text-[10px] text-[#8C8880] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 border border-[#8C8880] bg-[#23221E]" />
            <span>POSISI &amp; UKURAN ACAK</span>
          </div>

          <div className="font-mono text-[10px] sm:text-xs text-[#8C8880] uppercase tracking-widest">
            TOTAL <span className="text-[#ECE8E1] font-semibold">{projects.length} PROJECTS</span>
          </div>
        </div>
      </div>

      {/* SCATTERED THUMBNAILS — posisi acak X & Y, bukan cuma horizontal */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col gap-5 md:block md:min-h-[340px] my-3 md:my-4">
        {projects.map((project, idx) => {
          const s = SCATTER[idx % SCATTER.length];
          return (
            <button
              type="button"
              key={project.id}
              onClick={() => setFocusedIndex(idx)}
              aria-label={`Buka detail proyek ${project.title}`}
              style={{
                '--x': `${s.x}%`,
                '--y': `${s.y}%`,
                '--w': `${s.w}%`,
                '--xm': `${s.xm}%`,
                '--wm': `${s.wm}%`,
                '--r': `${s.r}deg`,
                rotate: `${s.r}deg`,
                zIndex: s.z,
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.97)',
                transitionDelay: `${idx * 80}ms`,
              }}
              className="group relative md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-[var(--w)] w-[var(--wm)] ml-[var(--xm)] md:ml-0 bg-transparent border-0 p-0 cursor-pointer text-left transition-all duration-700 ease-out hover:z-50"
            >
              {/* FRAME THUMBNAIL */}
              <div className="relative w-full overflow-hidden border border-[#3A3733] bg-[#141311] shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition-all duration-300 group-hover:border-[#ECE8E1]/80 group-hover:shadow-[0_28px_60px_rgba(0,0,0,0.8)] group-hover:scale-[1.035]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="block w-full h-auto grayscale opacity-70 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100"
                />

                {/* Index chip */}
                <span className="absolute top-1.5 left-1.5 text-[8px] sm:text-[9px] font-mono tracking-wider text-[#ECE8E1] bg-[#0B0B09]/75 px-1.5 py-[2px] leading-none backdrop-blur-[2px]">
                  {(idx + 1).toString().padStart(2, '0')}
                </span>

                {/* Hover caption */}
                <span className="absolute inset-x-0 bottom-0 p-2 sm:p-2.5 bg-gradient-to-t from-[#0B0B09]/95 via-[#0B0B09]/70 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="block text-[7px] sm:text-[8px] font-mono uppercase tracking-widest text-[#A29D93] truncate">
                    {project.category}
                  </span>
                  <span className="mt-0.5 flex items-center justify-between gap-2">
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#ECE8E1] truncate">
                      {project.title}
                    </span>
                    <span className="text-[9px] font-mono text-[#ECE8E1] shrink-0">↗</span>
                  </span>
                </span>
              </div>

              {/* Label di bawah thumbnail */}
              <span className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-[#6A665E] group-hover:text-[#A29D93] transition-colors">
                <span className="truncate">{project.category?.split(' ')[0]}</span>
                <span className="shrink-0 tabular-nums">{(idx + 1).toString().padStart(2, '0')}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="pt-1.5 border-t border-[#36332F] flex flex-wrap gap-x-4 gap-y-1 justify-between items-center text-[8px] sm:text-[9px] font-mono text-[#6A665E] uppercase tracking-wider w-full shrink-0">
        <span>SEBARAN ACAK — {projects.length} PROYEK TERPILIH</span>
        <span className="hidden sm:inline">POSISI / UKURAN / ROTASI: RANDOM</span>
        <span className="text-[#8C8880]">KLIK THUMBNAIL UNTUK MEMBUKA DETAIL</span>
      </div>

      {/* FOCUSED PROJECT — CLEAN SPLIT VIEW (image + text, backdrop only) */}
      {focusedProject &&
        createPortal(
          <div
            ref={overlayRef}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#0B0B09]/95 backdrop-blur-md animate-fadeIn"
          >
            {/* Backdrop click to close */}
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setFocusedIndex(null)}
            />

            <div className="relative z-10 min-h-full w-full max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-12 flex flex-col justify-center">
              {/* Top bar: label + controls */}
              <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#36332F]">
                <div className="flex items-center space-x-3 font-mono text-[10px] sm:text-xs text-[#D8D0BF] uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#81C784] animate-pulse" />
                  <span className="font-semibold">
                    FOKUS PROYEK {(focusedIndex + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-[#6A665E]">/ {projects.length.toString().padStart(2, '0')}</span>
                </div>

                <div className="flex items-center space-x-3 sm:space-x-5 font-mono text-[10px] sm:text-xs uppercase tracking-wider">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="text-[#A29D93] hover:text-[#ECE8E1] transition-colors cursor-pointer"
                  >
                    ← PREV
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="text-[#A29D93] hover:text-[#ECE8E1] transition-colors cursor-pointer"
                  >
                    NEXT →
                  </button>
                  <button
                    type="button"
                    onClick={() => setFocusedIndex(null)}
                    className="p-1 -mr-1 text-[#A29D93] hover:text-[#ECE8E1] transition-colors cursor-pointer"
                    aria-label="Tutup detail proyek"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Split: image left, text right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
                {/* IMAGE */}
                <div className="lg:col-span-7">
                  <div className="w-full aspect-[1024/465] overflow-hidden border border-[#3A3733] bg-[#121110] shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
                    <img
                      src={focusedProject.image}
                      alt={focusedProject.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono text-[8px] sm:text-[9px] text-[#6A665E] uppercase tracking-wider">
                    <span>{focusedProject.id?.toUpperCase()}</span>
                    <span>PREVIEW 1024 × 465</span>
                  </div>
                </div>

                {/* TEXT */}
                <div className="lg:col-span-5">
                  <div className="flex items-center space-x-2 font-mono text-[9px] sm:text-[10px] text-[#8C8880] uppercase tracking-widest">
                    <span className="text-[#ECE8E1]">{focusedProject.category}</span>
                    <span className="text-[#6A665E]">•</span>
                    <span>2026</span>
                  </div>

                  <h2 className="mt-2 font-serif-display text-2xl sm:text-3xl lg:text-4xl text-[#ECE8E1] font-normal uppercase leading-[0.95]">
                    {focusedProject.title}
                  </h2>

                  <p className="mt-3 text-xs sm:text-sm text-[#A29D93] leading-relaxed font-sans">
                    {focusedProject.description}
                  </p>

                  {focusedProject.tech && (
                    <div className="mt-5 pt-3 border-t border-[#36332F]">
                      <h4 className="text-[9px] font-mono uppercase tracking-widest text-[#6A665E] mb-1.5">
                        TECHNOLOGIES & TOOLS
                      </h4>
                      <p className="text-[10px] sm:text-[11px] font-mono text-[#D5CEC4] uppercase tracking-wider leading-relaxed">
                        {focusedProject.tech.join('  /  ')}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#6A665E]">
                    <button
                      type="button"
                      onClick={() => setFocusedIndex(null)}
                      className="text-[#ECE8E1] hover:text-white transition-colors cursor-pointer"
                    >
                      TUTUP [ESC]
                    </button>
                    <span>← → UNTUK NAVIGASI</span>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
