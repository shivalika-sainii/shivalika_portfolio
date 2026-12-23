import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const MESSAGES_FILE = path.resolve(DATA_DIR, 'contact_messages.json');

interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  emailed: boolean;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, RateBucket>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

async function appendMessage(record: ContactMessageRecord): Promise<void> {
  // Enforce strict directory confinement before any filesystem write
  if (!MESSAGES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  await fs.mkdir(DATA_DIR, { recursive: true });

  let existing: ContactMessageRecord[] = [];
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as ContactMessageRecord[];
    }
  } catch (err) {
    const nodeErr = err as NodeJS.ErrnoException;
    if (nodeErr.code !== 'ENOENT') {
      throw err;
    }
  }

  existing.push(record);
  // Keep latest 500 messages to prevent unbounded disk growth
  const trimmed = existing.slice(-500);
  const tmpFile = path.resolve(DATA_DIR, `contact_messages.${crypto.randomUUID()}.tmp`);
  if (!tmpFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp storage path');
  }
  await fs.writeFile(tmpFile, JSON.stringify(trimmed, null, 2), 'utf8');
  await fs.rename(tmpFile, MESSAGES_FILE);
}

async function sendViaResend(record: ContactMessageRecord): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'shivalika235saini@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey) {
    return false;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: record.email,
      subject: `[Portfolio Inquiry] ${record.subject}`,
      text: [
        `Name: ${record.name}`,
        `Email: ${record.email}`,
        `Subject: ${record.subject}`,
        `Submitted: ${record.createdAt}`,
        '',
        record.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    const bodyText = await response.text().catch(() => '');
    console.error('Resend email delivery failed:', response.status, bodyText.slice(0, 300));
    return false;
  }

  return true;
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

app.post('/api/contact', async (req: Request, res: Response) => {
  try {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes or email Shivalika directly.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 254);
    const subject = cleanText(body.subject, 160);
    const message = cleanText(body.message, 4000);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) {
      fieldErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }
    if (subject.length < 3) {
      fieldErrors.subject = 'Please add a short subject line (at least 3 characters).';
    }
    if (message.length < 10) {
      fieldErrors.message = 'Please include a message of at least 10 characters.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const record: ContactMessageRecord = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
      emailed: false,
    };

    const hasResendKey = Boolean(process.env.RESEND_API_KEY?.trim());
    if (hasResendKey) {
      record.emailed = await sendViaResend(record);
    }

    await appendMessage(record);

    res.status(201).json({
      ok: true,
      id: record.id,
      deliveredVia: record.emailed ? 'email_and_inbox' : 'inbox_saved',
    });
  } catch (err) {
    console.error('Contact form handler failed:', err);
    res.status(500).json({
      ok: false,
      error: 'Unable to submit your message right now. Please email shivalika235saini@gmail.com directly.',
    });
  }
});

// Explicit 404 for unknown API endpoints
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ ok: false, error: 'Endpoint not found' });
});

async function startServer(): Promise<void> {
  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
