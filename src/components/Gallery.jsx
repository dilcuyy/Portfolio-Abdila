import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { portfolioData } from '../data/portfolio';
import { X } from './Icons';
import ContourBackground from './ContourBackground';

// Posisi acak (deterministik) tiap thumbnail untuk mode Scatter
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
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState('scatter');
  const overlayRef = useRef(null);
  const sectionRef = useRef(null);

  const projects = portfolioData.projects || [];

  const filters = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.filter).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(
    () => (activeFilter === 'All' ? projects : projects.filter((p) => p.filter === activeFilter)),
    [projects, activeFilter]
  );

  const focusedProject = focusedIndex !== null ? filtered[focusedIndex] : null;

  // Sync focus state ke parent VerticalScroll
  useEffect(() => {
    if (onFocusChange) {
      onFocusChange(focusedIndex !== null);
    }
  }, [focusedIndex, onFocusChange]);

  // Thumbnails fade/scale in saat section masuk viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setMounted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lock scroll halaman saat preview proyek terbuka
  useEffect(() => {
    if (focusedIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [focusedIndex]);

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
        setFocusedIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedIndex, filtered.length]);

  const step = (dir) =>
    setFocusedIndex((prev) =>
      dir > 0
        ? prev < filtered.length - 1
          ? prev + 1
          : 0
        : prev > 0
        ? prev - 1
        : filtered.length - 1
    );

  const handleFilter = (f) => {
    setActiveFilter(f);
    setFocusedIndex(null);
  };

  return (
    <section
      id="projects"
      data-section-id="projects"
      ref={sectionRef}
      className="w-full min-h-[100dvh] flex flex-col justify-between pt-16 pb-6 md:pt-14 md:pb-8 px-4 sm:px-6 md:pl-28 md:pr-14 lg:pl-32 border-b border-[#36332F] bg-[#1C1B18] relative overflow-hidden isolate"
    >
      <ContourBackground index={6} className="absolute inset-0 -z-10" />

      {/* Top Header Eyebrow */}
      <div className="flex justify-between items-center pb-1.5 border-b border-[#36332F] w-full shrink-0">
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#D5CEC4] uppercase">
          07 — FEATURED PROJECTS
        </span>
      </div>

      {/* Main Section Header */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end border-b border-[#36332F] pb-1.5 w-full shrink-0 pt-3">
        <div className="sm:col-span-7 flex items-baseline space-x-2.5">
          <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#ECE8E1] font-normal tracking-tight uppercase leading-none">
            ALL WORK
          </h2>
          <span className="font-serif-display text-base sm:text-xl md:text-2xl text-[#A29D93]">
            ({filtered.length})
          </span>
        </div>
      </div>

      {/* Filter chips + view mode toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 w-full shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map((f) => {
            const count = f === 'All' ? projects.length : projects.filter((p) => p.filter === f).length;
            const isActive = activeFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => handleFilter(f)}
                className={`px-3 py-1.5 border font-mono text-[10px] sm:text-[11px] uppercase tracking-wider cursor-pointer transition-all ${
                  isActive
                    ? 'bg-[#A8C8FF] text-[#0B0B09] border-[#A8C8FF] font-bold'
                    : 'bg-[#1C1B18] text-[#A29D93] border-[#36332F] hover:text-[#ECE8E1] hover:border-[#A29D93]'
                }`}
              >
                {f} <span className={isActive ? 'opacity-70' : 'opacity-60'}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {[
            { id: 'scatter', label: 'Scatter' },
            { id: 'grid', label: 'Grid' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              className={`px-3 py-1.5 border font-mono text-[10px] sm:text-[11px] uppercase tracking-wider cursor-pointer transition-all ${
                viewMode === mode.id
                  ? 'border-[#ECE8E1] bg-[#23221E] text-[#ECE8E1] font-bold'
                  : 'border-[#36332F] bg-[#1C1B18] text-[#A29D93] hover:text-[#ECE8E1] hover:border-[#A29D93]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* SCATTER / GRID VIEW */}
      <div data-reveal className="flex-1 flex flex-col min-h-0">
      {viewMode === 'scatter' ? (
        <div
          className="relative flex-1 min-h-0 w-full flex flex-col gap-5 md:block md:min-h-[340px] my-3 md:my-4"
        >
          {filtered.map((project, idx) => {
            const s = SCATTER[idx % SCATTER.length];
            return (
              <button
                type="button"
                key={project.id}
                onClick={() => setFocusedIndex(idx)}
                aria-label={`Open project detail: ${project.title}`}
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
                <div className="relative w-full overflow-hidden border border-[#3A3733] bg-[#141311] shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition-all duration-300 group-hover:border-[#A8C8FF]/80 group-hover:shadow-[0_28px_60px_rgba(0,0,0,0.8)] group-hover:scale-[1.035]">
                  <img
                    src={project.image}
                    alt={project.title}
                    width="1024"
                    height="465"
                    decoding="async"
                    loading="lazy"
                    className="block w-full h-auto grayscale opacity-70 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100"
                  />

                  {/* Year badge */}
                  <span className="absolute top-1.5 right-1.5 text-[8px] sm:text-[9px] font-mono tracking-wider text-[#ECE8E1] bg-[#0B0B09]/75 px-1.5 py-[2px] leading-none backdrop-blur-[2px] border border-[#36332F]">
                    {project.year}
                  </span>

                  {/* Index chip */}
                  <span className="absolute top-1.5 left-1.5 text-[8px] sm:text-[9px] font-mono tracking-wider text-[#ECE8E1] bg-[#0B0B09]/75 px-1.5 py-[2px] leading-none backdrop-blur-[2px]">
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>

                  {/* Hover caption (always visible on touch/mobile) */}
                  <span className="absolute inset-x-0 bottom-0 p-2 sm:p-2.5 bg-gradient-to-t from-[#0B0B09]/95 via-[#0B0B09]/70 to-transparent opacity-100 translate-y-0 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">
                    <span className="block text-[7px] sm:text-[8px] font-mono uppercase tracking-widest text-[#A29D93] truncate">
                      {project.category}
                    </span>
                    <span className="mt-0.5 flex items-center justify-between gap-2">
                      <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#ECE8E1] truncate">
                        {project.title}
                      </span>
                      <span className="text-[9px] font-mono text-[#A8C8FF] shrink-0">↗</span>
                    </span>
                  </span>
                </div>

                {/* Label di bawah thumbnail */}
                <span className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#A29D93] group-hover:text-[#ECE8E1] transition-colors">
                  <span className="truncate md:hidden">{project.title}</span>
                  <span className="truncate hidden md:inline">{project.filter}</span>
                  <span className="shrink-0 tabular-nums">{(idx + 1).toString().padStart(2, '0')}</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        /* GRID VIEW */
        <div
          className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 content-start my-4"
        >
          {filtered.map((project, idx) => (
            <button
              type="button"
              key={project.id}
              onClick={() => setFocusedIndex(idx)}
              aria-label={`Open project detail: ${project.title}`}
              className="group text-left w-full border border-[#36332F] bg-[#23221E] cursor-pointer flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#A8C8FF]/70"
            >
              {/* Thumbnail */}
              <span className="relative block w-full aspect-[16/9] overflow-hidden border-b border-[#36332F] bg-[#121110]">
                <img
                  src={project.image}
                  alt={project.title}
                  width="1024"
                  height="465"
                  decoding="async"
                  loading="lazy"
                  className="w-full h-full object-cover object-top grayscale opacity-80 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.03]"
                />
                <span className="absolute top-2 right-2 px-2 py-0.5 bg-[#0B0B09]/80 border border-[#36332F] font-mono text-[9px] sm:text-[10px] text-[#ECE8E1] uppercase tracking-wider">
                  {project.year}
                </span>
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#A8C8FF] text-[#0B0B09] font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                  {project.filter}
                </span>
              </span>

              {/* Body */}
              <span className="flex flex-col gap-2 p-4 sm:p-5 w-full">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-serif-display text-lg sm:text-2xl text-[#ECE8E1] leading-tight">
                    {project.title}
                  </span>
                  <span className="text-[#A8C8FF] text-base shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </span>

                <span className="font-mono text-[10px] sm:text-[11px] text-[#A29D93] uppercase tracking-wider">
                  {project.tech?.join(', ')}
                </span>

                <span className="block h-px w-full bg-[#36332F]" />

                <span className="grid grid-cols-2 gap-3">
                  <span className="flex flex-col">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#A29D93]">TYPE</span>
                    <span className="font-mono text-[11px] sm:text-xs text-[#ECE8E1]">{project.type}</span>
                  </span>
                  <span className="flex flex-col">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#A29D93]">DURATION</span>
                    <span className="font-mono text-[11px] sm:text-xs text-[#ECE8E1]">{project.duration}</span>
                  </span>
                </span>

                <span className="inline-flex items-center gap-2 self-start px-3 py-1.5 border border-[#D8D0BF]/60 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#ECE8E1] group-hover:border-[#A8C8FF] group-hover:text-[#A8C8FF] transition-colors">
                  See Details →
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
      </div>

      {/* FOCUSED PROJECT MODAL — fit 1 layar desktop */}
      {focusedProject &&
        createPortal(
          <div
            ref={overlayRef}
            className="fixed inset-0 z-[9990] bg-[#0B0B09]/95 backdrop-blur-md animate-fadeIn flex items-center justify-center p-3 sm:p-5 md:p-6"
          >
            {/* Backdrop click to close */}
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setFocusedIndex(null)}
            />

            <div className="relative z-10 w-full max-w-6xl h-[92dvh] max-h-[92dvh] bg-[#1C1B18] border border-[#36332F] shadow-2xl flex flex-col overflow-hidden">
              {/* Top bar: counter + controls */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#36332F] bg-[#23221E] shrink-0">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#A29D93]">
                  <span className="text-[#ECE8E1] font-semibold">
                    {(focusedIndex + 1).toString().padStart(2, '0')}
                  </span>{' '}
                  / {filtered.length.toString().padStart(2, '0')}
                </span>

                <div className="flex items-center gap-3 sm:gap-5 font-mono text-[10px] sm:text-xs uppercase tracking-wider">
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
                    aria-label="Close project detail"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Content: image left + text right (desktop), stacked (mobile) */}
              <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
                {/* Hero image */}
                <div className="relative lg:col-span-7 w-full aspect-[1024/465] lg:aspect-auto lg:h-full overflow-hidden bg-[#121110] border-b lg:border-b-0 lg:border-r border-[#36332F] flex items-center justify-center">
                  <img
                    src={focusedProject.image}
                    alt={focusedProject.title}
                    width="1024"
                    height="465"
                    decoding="async"
                    className="w-full h-full object-contain object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1C1B18] to-transparent" />
                  <div className="absolute bottom-3 left-3 sm:left-5 flex items-center gap-2">
                    {focusedProject.tech?.[0] && (
                      <span className="px-2.5 py-1 bg-[#A8C8FF] text-[#0B0B09] font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                        {focusedProject.tech[0]}
                      </span>
                    )}
                    <span className="px-2.5 py-1 border border-[#D8D0BF]/50 bg-[#1C1B18]/80 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#ECE8E1]">
                      {focusedProject.year}
                    </span>
                  </div>
                </div>

                {/* Text panel */}
                <div className="lg:col-span-5 min-h-0 overflow-y-auto p-4 sm:p-6 flex flex-col gap-3">
                  <div>
                    <h2 className="font-serif-display text-2xl sm:text-3xl text-[#ECE8E1] font-normal uppercase leading-[0.95]">
                      {focusedProject.title}
                    </h2>
                    <p className="mt-2 font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#A29D93]">
                      {focusedProject.type} • Duration: {focusedProject.duration}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#A29D93] leading-relaxed font-sans">
                    {focusedProject.description}
                  </p>

                  {focusedProject.highlights?.length > 0 && (
                    <div className="pt-3 border-t border-[#36332F]">
                      <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#A29D93] mb-2">
                        KEY HIGHLIGHTS
                      </h4>
                      <ul className="space-y-1.5">
                        {focusedProject.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="flex gap-2.5 text-xs font-mono text-[#D5CEC4] leading-relaxed"
                          >
                            <span className="text-[#A8C8FF] shrink-0">✦</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {focusedProject.tech?.length > 0 && (
                    <div className="pt-3 border-t border-[#36332F]">
                      <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#A29D93] mb-2">
                        TECH STACK
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {focusedProject.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 border border-[#36332F] bg-[#23221E] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#D5CEC4]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-auto pt-3 border-t border-[#36332F] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setFocusedIndex(null)}
                      className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#ECE8E1] hover:text-[#A8C8FF] transition-colors cursor-pointer"
                    >
                      CLOSE [ESC]
                    </button>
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
