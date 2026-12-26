import React, { useMemo } from 'react';

// Satu "medan kontur" global. Tiap section cuma menampilkan potongan (slice)
// sumbu-X-nya, jadi garisnya nyambung pas ketemu di batas section.
const W = 1200;
const H = 800;
const SAMPLES = 22;
const COUNT = 11;

// Catmull-Rom -> cubic bezier, biar garisnya halus (nggak patah-patah)
function smoothPath(points) {
  if (points.length < 2) return '';
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;

    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;

    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

// Garis ke-i dari medan kontur, dihitung pada koordinat global (x tak terbatas)
function contourY(i, x) {
  const amp1 = 34 + 30 * Math.sin(i * 1.7 + 1);
  const amp2 = 14 + 12 * Math.cos(i * 2.3 + 0.5);
  const freq1 = 0.0032 + 0.0009 * (i % 3);
  const freq2 = 0.0085 + 0.0012 * (i % 2);
  const phase1 = i * 0.85 + 1;
  const phase2 = i * 1.65 + 0.6;
  const tilt = -0.09 - 0.012 * (i % 4);

  return (
    -70 +
    (i / (COUNT - 1)) * (H + 140) +
    tilt * (x - W / 2) +
    amp1 * Math.sin(x * freq1 + phase1) +
    amp2 * Math.sin(x * freq2 + phase2)
  );
}

function buildContours(index) {
  const startX = index * W - 160;
  const endX = (index + 1) * W + 160;
  const paths = [];

  for (let i = 0; i < COUNT; i += 1) {
    const pts = [];
    for (let k = 0; k <= SAMPLES; k += 1) {
      const x = startX + (k / SAMPLES) * (endX - startX);
      pts.push([x, contourY(i, x)]);
    }
    paths.push(smoothPath(pts));
  }

  return paths;
}

/**
 * Background garis kontur melengkung (versi gelap / terang).
 * index = urutan section (0,1,2,...) supaya potongan garisnya nyambung antar section.
 */
export default function ContourBackground({
  variant = 'dark',
  index = 0,
  opacity = 0.085,
  className = '',
}) {
  const paths = useMemo(() => buildContours(index), [index]);
  const stroke = variant === 'cream' ? '#1C1B18' : '#ECE8E1';

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`contour-bg pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox={`${index * W} 0 ${W} ${H}`}
      preserveAspectRatio="none"
      fill="none"
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={stroke}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity={i % 3 === 0 ? opacity : opacity * 0.6}
        />
      ))}
    </svg>
  );
}
