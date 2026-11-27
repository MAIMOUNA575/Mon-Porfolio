import { useEffect } from 'react';

// Ajoute la classe "in" aux éléments .reveal quand ils entrent à l'écran
export default function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal:not(.in)');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
