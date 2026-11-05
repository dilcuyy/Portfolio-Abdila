/**
 * ============================================================================
 *  FORCE MOTION — portfolio ini SELALU menjalankan animasi
 * ============================================================================
 *
 *  Kenapa animasi bisa mati di device user?
 *  OS punya setting aksesibilitas:
 *    - Windows : Settings > Accessibility > Visual effects > Animation effects
 *    - macOS   : System Settings > Accessibility > Display > Reduce motion
 *    - iOS     : Accessibility > Motion > Reduce Motion
 *    - Android : Accessibility > Remove animations
 *  Browser meneruskan setting itu ke halaman lewat media query
 *  `(prefers-reduced-motion: reduce)`, dan kode lama kita menghormatinya
 *  (animasi GSAP di-skip + blok CSS memaksa duration jadi 0.01ms).
 *
 *  Sekarang sengaja DIABAIKAN, lewat 3 lapis:
 *    1. `prefersReducedMotion()` selalu `false`  → semua guard GSAP lolos.
 *    2. `installForceMotion()` menambal `window.matchMedia` supaya query
 *       `prefers-reduced-motion` selalu `matches: false` → library pihak
 *       ketiga (GSAP matchMedia, dsb.) juga ikut terpaksa beranimasi.
 *    3. Blok `@media (prefers-reduced-motion: reduce)` di `index.css` dihapus.
 *
 *  Mau kembali "sopan" (hormati setting user)? Cukup set `FORCE_MOTION = false`
 *  dan pulihkan blok CSS di akhir `src/index.css` (ada catatannya di sana).
 * ============================================================================
 */

export const FORCE_MOTION = true;

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Pengganti `window.matchMedia('(prefers-reduced-motion: reduce)').matches`.
 * Selama FORCE_MOTION aktif, hasilnya SELALU false (motion diizinkan).
 */
export function prefersReducedMotion() {
  if (FORCE_MOTION) return false;
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/** MediaQueryList statis — cukup lengkap untuk GSAP & library lain. */
function createStaticMediaQueryList(query, matches) {
  return {
    media: query,
    matches,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false;
    },
  };
}

/**
 * Tambal `window.matchMedia` supaya preferensi "reduce motion" dari OS
 * tidak pernah terbaca oleh siapa pun. Idempoten, aman dipanggil berkali-kali.
 * Dipanggil paling awal di `src/main.jsx`.
 */
export function installForceMotion() {
  if (!FORCE_MOTION) return;
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return;
  }
  if (window.__forceMotionInstalled) return;

  const nativeMatchMedia = window.matchMedia.bind(window);

  window.matchMedia = (query) => {
    if (typeof query === 'string' && query.includes('prefers-reduced-motion')) {
      // '(prefers-reduced-motion: reduce)'        → false
      // '(prefers-reduced-motion: no-preference)' → true
      const asksNoPreference = query.includes('no-preference');
      return createStaticMediaQueryList(query, asksNoPreference);
    }
    return nativeMatchMedia(query);
  };

  window.__forceMotionInstalled = true;
}
