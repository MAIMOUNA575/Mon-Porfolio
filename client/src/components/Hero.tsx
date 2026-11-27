import type { Profile } from '../types';

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">{profile.name}</h1>
      <p className="mt-4 text-xl font-semibold text-accent dark:text-accent-soft">{profile.role}</p>
      <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">{profile.intro}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projets" className="rounded-lg border-2 border-accent bg-accent px-6 py-3 font-semibold text-white hover:opacity-90 dark:border-accent-soft dark:bg-accent-soft dark:text-slate-950">
          Voir mes projets
        </a>
        <a href="/CV_Coulibaly_Maimouna.pdf" download className="rounded-lg border-2 border-accent px-6 py-3 font-semibold text-accent hover:bg-accent/10 dark:border-accent-soft dark:text-accent-soft">
          Télécharger mon CV
        </a>
      </div>
    </section>
  );
}
