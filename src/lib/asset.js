// Helper agar semua path asset di public/ tetap benar saat di-deploy
// di subpath (mis. GitHub Pages /Portfolio-Abdila/) maupun di root (dev).
export function asset(path) {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${String(path).replace(/^\//, '')}`;
}
