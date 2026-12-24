// Scroll reveal: elemen dengan atribut `data-reveal` muncul saat masuk viewport.
export function initScrollReveal(root = document) {
  const els = Array.from(root.querySelectorAll('[data-reveal]'));
  if (!els.length) return () => {};

  if (typeof IntersectionObserver === 'undefined') {
    els.forEach((el) => el.classList.add('is-visible'));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  els.forEach((el) => io.observe(el));

  return () => io.disconnect();
}
