import React from 'react';

const ITEMS = [
  'Open for Internship',
  'Web Development',
  'UI/UX Design',
  'Data & Systems',
  'Mobile Apps',
];

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-b border-[#36332F] bg-[#1C1B18] py-3 select-none"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#D5CEC4]">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {ITEMS.map((text, i) => (
              <span key={i} className="flex items-center gap-8">
                <span className="text-[#A8C8FF]">✦</span>
                <span>{text}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
