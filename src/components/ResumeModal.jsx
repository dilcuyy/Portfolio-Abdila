import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, FileText } from './Icons';
import { asset } from '../lib/asset';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0B0B09]/90 backdrop-blur-xl animate-fadeIn">
      {/* Backdrop Overlay Click */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Modal Lightbox Box (iOS 17 Sheet Presentation) */}
      <div className="relative z-10 w-full max-w-4xl h-[90vh] max-h-[90vh] ios-glass-card rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-white/[0.08] flex items-center justify-between bg-white/[0.03] backdrop-blur-xl shrink-0 gap-2">
          <div className="flex items-center space-x-2.5 sm:space-x-3 text-xs font-mono text-[#D8D0BF] min-w-0">
            <FileText size={18} className="shrink-0" />
            <span className="font-semibold uppercase tracking-wider whitespace-nowrap overflow-hidden text-ellipsis">
              <span className="hidden sm:inline">RESUME • ABDILA ASY SYAFIQ</span>
              <span className="sm:hidden">RESUME</span>
            </span>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            <a
              href={asset('/resume.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full border border-[#D8D0BF]/60 text-[#ECE8E1] text-xs font-mono font-bold uppercase tracking-wider hover:bg-white/[0.08] transition-all flex items-center space-x-1.5 whitespace-nowrap shrink-0 ios-press"
            >
              <span>Open PDF</span>
            </a>
            <a
              href={asset('/resume.pdf')}
              download="ABDILA ASY SYAFIQ-resume.pdf"
              className="px-3.5 py-1.5 rounded-full bg-[#D8D0BF] text-[#0B0B09] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#F2EEE5] transition-all flex items-center space-x-1.5 whitespace-nowrap shrink-0 ios-press shadow-sm"
            >
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-[#A7A39A] hover:text-[#F2EEE5] hover:bg-white/[0.08] transition-colors shrink-0 ios-press cursor-pointer"
              aria-label="Close Resume Preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Image Viewer Body (Fits 1 page perfectly without scroll clipping) */}
        <div className="flex-1 min-h-0 p-3 sm:p-5 bg-[#0B0B09] flex items-center justify-center overflow-hidden">
          <a
            href={asset('/images/resume.jpg')}
            target="_blank"
            rel="noopener noreferrer"
            title="Click to view full size in new tab"
            className="h-full flex items-center justify-center max-w-full"
          >
            <img
              src={asset('/images/resume.jpg')}
              alt="Abdila Asy Syafiq Resume"
              width="1270"
              height="1796"
              decoding="async"
              className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl border border-[#2B2A26] shadow-2xl hover:border-[#D8D0BF]/50 transition-all cursor-zoom-in"
            />
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
