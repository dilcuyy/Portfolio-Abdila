import React, { useState, useRef } from 'react';

export default function Education() {
  const [activeStep, setActiveStep] = useState(2); // default ke universitas
  const detailRef = useRef(null);

  const handleSelectStep = (idx) => {
    setActiveStep(idx);
    // Di mobile panel detail ada di bawah timeline — auto scroll biar perubahannya kelihatan
    if (typeof window !== 'undefined' && window.innerWidth < 768 && detailRef.current) {
      window.setTimeout(() => {
        const top = detailRef.current.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top, behavior: 'smooth' });
      }, 60);
    }
  };

  // Data jenjang pendidikan: SMP, SMA & Universitas
  const journeySteps = [
    {
      id: 'step-01',
      stepNum: 1,
      tabLabel: 'SMP',
      short: 'SMPN 12 KOTA BEKASI',
      shortRole: 'JUNIOR HIGH SCHOOL',
      badge: 'LOWER SECONDARY EDUCATION',
      title: 'SMP Negeri 12 Kota Bekasi',
      role: 'Junior High School',
      period: '2017 — 2020',
      location: 'Bekasi, Jawa Barat',
      status: 'GRADUATED',
      stats: [
        { label: 'LEVEL', value: 'Junior High School' },
        { label: 'PERIOD', value: '2017 — 2020' },
        { label: 'LOCATION', value: 'Bekasi, Jawa Barat' },
        { label: 'STATUS', value: 'Graduated' },
      ],
      highlights: [],
    },
    {
      id: 'step-02',
      stepNum: 2,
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
      id: 'step-03',
      stepNum: 3,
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

  return (
    <section
      id="academic"
      data-section-id="academic"
      className="w-full min-h-[100dvh] flex flex-col pt-16 pb-6 md:pt-12 md:pb-5 px-4 sm:px-6 md:pl-28 md:pr-14 lg:pl-32 border-b border-[#36332F] bg-[#1C1B18] relative overflow-hidden isolate"
    >
      {/* Top Header Eyebrow */}
      <div className="flex justify-between items-center pb-2 border-b border-[#36332F] w-full shrink-0">
        <span className="text-xs font-mono tracking-widest text-[#D5CEC4] uppercase">
          04 — EDUCATION
        </span>
        <span className="text-xs font-mono tracking-widest text-[#A29D93] uppercase hidden sm:inline select-none">
          {current.short}
        </span>
      </div>

      {/* Main Section Header */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end border-b border-[#36332F] pb-2 w-full shrink-0 pt-3">
        <div className="sm:col-span-7 flex items-baseline flex-wrap gap-x-3 gap-y-1">
          <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#ECE8E1] font-normal tracking-tight uppercase leading-none">
            EDUCATION
          </h2>
        </div>

        {/* Waypoint Selector Controls */}
        <div className="sm:col-span-5 flex items-center justify-end gap-2 font-mono select-none relative z-10">
          <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-end">
            {journeySteps.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStep(idx)}
                className={`flex-1 sm:flex-initial px-3 py-1.5 border transition-all cursor-pointer uppercase tracking-wider text-[11px] sm:text-xs text-center ${
                  activeStep === idx
                    ? 'chip-active font-bold'
                    : 'border-[#36332F] bg-[#23221E] text-[#A29D93] hover:text-[#ECE8E1] hover:border-[#8C8880]'
                }`}
              >
                {step.tabLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Stage: Vertical Journey Map + Right Dossier */}
      <div
        data-no-pan="true"
        className="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-start content-start py-5 sm:py-7"
      >
        {/* Left Column: vertical timeline */}
        <div data-reveal className="md:col-span-6 lg:col-span-7 flex flex-col gap-4 sm:gap-5">
          {/* Vertical Rail with Waypoints */}
          <div className="relative w-full py-1">
            <ol className="relative flex flex-col w-full">
              {journeySteps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isLast = idx === stepCount - 1;
                const segmentFilled = idx < activeStep;
                return (
                  <li key={step.id} className={`relative ${isLast ? '' : 'pb-6 sm:pb-8'}`}>
                    {/* Connector line to next waypoint */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-4 top-8 w-px transition-colors duration-300 ${
                          segmentFilled ? 'line-active' : 'bg-[#36332F]'
                        }`}
                        style={{ height: 'calc(100% - 2rem)' }}
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      aria-pressed={isActive}
                      className="group flex w-full cursor-pointer items-start gap-4 sm:gap-5 text-left focus:outline-none"
                    >
                      {/* Node */}
                      <span
                        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all duration-300 ${
                          isActive ? 'chip-active' : 'node-idle'
                        }`}
                      >
                        {step.stepNum}
                      </span>

                      {/* Text content */}
                      <span className="flex min-w-0 flex-col pt-0.5">
                        {/* Period */}
                        <span
                          className={`font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-colors duration-300 ${
                            isActive ? 'text-[#ECE8E1]' : 'text-[#A29D93] group-hover:text-[#D5CEC4]'
                          }`}
                        >
                          {step.period}
                        </span>

                        {/* Short Title */}
                        <span
                          className={`mt-1 font-serif-display text-xl sm:text-2xl md:text-3xl leading-tight transition-colors duration-300 ${
                            isActive ? 'text-[#ECE8E1]' : 'text-[#A29D93] group-hover:text-[#ECE8E1]'
                          }`}
                        >
                          {step.short}
                        </span>

                        {/* Role tag */}
                        <span className="mt-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#A29D93]">
                          {step.shortRole}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

        </div>

        {/* Right Column: waypoint detail */}
        <div ref={detailRef} data-reveal style={{ '--reveal-delay': '120ms' }} className="md:col-span-6 lg:col-span-5 flex flex-col gap-4 sm:gap-5 md:min-h-[420px]">
          {/* Judul + role */}
          <div>
            <h3 className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[#ECE8E1] font-normal leading-none">
              {current.title}
            </h3>
            <div className="mt-2.5 font-mono text-sm sm:text-base text-[#D5CEC4]">
              {current.role}
            </div>
            <div className="mt-2 font-mono text-[11px] sm:text-xs text-[#A29D93] uppercase tracking-wider">
              {current.location} • <span className="text-[#ECE8E1]">{current.status}</span>
            </div>
          </div>

          {/* Highlights / Activities (sesuai CV) */}
          {current.highlights.length > 0 && (
            <div className="pt-3 border-t border-[#36332F]/60">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#A29D93]">
                ACTIVITIES &amp; CERTIFICATIONS
              </span>
              <ul className="mt-2 space-y-1.5">
                {current.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 font-mono text-xs sm:text-[13px] text-[#D5CEC4] leading-relaxed"
                  >
                    <span className="text-[#A29D93] shrink-0">
                      {(i + 1).toString().padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Data ringkas: 2 kolom teks polos, tanpa box */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-3 pt-3 border-t border-[#36332F]/60">
            {current.stats.map((st, sIdx) => (
              <div key={sIdx} className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A29D93]">
                  {st.label}
                </span>
                <span
                  className={`font-mono text-xs sm:text-sm ${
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
    </section>
  );
}
