import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/motion';
import { FileText, ArrowUpRight } from './Icons';
import { portfolioData } from '../data/portfolio';
import ContourBackground from './ContourBackground';
import { asset } from '../lib/asset';

const ROLES = ['Web Development', 'UI/UX Design', 'Data & Systems', 'Mobile Apps'];

function DraggableSticker({ label, initial = { x: 0, y: 0 } }) {
  const [pos, setPos] = useState(initial);
  const dragRef = useRef(null);

  const onPointerDown = (e) => {
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };
  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    const d = dragRef.current;
    setPos({ x: d.origX + (e.clientX - d.startX), y: d.origY + (e.clientY - d.startY) });
  };
  const onPointerUp = (e) => {
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      className="relative hidden md:inline-flex touch-none cursor-grab active:cursor-grabbing select-none items-center border border-[#A8C8FF]/50 bg-[#23221E] px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#ECE8E1] shadow-[4px_4px_0_rgba(168,200,255,0.25)] transition-shadow duration-300 hover:shadow-[6px_6px_0_rgba(168,200,255,0.35)]"
    >
      <span className="text-[#A8C8FF]">✦</span> {label}
    </div>
  );
}

export default function Hero({ onOpenResume, onExploreWork }) {
  const containerRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState('');

  // Typewriter role line
  useEffect(() => {
    const word = ROLES[roleIndex];
    let timeout;
    if (typed.length < word.length) {
      timeout = window.setTimeout(() => setTyped(word.slice(0, typed.length + 1)), 75);
    } else {
      timeout = window.setTimeout(() => {
        if (typed.length > 0) {
          setTyped(word.slice(0, typed.length - 1));
        } else {
          setRoleIndex((i) => (i + 1) % ROLES.length);
        }
      }, 1600);
    }
    return () => window.clearTimeout(timeout);
  }, [typed, roleIndex]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-el',
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      data-section-id="home"
      ref={containerRef}
      className="w-full min-h-[100dvh] flex flex-col justify-between pt-16 sm:pt-20 md:pt-14 pb-8 sm:pb-10 md:pb-10 px-5 sm:px-8 md:pl-28 md:pr-16 lg:pl-32 border-b border-[#36332F] bg-[#1C1B18] relative overflow-hidden isolate"
    >
      <ContourBackground index={0} className="absolute inset-0 -z-10" />
      {/* Top Tagline + draggable sticker di bawahnya */}
      <div className="hero-el pt-2 flex flex-col items-end gap-2 font-mono text-[11px] sm:text-xs text-[#A29D93] shrink-0">
        <span className="uppercase tracking-widest">
          UNIVERSITAS BANI SALEH
        </span>
        <DraggableSticker label="OPEN FOR INTERNSHIP — DRAG ME" initial={{ x: 0, y: 0 }} />
      </div>

      {/* Main Giant Editorial Headline & Right Description Layout (Matching Image 1 khanhnguyen.design) */}
      <div className="my-auto py-4 sm:py-6 md:py-3 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
        {/* Left Column: Giant 2-Line Serif Display Name */}
        <div className="lg:col-span-8 space-y-0">
          <h1 className="hero-el font-serif-display text-[clamp(52px,13vw,200px)] text-[#F4F1EA] tracking-tight uppercase leading-[0.82] select-none">
            ABDILA
          </h1>
          <h1 className="hero-el font-serif-display text-[clamp(52px,13vw,200px)] text-[#F4F1EA] tracking-tight uppercase leading-[0.82] select-none">
            ASY SYAFIQ
          </h1>

          {/* Typewriter role line */}
          <div className="hero-el mt-4 sm:mt-5 flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-[#A29D93]">
            <span className="text-[#A8C8FF]">✦</span>
            <span className="text-[#A8C8FF] min-w-[15ch]">{typed}</span>
            <span
              aria-hidden="true"
              className="inline-block h-[1.05em] w-[2px] bg-[#A8C8FF] animate-pulse"
            />
          </div>
        </div>

        {/* Right Column: Top-Right Subtext & Action Buttons */}
        <div className="lg:col-span-4 flex flex-col justify-end space-y-4 pb-1">
          {/* Top-Right Row: Left Meta/Icon Badge + Right-Aligned Portrait Photo */}
          <div className="hero-el flex items-end justify-between gap-4 w-full">
            {/* Left Accent: Editorial Typographic Notation (No Slop Badges) */}
            <div className="space-y-1.5 pb-1 font-mono select-none">
              <div className="flex items-center space-x-2 text-[10px] text-[#A29D93] uppercase tracking-[0.2em]">
                <span>BEKASI, ID</span>
              </div>
              <div className="text-xs text-[#F4F1EA] uppercase tracking-wider font-medium">
                S1 SISTEM INFORMASI
              </div>
              <div className="text-[10px] text-[#A29D93] uppercase tracking-widest">
                STUDY PERIOD 2023 — 2027
              </div>
            </div>

            {/* Right: Portrait Photo flush right, aligned with text below */}
            <div className="relative w-20 sm:w-24 md:w-28 aspect-[3/4] shrink-0 overflow-hidden border border-[#36332F] bg-[#23221E] shadow-xl group transition-all duration-300 hover:-translate-y-1 hover:border-[#A8C8FF]/60">
              <img
                src={asset('/images/education-photo.jpg')}
                alt="Abdila Asy Syafiq"
                width="896"
                height="1200"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover filter grayscale contrast-105 group-hover:grayscale-0 transition-all duration-500 ease-out"
              />
              <div className="absolute bottom-1 right-1.5 px-1 bg-[#1C1B18]/80 font-mono text-[9px] uppercase tracking-wider text-[#A29D93]">
                FOLIO
              </div>
            </div>
          </div>

          <p className="hero-el text-sm sm:text-base text-[#F4F1EA] font-light leading-relaxed">
            Information Systems undergraduate based in Bekasi — focused on thoughtful, considered web development, relational database schemas, and digital experiences.
          </p>

          <div className="hero-el flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onExploreWork}
              className="group h-11 w-full sm:w-auto justify-center px-6 border border-[#A8C8FF] bg-[#A8C8FF] text-[#0B0B09] font-mono text-xs uppercase tracking-widest font-bold hover:bg-white hover:border-white transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>EXPLORE WORK</span>
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="group h-11 w-full sm:w-auto justify-center px-6 bg-[#23221E] border border-[#36332F] text-[#ECE8E1] font-mono text-xs uppercase tracking-widest hover:border-[#A8C8FF] hover:text-[#A8C8FF] transition-all font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <FileText size={14} />
              <span>RESUME</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
