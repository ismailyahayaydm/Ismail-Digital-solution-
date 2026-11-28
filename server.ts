import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  service: string;
  description: string;
  createdAt: string;
}

const DATA_DIR = path.resolve(__dirname, '.data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[<>]/g, '').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function saveInquiryLocally(entry: ContactSubmission): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing: ContactSubmission[] = [];
  if (fs.existsSync(INQUIRIES_FILE)) {
    try {
      const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.unshift(entry);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160);
    const service = sanitizeText(req.body?.service, 120);
    const description = sanitizeText(req.body?.description, 2500);

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (!service) {
      res.status(400).json({ ok: false, error: 'Please select the service you require.' });
      return;
    }
    if (description.length < 15) {
      res.status(400).json({
        ok: false,
        error: 'Please provide a brief project description (at least 15 characters).',
      });
      return;
    }

    const entry: ContactSubmission = {
      id: `inq_${Date.now()}`,
      name,
      email,
      service,
      description,
      createdAt: new Date().toISOString(),
    };

    try {
      saveInquiryLocally(entry);
    } catch (err) {
      console.error('Failed to store contact inquiry locally:', err);
    }

    res.status(200).json({
      ok: true,
      id: entry.id,
      message: 'Your inquiry has been received. Ismail will review your brief and respond shortly.',
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
