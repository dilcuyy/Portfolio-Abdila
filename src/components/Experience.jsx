import React from 'react';
import { portfolioData } from '../data/portfolio';
import ContourBackground from './ContourBackground';

export default function Experience() {
  const items = portfolioData.experience || [];

  return (
    <section
      id="experience"
      data-section-id="experience"
      className="w-full min-h-[100dvh] flex flex-col justify-between pt-16 pb-6 md:pt-12 md:pb-5 px-4 sm:px-6 md:pl-28 md:pr-14 lg:pl-32 border-b border-[#36332F] bg-[#1C1B18] relative overflow-hidden isolate"
    >
      <ContourBackground index={2} className="absolute inset-0 -z-10" />

      {/* Top Header Eyebrow */}
      <div className="flex justify-between items-center pb-1.5 border-b border-[#36332F] w-full shrink-0">
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#D5CEC4] uppercase">
          03 — EXPERIENCE
        </span>
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#A29D93] uppercase hidden sm:inline">
          JOURNEY IN THE FIELD
        </span>
      </div>

      {/* Main Section Header */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end border-b border-[#36332F] pb-2 w-full shrink-0 pt-3">
        <div className="sm:col-span-8">
          <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#ECE8E1] font-normal tracking-tight uppercase leading-none">
            EXPERIENCE
          </h2>
        </div>
        <div className="sm:col-span-4 text-[11px] font-mono text-[#A29D93] uppercase leading-relaxed tracking-wider">
          ✦ WORK AND ORGANIZATION EXPERIENCE THAT SHAPED MY SKILLS.
        </div>
      </div>

      {/* Timeline */}
      <div data-reveal className="flex-1 w-full max-w-7xl mx-auto flex flex-col justify-center py-6 sm:py-8">
        <ol className="relative flex flex-col gap-5 sm:gap-6">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.id} className="relative flex gap-4 sm:gap-6">
                {/* Timeline node + dashed connector */}
                <div className="relative flex flex-col items-center shrink-0 w-10 sm:w-12">
                  <span className="relative z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#36332F] bg-[#23221E] font-mono text-[10px] sm:text-[11px] font-bold text-[#ECE8E1]">
                    {item.shortCompany}
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute top-10 sm:top-12 bottom-[-1.5rem] border-l border-dashed border-[#36332F]"
                    />
                  )}
                </div>

                {/* Card */}
                <div className="flex-1 min-w-0 border border-[#36332F] bg-[#23221E] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A8C8FF]/60">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-serif-display text-xl sm:text-2xl md:text-3xl text-[#ECE8E1] font-normal leading-tight">
                        {item.role}
                      </h3>
                      <p className="mt-1.5 font-mono text-xs sm:text-sm text-[#D5CEC4]">
                        {item.company}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 border border-[#36332F] bg-[#1C1B18] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#A8C8FF] shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-1.5 font-mono text-[10px] uppercase tracking-widest text-[#A29D93]">
                    {item.type}
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t border-[#36332F] pt-3">
                    {item.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-xs sm:text-[13px] font-mono text-[#D5CEC4] leading-relaxed"
                      >
                        <span className="text-[#A8C8FF] shrink-0">✦</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
