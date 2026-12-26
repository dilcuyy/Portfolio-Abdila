import React from 'react';
import { portfolioData } from '../data/portfolio';
import ContourBackground from './ContourBackground';

export default function Stack() {
  const stack = portfolioData.stack || [];

  return (
    <section
      id="stack"
      data-section-id="stack"
      className="w-full min-h-[100dvh] flex flex-col justify-between pt-16 pb-6 md:pt-12 md:pb-5 px-4 sm:px-6 md:pl-28 md:pr-14 lg:pl-32 border-b border-[#36332F] bg-[#1C1B18] relative overflow-hidden isolate"
    >
      <ContourBackground index={5} className="absolute inset-0 -z-10" />

      {/* Top Header Eyebrow */}
      <div className="flex justify-between items-center pb-1.5 border-b border-[#36332F] w-full shrink-0">
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#D5CEC4] uppercase">
          06 — STACK
        </span>
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#A29D93] uppercase hidden sm:inline">
          TECHNOLOGIES &amp; TOOLS
        </span>
      </div>

      {/* Main Section Header */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end border-b border-[#36332F] pb-2 w-full shrink-0 pt-3">
        <div className="sm:col-span-8">
          <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#ECE8E1] font-normal tracking-tight uppercase leading-none">
            WHAT I BRING TO THE TABLE
          </h2>
        </div>
        <div className="sm:col-span-4 text-[11px] font-mono text-[#A29D93] uppercase leading-relaxed tracking-wider">
          ✦ TECHNOLOGIES AND TOOLS I WORK WITH DAILY.
        </div>
      </div>

      {/* Stack Cards */}
      <div
        data-reveal
        className="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 content-center py-6"
      >
        {stack.map((cat) => (
          <div
            key={cat.id}
            className="group border border-[#36332F] bg-[#23221E] p-4 sm:p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#A8C8FF]/60"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#ECE8E1]">
                {cat.title}
              </h3>
              <span className="text-[#A8C8FF] text-sm leading-none transition-transform duration-300 group-hover:rotate-90">
                ✦
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="px-2 py-1 border border-[#36332F] bg-[#1C1B18] font-mono text-[10px] sm:text-[11px] text-[#D5CEC4] uppercase tracking-wider transition-colors duration-300 group-hover:border-[#A29D93]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
