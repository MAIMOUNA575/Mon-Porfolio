import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useReveal from './hooks/useReveal';
import type { Profile, Project } from './types';

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/api/profile').then((r) => r.json() as Promise<Profile>),
      fetch('/api/projects').then((r) => r.json() as Promise<Project[]>),
    ])
      .then(([p, pr]) => { setProfile(p); setProjects(pr); })
      .catch(() => setError(true));
  }, []);

  useReveal([profile]);

  if (error) {
    return <p className="p-10 text-center">Impossible de charger le portfolio. Vérifie que le serveur Express est lancé.</p>;
  }
  if (!profile) return <p className="p-10 text-center text-slate-500">Chargement…</p>;

  return (
    <>
      <Header name={profile.name} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={profile.skills} />
        <Projects projects={projects} />
        <Contact contact={profile.contact} />
      </main>
      <Footer name={profile.name} github={profile.contact.github} />
    </>
  );
}
