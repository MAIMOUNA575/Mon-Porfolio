import type { SkillGroup } from '../types';

export default function Skills({ skills }: { skills: SkillGroup[] }) {
  return (
    <section id="competences" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="reveal text-3xl font-bold">Compétences</h2>
      <div className="mt-6">
        {skills.map((s) => (
          <div key={s.group} className="reveal grid gap-1 border-b border-slate-200 py-4 transition-all last:border-0 hover:pl-2 dark:border-slate-800 sm:grid-cols-[190px_1fr] sm:gap-3">
            <h3 className="font-bold">{s.group}</h3>
            <p className="text-slate-600 dark:text-slate-300">{s.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
