import { useEffect, useState } from 'react';

const links = [
  ['#apropos', 'À propos'],
  ['#competences', 'Compétences'],
  ['#projets', 'Projets'],
  ['#contact', 'Contact'],
];

export default function Header({ name }: { name: string }) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignoré */ }
  };

  return (
    <header
      className={`sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="absolute left-0 top-0 h-[3px] bg-accent dark:bg-accent-soft" style={{ width: `${progress}%` }} />
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="text-lg font-extrabold">{name}</a>
        <nav className="flex flex-wrap items-center gap-6" aria-label="Navigation principale">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="font-medium text-slate-600 hover:text-accent dark:text-slate-300 dark:hover:text-accent-soft">
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Changer entre thème clair et sombre"
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 transition hover:rotate-180 hover:border-accent dark:border-slate-700"
          >
            ◐
          </button>
        </nav>
      </div>
    </header>
  );
}
