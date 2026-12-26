import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/motion';
import ContourBackground from './ContourBackground';

export default function About() {
  const sectionRef = useRef(null);
  const [quoteHovered, setQuoteHovered] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const quoteText = '"STILL LEARNING.\nSTAY HUMBLE.\nGROW BY\nDOING."';

  // Animasi typing kutipan "STILL LEARNING..." saat panel kanan di-hover
  useEffect(() => {
    if (!quoteHovered) {
      setTypedCount(0);
      return;
    }
    if (typedCount >= quoteText.length) return;
    const t = window.setTimeout(() => {
      setTypedCount((c) => c + 1);
    }, 45);
    return () => window.clearTimeout(t);
  }, [quoteHovered, typedCount, quoteText]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    let ctx;
    const run = () => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          '.about-el',
          { opacity: 0, x: 30 },
          { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
        );
      }, sectionRef);
    };

    if (typeof IntersectionObserver === 'undefined') {
      run();
      return () => ctx && ctx.revert();
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      data-section-id="about"
      ref={sectionRef}
      className="w-full min-h-[100dvh] grid grid-cols-1 lg:grid-cols-12 border-b border-[#36332F] bg-[#1C1B18] relative isolate overflow-hidden"
    >
      <ContourBackground index={1} className="absolute inset-0 -z-10" />

      {/* Left Half: Dark Charcoal Panel (#1C1B18) matching editorial theme */}
      <div className="relative isolate overflow-hidden lg:col-span-6 text-[#F4F1EA] pt-16 sm:pt-16 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 md:pl-28 md:pr-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#36332F]">
        {/* Top Eyebrow */}
        <div className="about-el flex items-center justify-between font-mono text-[11px] sm:text-xs text-[#D5CEC4] uppercase tracking-widest pb-3 border-b border-[#36332F] shrink-0">
          <span>02 — ABOUT & APPROACH</span>
          <span>S1 SISTEM INFORMASI</span>
        </div>

        {/* Main Large Statement */}
        <div className="py-6 sm:py-8 md:py-4 my-auto">
          <p className="about-el font-sans text-base sm:text-xl md:text-2xl lg:text-[26px] text-[#ECE8E1] font-normal leading-snug sm:leading-relaxed tracking-tight">
            I am an Information Systems undergraduate who is still learning and growing. My experience is built through practice, trial, and error — striving to understand the fundamentals and build better with every project.
          </p>
        </div>

        {/* Stat cards */}
        <div className="about-el grid grid-cols-3 gap-2.5 sm:gap-3 pt-3 sm:pt-4 shrink-0">
          {[
            { value: '3.62', label: 'GPA' },
            { value: 'S1', label: 'INFORMATION SYSTEMS' },
            { value: 'BKS', label: 'BEKASI, ID' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-[#36332F] bg-[#23221E] px-2 py-3 sm:py-4 text-center shadow-[3px_3px_0_rgba(168,200,255,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A8C8FF]/60"
            >
              <div className="font-serif-display text-2xl sm:text-3xl text-[#ECE8E1] leading-none">
                {stat.value}
              </div>
              <div className="mt-1.5 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#A29D93]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 2-Column Explanation Paragraphs */}
        <div className="about-el grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4 border-t border-[#36332F] font-sans text-xs text-[#A29D93] leading-relaxed shrink-0">
          <p>
            From hands-on IT operations and network troubleshooting as an IT Division Intern at FMM Head Office Bekasi to building academic web systems and database schemas, each experience taught me patience, humility, and the importance of listening first.
          </p>
          <p>
            I don't claim to know everything. What matters most to me is staying curious, owning mistakes, and maintaining the work ethic to keep improving across development, UI/UX, and data systems.
          </p>
        </div>
      </div>

      {/* Right Half: Dark Charcoal Panel (#1C1B18) with Giant Watermark Typography */}
      <div
        className="isolate lg:col-span-6 text-[#F4F1EA] py-10 sm:py-12 md:pt-14 md:pb-12 px-5 sm:px-8 md:px-14 flex flex-col justify-between relative overflow-hidden"
        onMouseEnter={() => setQuoteHovered(true)}
        onMouseLeave={() => setQuoteHovered(false)}
      >
        {/* Top Right Eyebrow */}
        <div className="about-el flex justify-between lg:justify-end items-center font-mono text-[11px] sm:text-xs text-[#A29D93] uppercase tracking-widest pb-3 border-b border-[#36332F] shrink-0">
          <span className="lg:hidden text-[#A29D93]">MOTTO</span>
          <span>PERSPECTIVE</span>
        </div>

        {/* Giant Watermark Serif Typography */}
        <div className="py-8 sm:py-10 md:py-4 my-auto">
          <h2
            aria-label={quoteText}
            className="font-serif-display text-[clamp(32px,5.5vw,72px)] uppercase leading-[0.88] tracking-tight whitespace-pre-line select-none"
          >
            {quoteText.split('').map((char, i) => (
              <span
                key={i}
                className={`transition-colors duration-200 ${
                  i < typedCount ? 'text-[#A29D93]' : 'text-[#38342E] md:text-[#2D2A26]'
                }`}
              >
                {char}
              </span>
            ))}
          </h2>
        </div>

        {/* Bottom Details */}
        <div className="about-el pt-4 border-t border-[#36332F] flex justify-between items-center font-mono text-[11px] sm:text-xs text-[#A29D93] uppercase tracking-widest shrink-0">
          <span>UNIVERSITAS BANI SALEH</span>
          <span>EST. 2026</span>
        </div>
      </div>
    </section>
  );
}
