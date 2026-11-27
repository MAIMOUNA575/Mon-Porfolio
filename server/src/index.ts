import express, { type NextFunction, type Request, type Response } from 'express';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');
const dist = path.join(__dirname, '..', '..', 'client', 'dist');

interface Message {
  name: string;
  email: string;
  message: string;
  date: string;
}

const app = express();
app.use(express.json({ limit: '10kb' }));

const readJson = async (file: string): Promise<unknown> =>
  JSON.parse(await readFile(path.join(dataDir, file), 'utf8'));

app.get('/api/profile', async (_req: Request, res: Response, next: NextFunction) => {
  try { res.json(await readJson('profile.json')); } catch (e) { next(e); }
});

app.get('/api/projects', async (_req: Request, res: Response, next: NextFunction) => {
  try { res.json(await readJson('projects.json')); } catch (e) { next(e); }
});

const isText = (v: unknown, max: number): v is string =>
  typeof v === 'string' && v.trim().length > 0 && v.length <= max;

// Formulaire de contact : validation puis enregistrement dans data/messages.json
app.post('/api/contact', async (req: Request, res: Response, next: NextFunction) => {
  const { name, email, message } = (req.body ?? {}) as Record<string, unknown>;
  if (
    !isText(name, 100) ||
    !isText(email, 254) ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    !isText(message, 2000)
  ) {
    return res.status(400).json({ error: 'Champs invalides.' });
  }
  try {
    const file = path.join(dataDir, 'messages.json');
    let list: Message[] = [];
    try { list = JSON.parse(await readFile(file, 'utf8')) as Message[]; } catch { /* premier message */ }
    list.push({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      date: new Date().toISOString(),
    });
    await writeFile(file, JSON.stringify(list, null, 2));
    res.status(201).json({ ok: true });
  } catch (e) { next(e); }
});

// En production, Express sert aussi le site React compilé
app.use(express.static(dist));
app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Introuvable.' });
  res.sendFile(path.join(dist, 'index.html'), (err) => err && next());
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Erreur serveur.' });
});

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`Serveur prêt sur http://localhost:${port}`));
