import React, { useState } from 'react';

export default function Education() {
  const [activeStep, setActiveStep] = useState(1); // default ke universitas

  // Data disamakan dengan CV: hanya 2 jenjang pendidikan (SMA & Universitas)
  const journeySteps = [
    {
      id: 'step-01',
      stepNum: 1,
      tabLabel: 'SMA',
      short: 'SMAN 8 KOTA BEKASI',
      shortRole: 'HIGH SCHOOL',
      badge: 'SECONDARY EDUCATION',
      title: 'SMA Negeri 8 Kota Bekasi',
      role: 'Senior High School, Science',
      period: 'FEB 2020 — FEB 2022',
      location: 'Bekasi, Jawa Barat',
      status: 'GRADUATED',
      stats: [
        { label: 'MAJOR', value: 'Science' },
        { label: 'PERIOD', value: 'Feb 2020 — Feb 2022' },
        { label: 'LOCATION', value: 'Bekasi, Jawa Barat' },
        { label: 'STATUS', value: 'Graduated' },
      ],
      highlights: [],
    },
    {
      id: 'step-02',
      stepNum: 2,
      tabLabel: 'UNIV',
      short: 'UNIV. BANI SALEH',
      shortRole: 'UNDERGRADUATE',
      badge: 'HIGHER ACADEMIA',
      title: 'Universitas Bani Saleh',
      role: 'Bachelor of Information Systems',
      period: 'MAR 2023 — SEP 2027 (EXPECTED)',
      location: 'Bekasi, Jawa Barat',
      status: 'ACTIVE STUDENT',
      stats: [
        { label: 'DEGREE', value: 'Bachelor of Information Systems', highlight: true },
        { label: 'PERIOD', value: 'Mar 2023 — Sep 2027 (Expected)' },
        { label: 'LOCATION', value: 'Bekasi, Jawa Barat' },
        { label: 'STATUS', value: 'Active Student' },
      ],
      highlights: [
        'Cisco Networking Academy – IT Essentials (Course Completion Certificate)',
        'Public lecture: Modern Web and Mobile Information Systems for Industry Needs',
        'Public lecture: Digital Competency Challenge and Thriving in the Digital Era',
        'Career Preparation Seminar: CV and Interview Strategies',
        'Digital Literacy Seminar – SMK Bina Prestasi',
      ],
    },
  ];

  const current = journeySteps[activeStep];
  const stepCount = journeySteps.length;
  const edgeOffset = 100 / (stepCount * 2); // 25% untuk 2 waypoint
  const progress = stepCount > 1 ? (activeStep / (stepCount - 1)) * (100 - edgeOffset * 2) : 0;

  return (
    <section
      id="academic"
      data-section-id="academic"
      className="w-full min-h-[100dvh] flex flex-col justify-between pt-16 pb-6 md:pt-12 md:pb-5 px-4 sm:px-6 md:pl-28 md:pr-14 lg:pl-32 border-b border-[#36332F] bg-[#1C1B18] relative select-none overflow-hidden isolate"
    >
      {/* Top Header Eyebrow */}
      <div className="flex justify-between items-center pb-1.5 border-b border-[#36332F] w-full shrink-0">
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#D5CEC4] uppercase">
          03 — EDUCATION
        </span>
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#8C8880] uppercase hidden sm:inline">
          SMAN 8 KOTA BEKASI • UNIV. BANI SALEH
        </span>
      </div>

      {/* Main Section Header */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end border-b border-[#36332F] pb-1.5 w-full shrink-0">
        <div className="sm:col-span-7 flex items-baseline space-x-2.5">
          <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#ECE8E1] font-normal tracking-tight uppercase leading-none">
            EDUCATION
          </h2>
          <span className="font-serif-display text-base sm:text-lg md:text-xl text-[#8C8880]">
            ({stepCount} WAYPOINTS)
          </span>
        </div>

        {/* Waypoint Selector Controls */}
        <div className="sm:col-span-5 flex items-center justify-between sm:justify-end space-x-1.5 font-mono text-xs">
          <span className="text-[#8C8880] uppercase tracking-wider hidden md:inline text-[10px]">
            WAYPOINT:
          </span>
          <div className="flex items-center space-x-1 w-full sm:w-auto justify-between sm:justify-end">
            {journeySteps.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`flex-1 sm:flex-initial px-2 py-1 sm:py-0.5 border transition-all cursor-pointer uppercase tracking-wider text-[9px] sm:text-[10px] text-center ${
                  activeStep === idx
                    ? 'border-[#ECE8E1] bg-[#ECE8E1] text-[#1C1B18] font-bold'
                    : 'border-[#36332F] bg-[#23221E] text-[#8C8880] hover:text-[#ECE8E1] hover:border-[#8C8880]'
                }`}
              >
                0{step.stepNum} {step.tabLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Stage: Simple Straight Journey Map + Right Dossier Card */}
      <div
        data-no-pan="true"
        className="my-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch py-0.5"
      >
        {/* Left Column: flat one-line journey map, tanpa background dekoratif */}
        <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-between min-h-[220px] py-1">
          {/* Stage Metadata */}
          <div className="w-full flex items-center justify-between font-mono text-[9px] uppercase tracking-wider pb-1.5 border-b border-[#36332F]/60 shrink-0">
            <span className="text-[#8C8880]">WAYPOINT 0{current.stepNum} / 0{stepCount}</span>
            <span className="flex items-center space-x-1.5 text-[#ECE8E1] truncate max-w-[180px] sm:max-w-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ECE8E1]" />
              <span>{current.title}</span>
            </span>
          </div>

          {/* Straight Rail with Waypoints */}
          <div className="relative w-full flex-1 flex items-center py-6 sm:py-8">
            <div className="relative w-full">
              {/* Base rail: lurus dari pusat node pertama ke pusat node terakhir */}
              <div
                className="absolute top-3.5 h-px bg-[#36332F]"
                style={{ left: `${edgeOffset}%`, right: `${edgeOffset}%` }}
              />
              {/* Progress rail: terisi lurus sesuai waypoint aktif */}
              <div
                className="absolute top-3.5 h-px bg-[#ECE8E1] transition-all duration-500 ease-out"
                style={{ left: `${edgeOffset}%`, width: `${progress}%` }}
              />

              <ol
                className="relative grid w-full"
                style={{ gridTemplateColumns: `repeat(${stepCount}, minmax(0, 1fr))` }}
              >
                {journeySteps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <li key={step.id} className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        aria-pressed={isActive}
                        className="group flex w-full cursor-pointer flex-col items-center px-1 text-center focus:outline-none"
                      >
                        {/* Node */}
                        <span
                          className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[10px] font-bold transition-all duration-300 ${
                            isActive
                              ? 'border-[#ECE8E1] bg-[#ECE8E1] text-[#1C1B18]'
                              : 'border-[#8C8880] bg-[#1C1B18] text-[#8C8880] group-hover:border-[#ECE8E1] group-hover:text-[#ECE8E1]'
                          }`}
                        >
                          {step.stepNum}
                        </span>

                        {/* Period */}
                        <span
                          className={`mt-2.5 font-mono text-[9px] uppercase tracking-wider transition-colors duration-300 ${
                            isActive ? 'text-[#ECE8E1]' : 'text-[#8C8880] group-hover:text-[#D5CEC4]'
                          }`}
                        >
                          {step.period}
                        </span>

                        {/* Short Title */}
                        <span
                          className={`mt-1 font-serif-display text-[11px] sm:text-sm md:text-base leading-tight transition-colors duration-300 ${
                            isActive ? 'text-[#ECE8E1]' : 'text-[#A29D93] group-hover:text-[#ECE8E1]'
                          }`}
                        >
                          {step.short}
                        </span>

                        {/* Role tag */}
                        <span className="mt-1 hidden font-mono text-[8px] uppercase tracking-widest text-[#8C8880] sm:block">
                          {step.shortRole}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Interactive Navigation Hint */}
          <div className="w-full flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-wider border-t border-[#36332F]/60 pt-1.5 shrink-0">
            <span>CLICK A WAYPOINT TO INSPECT</span>
            <span className="text-[#ECE8E1] font-semibold">{current.status}</span>
          </div>
        </div>

        {/* Right Column: flat waypoint summary — tanpa background, teks minimal */}
        <div className="md:col-span-6 lg:col-span-5 flex flex-col justify-between gap-3 py-1">
          {/* Baris identitas waypoint */}
          <div className="w-full flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-wider pb-1.5 border-b border-[#36332F]/60 shrink-0">
            <span className="text-[#ECE8E1] truncate">
              WAYPOINT 0{current.stepNum} — {current.badge}
            </span>
            <span className="text-[#8C8880] shrink-0">{current.period}</span>
          </div>

          {/* Judul + role */}
          <div>
            <h3 className="font-serif-display text-xl sm:text-2xl md:text-3xl text-[#ECE8E1] font-normal leading-none">
              {current.title}
            </h3>
            <div className="mt-2 font-mono text-[10px] sm:text-xs text-[#D5CEC4]">
              {current.role}
            </div>
            <div className="mt-1.5 font-mono text-[9px] sm:text-[10px] text-[#8C8880] uppercase tracking-wider">
              {current.location} • <span className="text-[#ECE8E1]">{current.status}</span>
            </div>
          </div>

          {/* Highlights / Activities (sesuai CV) */}
          {current.highlights.length > 0 && (
            <div className="pt-2 border-t border-[#36332F]/60">
              <span className="font-mono text-[8px] uppercase tracking-widest text-[#8C8880]">
                ACTIVITIES &amp; CERTIFICATIONS
              </span>
              <ul className="mt-1.5 space-y-1">
                {current.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2 font-mono text-[9px] sm:text-[10px] text-[#D5CEC4] leading-snug"
                  >
                    <span className="text-[#8C8880] shrink-0">
                      {(i + 1).toString().padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Data ringkas: 2 kolom teks polos, tanpa box */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2 border-t border-[#36332F]/60">
            {current.stats.map((st, sIdx) => (
              <div key={sIdx} className="flex flex-col">
                <span className="font-mono text-[8px] uppercase tracking-widest text-[#8C8880]">
                  {st.label}
                </span>
                <span
                  className={`font-mono text-[10px] sm:text-[11px] ${
                    st.highlight ? 'text-[#ECE8E1] font-semibold' : 'text-[#D5CEC4]'
                  }`}
                >
                  {st.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="pt-1.5 border-t border-[#36332F] flex flex-wrap gap-2 justify-between items-center text-[9px] sm:text-[10px] font-mono text-[#8C8880] uppercase tracking-wider w-full shrink-0">
        <span>2-STAGE EDUCATION: SMAN 8 KOTA BEKASI (FEB 2020 – FEB 2022) → UNIV. BANI SALEH (MAR 2023 – SEP 2027)</span>
        <span>ABDILA ASY SYAFIQ</span>
      </div>
    </section>
  );
}
