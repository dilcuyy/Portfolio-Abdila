import React, { useRef, useState, useEffect, useCallback } from 'react';

/**
 * Karakter flat 3D blocky (gaya Roblox) — bisa diputar ke kanan/kiri
 * dengan drag horizontal (bukan spin 360°). Rotasi di-clamp ±72° dan
 * di-lerp tiap frame biar gerakannya halus.
 */

const FACES = [
  { key: 'front', transform: (w, h, d) => `translateZ(${d / 2}px)`, w: (w, h, d) => w, h: (w, h, d) => h, shade: 1 },
  { key: 'back', transform: (w, h, d) => `rotateY(180deg) translateZ(${d / 2}px)`, w: (w, h, d) => w, h: (w, h, d) => h, shade: 0.82 },
  { key: 'right', transform: (w, h, d) => `rotateY(90deg) translateZ(${w / 2}px)`, w: (w, h, d) => d, h: (w, h, d) => h, shade: 0.9 },
  { key: 'left', transform: (w, h, d) => `rotateY(-90deg) translateZ(${w / 2}px)`, w: (w, h, d) => d, h: (w, h, d) => h, shade: 0.78 },
  { key: 'top', transform: (w, h, d) => `rotateX(90deg) translateZ(${h / 2}px)`, w: (w, h, d) => w, h: (w, h, d) => d, shade: 1.05 },
  { key: 'bottom', transform: (w, h, d) => `rotateX(-90deg) translateZ(${h / 2}px)`, w: (w, h, d) => w, h: (w, h, d) => d, shade: 0.7 },
];

function shadeHex(hex, factor) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * factor));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * factor));
  const b = Math.min(255, Math.round((n & 255) * factor));
  return `rgb(${r}, ${g}, ${b})`;
}

function Cube({ w, h, d, x, y, z, color, border = 'rgba(0,0,0,0.25)' }) {
  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        width: w,
        height: h,
        transformStyle: 'preserve-3d',
        transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px)`,
      }}
    >
      {FACES.map((f) => (
        <div
          key={f.key}
          className="absolute"
          style={{
            width: f.w(w, h, d),
            height: f.h(w, h, d),
            left: '50%',
            top: '50%',
            marginLeft: -f.w(w, h, d) / 2,
            marginTop: -f.h(w, h, d) / 2,
            background: shadeHex(color, f.shade),
            border: `1px solid ${border}`,
            transform: f.transform(w, h, d),
            backfaceVisibility: 'hidden',
          }}
        />
      ))}
    </div>
  );
}

export default function FlatCharacter({ className = '' }) {
  const [angle, setAngle] = useState(0);
  const angleRef = useRef(0);
  const targetRef = useRef(0);
  const dragRef = useRef(null);
  const rafRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const tick = useCallback(() => {
    if (!mountedRef.current) return;
    const diff = targetRef.current - angleRef.current;
    if (Math.abs(diff) < 0.05) {
      angleRef.current = targetRef.current;
      setAngle(targetRef.current);
      rafRef.current = null;
      return;
    }
    angleRef.current += diff * 0.14; // lerp halus
    setAngle(angleRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const schedule = () => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
  };

  const onPointerDown = (e) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    dragRef.current = { x: e.clientX, start: targetRef.current };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    const next = dragRef.current.start + (e.clientX - dragRef.current.x) * 0.55;
    targetRef.current = Math.max(-72, Math.min(72, next)); // kiri ↔ kanan, bukan spin
    schedule();
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const reset = () => {
    targetRef.current = 0;
    schedule();
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div
        role="img"
        aria-label="Flat 3D character — drag left or right to turn"
        title="Drag kiri / kanan untuk memutar karakter"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={reset}
        className="relative select-none touch-none cursor-ew-resize"
        style={{ width: 210, height: 280, perspective: 900 }}
      >
        <div
          className="absolute inset-0"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(-8deg) rotateY(${angle}deg)`,
            willChange: 'transform',
          }}
        >
          {/* Kepala */}
          <Cube w={86} h={84} d={86} x={0} y={-82} z={0} color="#E8B58C" />
          {/* Rambut (atas + belakang) */}
          <Cube w={90} h={20} d={90} x={0} y={-124} z={0} color="#1C1B18" />
          <Cube w={90} h={62} d={18} x={0} y={-96} z={-42} color="#1C1B18" />
          {/* Topi wisuda */}
          <Cube w={118} h={12} d={118} x={0} y={-140} z={0} color="#2B2A26" border="rgba(255,255,255,0.16)" />
          <Cube w={86} h={14} d={86} x={0} y={-130} z={0} color="#34322D" border="rgba(255,255,255,0.14)" />
          {/* Tassel */}
          <Cube w={6} h={44} d={6} x={44} y={-116} z={46} color="#A8C8FF" border="rgba(0,0,0,0.15)" />
          <Cube w={14} h={14} d={14} x={44} y={-92} z={46} color="#A8C8FF" border="rgba(0,0,0,0.15)" />

          {/* Torso (jubah) */}
          <Cube w={98} h={112} d={56} x={0} y={-8} z={0} color="#23221E" border="rgba(255,255,255,0.10)" />
          {/* Stole biru (V) di depan */}
          <div
            className="absolute left-1/2 top-1/2"
            style={{
              width: 70,
              height: 92,
              marginLeft: -35,
              marginTop: -46,
              transform: 'translate3d(0px, -6px, 29px)',
              background: 'transparent',
              pointerEvents: 'none',
            }}
          >
            <svg viewBox="0 0 70 92" width="100%" height="100%">
              <path d="M8 0 L35 58 L62 0 L50 0 L35 34 L20 0 Z" fill="#A8C8FF" />
              <rect x="30" y="52" width="10" height="26" fill="#A8C8FF" />
            </svg>
          </div>
          {/* Kerah putih */}
          <div
            className="absolute left-1/2 top-1/2"
            style={{
              width: 46,
              height: 16,
              marginLeft: -23,
              marginTop: -8,
              transform: 'translate3d(0px, -62px, 29px)',
              background: '#F7F3EB',
              border: '1px solid rgba(0,0,0,0.2)',
            }}
          />

          {/* Lengan kiri & kanan + tangan */}
          <Cube w={28} h={78} d={32} x={-64} y={-20} z={0} color="#23221E" border="rgba(255,255,255,0.10)" />
          <Cube w={28} h={78} d={32} x={64} y={-20} z={0} color="#23221E" border="rgba(255,255,255,0.10)" />
          <Cube w={26} h={26} d={30} x={-64} y={34} z={0} color="#E8B58C" />
          <Cube w={26} h={26} d={30} x={64} y={34} z={0} color="#E8B58C" />

          {/* Kaki + sepatu */}
          <Cube w={38} h={70} d={44} x={-25} y={80} z={0} color="#2D2B26" />
          <Cube w={38} h={70} d={44} x={25} y={80} z={0} color="#2D2B26" />
          <Cube w={42} h={16} d={54} x={-25} y={122} z={4} color="#1C1B18" />
          <Cube w={42} h={16} d={54} x={25} y={122} z={4} color="#1C1B18" />
        </div>
      </div>

      <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#A29D93]">
        drag ← → to turn
      </span>
    </div>
  );
}
