import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink } from './Icons';
import { portfolioData } from '../data/portfolio';
import { asset } from '../lib/asset';
import FlatCharacter from './FlatCharacter';

export default function EditorialMenuModal({ isOpen, onClose, activeSection, onSelectSection }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock scroll halaman di belakang menu
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const menuItems = [
    { id: 'home', num: '01.', label: 'HOME' },
    { id: 'about', num: '02.', label: 'ABOUT' },
    { id: 'experience', num: '03.', label: 'EXPERIENCE' },
    { id: 'academic', num: '04.', label: 'EDUCATION' },
    { id: 'certificates', num: '05.', label: 'CERTIFICATES' },
    { id: 'stack', num: '06.', label: 'STACK' },
    { id: 'projects', num: '07.', label: 'ALL WORK' },
    { id: 'contact', num: '08.', label: 'CONTACT' },
  ];

  return createPortal(
    <div className="fixed inset-0 z-[100] bg-[#1C1B18] flex flex-col p-4 sm:p-6 md:p-8 h-[100dvh] overflow-hidden">
      {/* Top Bar inside Menu */}
      <div className="w-full flex items-center justify-between border-b border-[#36332F] pb-3 shrink-0">
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-[#F4F1EA]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#F4F1EA]">
            NAVIGATION MENU
          </span>
        </div>

        <button
          onClick={onClose}
          className="group flex items-center space-x-2 px-4 py-2 border border-[#36332F] text-[#F4F1EA] hover:bg-[#23221E] transition-all cursor-pointer"
          aria-label="Close Navigation Menu"
        >
          <span className="font-serif-display text-xl sm:text-2xl tracking-wider uppercase leading-none">
            CLOSE
          </span>
          <X size={16} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>

      {/* Main Area: nav kiri + karakter tengah + panel profil kanan */}
      <div className="flex-1 min-h-0 flex items-center gap-4 lg:gap-6 xl:gap-10">
        {/* Main Nav Items — fit dalam 1 layar (ukuran ikut tinggi viewport) */}
        <nav className="flex-1 min-h-0 py-2 flex flex-col justify-center gap-[clamp(2px,1vh,10px)] w-full overflow-hidden">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectSection(item.id);
                  onClose();
                }}
                className="group flex items-baseline gap-3 sm:gap-6 text-left cursor-pointer transition-all duration-300"
              >
                <span className={`font-mono text-[clamp(10px,1.7vh,18px)] transition-colors ${
                  isActive ? 'text-[#F4F1EA]' : 'text-[#A29D93]/60 group-hover:text-[#F4F1EA]'
                }`}>
                  {item.num}
                </span>
                <span className={`font-serif-display text-[clamp(20px,5.2vh,54px)] tracking-tight uppercase leading-none transition-all duration-300 ${
                  isActive
                    ? 'text-[#F4F1EA] translate-x-2 sm:translate-x-3'
                    : 'text-[#A29D93]/40 group-hover:text-[#F4F1EA] group-hover:translate-x-2 sm:group-hover:translate-x-3'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Karakter flat 3D di tengah ruang kosong — drag kiri/kanan buat muter */}
        <div className="hidden lg:flex items-center justify-center shrink-0 w-[220px] xl:w-[250px]">
          <FlatCharacter />
        </div>

        {/* Right Profile Panel (desktop) — ngisi ruang kanan biar gak kosong */}
        <aside className="hidden lg:flex flex-col justify-center w-[30%] max-w-sm shrink-0 border-l border-[#36332F] pl-8 xl:pl-10 py-2">
          <div className="relative w-full h-[clamp(140px,30vh,280px)] overflow-hidden border border-[#36332F] bg-[#23221E]">
            <img
              src={asset('/images/education-photo.jpg')}
              alt={portfolioData.personal.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover grayscale"
              style={{ objectPosition: '50% 30%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <span className="absolute bottom-2.5 left-3 font-mono text-[9px] uppercase tracking-widest text-white">
              {portfolioData.personal.location}
            </span>
          </div>

          <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-[#A29D93]">
            Currently
          </span>
          <p className="mt-1.5 font-serif-display text-lg xl:text-xl leading-tight text-[#ECE8E1]">
            Information Systems undergraduate &amp; web developer.
          </p>

          <div className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#A8C8FF]">
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Open for internship
          </div>

          <div className="mt-4 pt-3 border-t border-[#36332F] font-mono text-[10px] uppercase tracking-wider text-[#A29D93] space-y-1">
            <div>GPA 3.62 — S1 Sistem Informasi</div>
            <div>Universitas Bani Saleh</div>
          </div>
        </aside>
      </div>

      {/* Bottom Bar: Social Links */}
      <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-[#36332F] pt-3 sm:pt-4 gap-3 shrink-0">
        <div className="font-mono text-xs text-[#A29D93] uppercase tracking-wider">
          {portfolioData.personal.name} — {portfolioData.personal.role}
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-wider text-[#A29D93]">
          {portfolioData.contact.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F1EA] transition-colors inline-flex items-center space-x-1"
            >
              <span>{social.name}</span>
              <ExternalLink size={12} className="opacity-70" />
            </a>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

