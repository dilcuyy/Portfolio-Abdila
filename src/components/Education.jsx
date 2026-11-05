import React, { useState } from 'react';

export default function Education() {
  const [activeStep, setActiveStep] = useState(1); // default to university (0-indexed 1)

  const journeySteps = [
    {
      id: 'step-01',
      stepNum: 1,
      short: 'SMAN 8 BEKASI',
      shortRole: 'HIGH SCHOOL',
      badge: 'SECONDARY EDUCATION',
      title: 'SMAN 8 Kota Bekasi',
      role: 'High School Diploma (MIPA)',
      period: '2019 — 2022',
      location: 'Bekasi, Jawa Barat',
      status: 'GRADUATED',
      desc: 'Foundational scientific background with deep curiosity in logic, mathematics, algorithmic reasoning, and computer systems.',
      stats: [
        { label: 'MAJOR', value: 'MIPA (Science)' },
        { label: 'GRADUATION', value: 'Class of 2022' },
        { label: 'LOCATION', value: 'Bekasi Selatan' },
        { label: 'STATUS', value: 'Alumni' },
      ],
      highlights: [
        'Logic, mathematics & science fundamentals',
        'Early computing exploration & basic coding',
        'Academic discipline & analytical reasoning',
      ],
    },
    {
      id: 'step-02',
      stepNum: 2,
      short: 'UNIV. BANI SALEH',
      shortRole: 'UNDERGRADUATE',
      badge: 'HIGHER ACADEMIA',
      title: 'Universitas Bani Saleh',
      role: 'Sarjana Sistem Informasi (S.Kom)',
      period: '2023 — 2027 (EST.)',
      location: 'Bekasi, Jawa Barat',
      status: 'ACTIVE • SEMESTER 6',
      desc: 'Advancing core computer science competence: enterprise database design, full-stack systems engineering, and information architecture.',
      stats: [
        { label: 'CUMULATIVE GPA', value: '3.62 / 4.00', highlight: true },
        { label: 'TOTAL SKS', value: '110 Credits' },
        { label: 'FACULTY', value: 'Sistem Informasi' },
        { label: 'DEGREE', value: 'S.Kom Candidate' },
      ],
      highlights: [
        'Relational Database Modeling (MySQL, Schema Design)',
        'Enterprise Web & Mobile Architecture (PHP, JS, React)',
        'System Analysis & UI/UX Prototyping',
      ],
    },
    {
      id: 'step-03',
      stepNum: 3,
      short: 'FMM HEAD OFFICE',
      shortRole: 'INTERNSHIP',
      badge: 'INTERNSHIP PRACTICE',
      title: 'FMM Head Office Bekasi',
      role: 'IT Division Intern',
      period: '2024 — PRESENT',
      location: 'Bekasi, Jawa Barat',
      status: 'INTERN (MAGANG)',
      desc: 'Hands-on enterprise IT division internship: infrastructure maintenance, database support, internal digital systems, and network troubleshooting.',
      stats: [
        { label: 'DIVISION', value: 'Information Tech', highlight: true },
        { label: 'OFFICE', value: 'Head Office Bekasi' },
        { label: 'EMPLOYMENT', value: 'Intern (Magang)' },
        { label: 'SCOPE', value: 'Infra & Support' },
      ],
      highlights: [
        'Internal IT Infrastructure & Hardware Support',
        'Network Operations & Real-world Troubleshooting',
        'Corporate Database & Application Workflow Assistance',
      ],
    },
  ];

  const current = journeySteps[activeStep];
  // Rail span: dari pusat node pertama (16.67%) ke pusat node terakhir (83.33%)
  const progress = (activeStep / (journeySteps.length - 1)) * 66.6667;

  return (
    <section
      id="academic"
      data-section-id="academic"
      className="w-full md:w-screen md:min-w-[100vw] min-h-[100dvh] md:h-[100dvh] shrink-0 md:snap-start md:snap-always flex flex-col justify-between pt-16 pb-6 md:pt-12 md:pb-5 px-4 sm:px-6 md:pl-28 md:pr-14 lg:pl-32 border-b md:border-b-0 md:border-r border-[#36332F] bg-[#1C1B18] relative select-none overflow-hidden isolate"
    >
      {/* Top Header Eyebrow */}
      <div className="flex justify-between items-center pb-1.5 border-b border-[#36332F] w-full shrink-0">
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#D5CEC4] uppercase">
          03 — EDUCATION & CAREER ROADMAP
        </span>
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#8C8880] uppercase hidden sm:inline">
          SMAN 8 BEKASI • UNIV BANI SALEH • FMM HEAD OFFICE
        </span>
      </div>

      {/* Main Section Header */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end border-b border-[#36332F] pb-1.5 w-full shrink-0">
        <div className="sm:col-span-7 flex items-baseline space-x-2.5">
          <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#ECE8E1] font-normal tracking-tight uppercase leading-none">
            EDUCATION
          </h2>
          <span className="font-serif-display text-base sm:text-lg md:text-xl text-[#8C8880]">
            (3 WAYPOINTS)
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
                0{step.stepNum} {step.stepNum === 1 ? 'SMA' : step.stepNum === 2 ? 'UNIV' : 'INTERN'}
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
            <span className="text-[#8C8880]">WAYPOINT 0{current.stepNum} / 03</span>
            <span className="flex items-center space-x-1.5 text-[#ECE8E1] truncate max-w-[180px] sm:max-w-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ECE8E1]" />
              <span>{current.title}</span>
            </span>
          </div>

          {/* Straight Rail with 3 Waypoints */}
          <div className="relative w-full flex-1 flex items-center py-6 sm:py-8">
            <div className="relative w-full">
              {/* Base rail: lurus dari pusat node 1 ke pusat node 3 */}
              <div
                className="absolute top-3.5 h-px bg-[#36332F]"
                style={{ left: '16.6667%', right: '16.6667%' }}
              />
              {/* Progress rail: terisi lurus sesuai waypoint aktif */}
              <div
                className="absolute top-3.5 h-px bg-[#ECE8E1] transition-all duration-500 ease-out"
                style={{ left: '16.6667%', width: `${progress}%` }}
              />

              <ol className="relative grid grid-cols-3 w-full">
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
        <span>3-STAGE ROADMAP: SMAN 8 BEKASI (2019-2022) → UNIV. BANI SALEH (2023-2027) → FMM HEAD OFFICE INTERN (2024-PRES.)</span>
        <span>ABDILA ASY SYAFIQ</span>
      </div>
    </section>
  );
}
