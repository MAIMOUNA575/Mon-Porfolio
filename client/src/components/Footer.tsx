export default function Footer({ name, github }: { name: string; github: string }) {
  return (
    <footer className="border-t border-slate-200 py-6 text-slate-600 dark:border-slate-800 dark:text-slate-400">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-6">
        <span>© 2026 {name}, Abidjan</span>
        <a href={github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
      </div>
    </footer>
  );
}
