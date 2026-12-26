import React, { useRef, useImperativeHandle, forwardRef, useState, useEffect } from 'react';
import { Menu, Sun, Moon } from './Icons';

const SECTIONS = [
  { id: 'home', num: '01', label: 'HOME' },
  { id: 'about', num: '02', label: 'ABOUT' },
  { id: 'experience', num: '03', label: 'EXPERIENCE' },
  { id: 'academic', num: '04', label: 'EDUCATION' },
  { id: 'certificates', num: '05', label: 'CERTIFICATES' },
  { id: 'stack', num: '06', label: 'STACK' },
  { id: 'projects', num: '07', label: 'ALL WORK' },
  { id: 'contact', num: '08', label: 'CONTACT' },
];

const FrameOverlay = forwardRef(function FrameOverlay({ activeSection, onOpenMenu, onNextSection, onSelectSection }, ref) {
  const fillRef = useRef(null);
  const mobileProgressRef = useRef(null);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  useImperativeHandle(ref, () => ({
    updateProgress: (progressRatio) => {
      const percent = Math.min(Math.max(progressRatio * 100, 0), 100);
      if (fillRef.current) {
        fillRef.current.style.height = `${percent}%`;
      }
      if (mobileProgressRef.current) {
        mobileProgressRef.current.style.width = `${percent}%`;
      }
    },
  }));

  return (
    <>
      {/* Mobile Fixed Top Header with Slim Progress Indicator (md:hidden) */}
      <header className="fixed top-0 left-0 right-0 h-14 bg-[#1C1B18]/95 backdrop-blur-md border-b border-[#36332F] z-50 flex items-center justify-between px-4 sm:px-6 md:hidden select-none">
        {/* Left: Monogram / Name */}
        <div className="flex items-center space-x-2 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1EA] shrink-0" />
          <span className="font-serif-display text-base sm:text-lg tracking-wider text-[#F4F1EA] uppercase leading-none truncate">
            ABDILA ASY SYAFIQ
          </span>
        </div>

        {/* Right: Theme, CV, Menu */}
        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 border border-[#36332F] bg-[#23221E] text-[#F4F1EA] transition-colors cursor-pointer"
            aria-label="Toggle light / dark theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button
            onClick={onOpenMenu}
            className="flex items-center space-x-1.5 px-2.5 py-1.5 border border-[#36332F] bg-[#23221E] text-[#F4F1EA] active:bg-[#2D2B26] transition-colors cursor-pointer text-xs font-mono tracking-wider shrink-0"
            aria-label="Open Navigation Menu"
          >
            <Menu size={15} />
            <span>MENU</span>
          </button>
        </div>

        {/* Dynamic 2px Progress Bar at header bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#36332F]/50 overflow-hidden">
          <div
            ref={mobileProgressRef}
            className="progress-accent h-full bg-[#A8C8FF] transition-all duration-75"
            style={{ width: '0%' }}
          />
        </div>
      </header>

      {/* Dedicated Left Sidebar (Desktop only) */}
      <div className="fixed left-0 top-0 bottom-0 w-14 sm:w-16 md:w-20 bg-[#1C1B18] border-r border-[#36332F] z-40 hidden md:flex flex-col items-center justify-between py-0 select-none">
        {/* Full-Height Vertical Scrollbar Progress Indicator on Sidebar FAR LEFT Edge */}
        <div className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#36332F] pointer-events-none overflow-hidden z-50">
          <div
            ref={fillRef}
            className="w-full bg-[#F4F1EA] transition-all duration-75"
            style={{ height: '0%' }}
          />
        </div>

        {/* Top: Menu Trigger Square */}
        <button
          onClick={onOpenMenu}
          className="w-full h-14 sm:h-16 md:h-20 border-b border-[#36332F] flex items-center justify-center text-[#F4F1EA] hover:bg-[#23221E] transition-colors cursor-pointer"
          aria-label="Open Editorial Menu"
        >
          <Menu size={22} />
        </button>

        {/* Top Branding Tag */}
        <div className="pt-6">
          <span
            className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#A29D93] whitespace-nowrap block"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            FOLIO — EDITION
          </span>
        </div>

        {/* Center: Vertical Rotated Serif Name Branding */}
        <div className="my-auto py-8">
          <span
            className="font-serif-display text-base sm:text-lg tracking-wider text-[#F4F1EA] whitespace-nowrap font-normal block"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            ABDILA ASY SYAFIQ
          </span>
        </div>

        {/* Bottom: Theme toggle, CV, Year */}
        <div className="w-full flex flex-col items-center border-t border-[#36332F]">
          <button
            type="button"
            onClick={toggleTheme}
            className="w-full h-11 border-b border-[#36332F] flex items-center justify-center text-[#A29D93] hover:text-[#ECE8E1] hover:bg-[#23221E] transition-colors cursor-pointer"
            aria-label="Toggle light / dark theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <div className="w-full py-3 flex justify-center items-center">
            <span className="font-mono text-[10px] text-[#A29D93] tracking-widest whitespace-nowrap">
              © 2026
            </span>
          </div>
        </div>
      </div>

      {/* Right-side Section Indicator (Desktop) */}
      <nav
        aria-label="Section navigation"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3 select-none pointer-events-none"
      >
        {SECTIONS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection && onSelectSection(item.id)}
              aria-label={`Go to ${item.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group pointer-events-auto relative flex items-center justify-end p-1.5 -m-1.5 cursor-pointer"
            >
              <span className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-[#F4F1EA] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.num} {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'dot-active h-2 w-2 bg-[#A8C8FF]'
                    : 'h-1.5 w-1.5 bg-[#5A564F] group-hover:bg-[#A29D93]'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Floating Top & Bottom Overlays (Desktop only) */}
      <div className="fixed inset-0 pointer-events-none z-40 hidden md:flex flex-col justify-between px-4 sm:px-6 md:px-8 pt-4 sm:pt-6 md:pt-8 pb-12 md:pb-20 pl-4 sm:pl-6 md:pl-24 select-none">
        {/* Top Floating Bar */}
        <div className="w-full flex items-center justify-between pointer-events-none">
          <div />
        </div>

        {/* Bottom Floating Bar: Vertical SCROLL Text on Bottom Right */}
        <div className="w-full flex items-end justify-end pointer-events-none">
          <div
            className="font-serif-display italic text-xl sm:text-2xl text-[#F4F1EA] tracking-widest uppercase opacity-80 pb-2 select-none"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            SCROLL ↓
          </div>
        </div>
      </div>
    </>
  );
});

export default FrameOverlay;
