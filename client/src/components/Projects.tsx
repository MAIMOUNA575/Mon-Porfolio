import type { Project } from '../types';

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projets" className="bg-slate-50 py-16 dark:bg-slate-900">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="reveal text-3xl font-bold">Projets</h2>
        <p className="reveal mt-3 text-slate-600 dark:text-slate-300">
          Une sélection de ce que j’ai construit. Le code de chaque projet est public sur GitHub.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="reveal flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-accent dark:border-slate-800 dark:bg-slate-950 dark:hover:border-accent-soft">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-slate-200 px-3 py-0.5 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">{t}</li>
                ))}
              </ul>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-auto pt-5 font-semibold text-accent hover:underline dark:text-accent-soft">
                Voir le code
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
