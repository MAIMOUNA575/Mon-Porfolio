import type { Profile } from '../types';

export default function About({ profile }: { profile: Profile }) {
  return (
    <section id="apropos" className="bg-slate-50 py-16 dark:bg-slate-900">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="reveal text-3xl font-bold">À propos</h2>
        <p className="reveal mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">{profile.about[0]}</p>
        <p className="reveal mt-3 max-w-2xl">{profile.about[1]}</p>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profile.facts.map((f) => (
            <div key={f.label} className="reveal border-l-4 border-accent pl-4 dark:border-accent-soft">
              <dt className="font-bold">{f.label}</dt>
              <dd className="text-slate-600 dark:text-slate-300">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
