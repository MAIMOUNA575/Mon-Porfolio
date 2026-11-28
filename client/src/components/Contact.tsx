import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { ContactInfo } from '../types';

const field = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 dark:border-slate-700 dark:bg-slate-900';

type Status = 'idle' | 'sending' | 'ok' | 'error';

export default function Contact({ contact }: { contact: ContactInfo }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setForm({ name: '', email: '', message: '' });
      setStatus('ok');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="reveal text-3xl font-bold">Contact</h2>
      <p className="reveal mt-3 text-slate-600 dark:text-slate-300">
        Je suis disponible pour un stage en développement d’applications. N’hésitez pas à me contacter.
      </p>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <ul className="reveal space-y-3">
          <li><strong className="inline-block w-28">Email</strong><a className="text-accent hover:underline dark:text-accent-soft" href={`mailto:${contact.email}`}>{contact.email}</a></li>
          <li>
            <strong className="inline-block w-28">Téléphone</strong>
            {contact.phones.map((p, i) => (
              <span key={p}>{i > 0 && ' / '}<a className="text-accent hover:underline dark:text-accent-soft" href={`tel:+225${p}`}>{p}</a></span>
            ))}
          </li>
          <li><strong className="inline-block w-28">GitHub</strong><a className="text-accent hover:underline dark:text-accent-soft" href={contact.github} target="_blank" rel="noopener noreferrer">github.com/MAIMOUNA575</a></li>
        </ul>

        <form onSubmit={submit} className="reveal space-y-4">
          <label className="block font-medium">Nom
            <input name="name" value={form.name} onChange={change} required maxLength={100} className={field} />
          </label>
          <label className="block font-medium">Email
            <input name="email" type="email" value={form.email} onChange={change} required className={field} />
          </label>
          <label className="block font-medium">Message
            <textarea name="message" rows={4} value={form.message} onChange={change} required maxLength={2000} className={field} />
          </label>
          <button disabled={status === 'sending'} className="rounded-lg bg-accent px-6 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-60 dark:bg-accent-soft dark:text-slate-950">
            {status === 'sending' ? 'Envoi…' : 'Envoyer'}
          </button>
          {status === 'ok' && <p role="status" className="text-green-700 dark:text-green-400">Merci, ton message a bien été envoyé.</p>}
          {status === 'error' && <p role="alert" className="text-red-600 dark:text-red-400">L’envoi a échoué. Réessaie ou écris-moi par email.</p>}
        </form>
      </div>
    </section>
  );
}
