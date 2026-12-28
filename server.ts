import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {createClient, type SupabaseClient} from '@supabase/supabase-js';
import {APPOINTMENT_TIME_SLOTS, DENTAL_SERVICES} from './src/data/clinicData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_TIME_SLOTS = new Set<string>(APPOINTMENT_TIME_SLOTS);
const ALLOWED_SERVICES = new Set<string>([
  ...DENTAL_SERVICES.map((service) => service.title),
  'General Consultation',
]);

// Simple in-memory rate limiter for public booking submissions
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const submissionBuckets = new Map<string, {count: number; resetAt: number}>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const bucket = submissionBuckets.get(clientKey);
  if (!bucket || now > bucket.resetAt) {
    submissionBuckets.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX_REQUESTS;
}

// Periodically prune expired buckets so memory stays bounded
setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of submissionBuckets.entries()) {
    if (now > bucket.resetAt) {
      submissionBuckets.delete(key);
    }
  }
}, RATE_LIMIT_WINDOW_MS).unref();

let cachedClient: SupabaseClient | null = null;
let cachedConfigKey = '';

function stripQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function normalizeSupabaseUrl(raw: string): string | null {
  const cleaned = stripQuotes(raw);
  if (!cleaned) return null;

  // Allow pasting bare project ID (e.g., nycnknpatyeamffwtsre)
  if (/^[a-z0-9]{16,32}$/i.test(cleaned)) {
    return `https://${cleaned}.supabase.co`;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(cleaned);
  } catch {
    return null;
  }

  if (parsedUrl.protocol !== 'https:') {
    return null;
  }

  // Convert dashboard URL (e.g., https://supabase.com/dashboard/project/<id>)
  const dashboardMatch = parsedUrl.pathname.match(
    /^\/dashboard\/project\/([a-z0-9]{16,32})/i,
  );
  if (
    (parsedUrl.hostname === 'supabase.com' ||
      parsedUrl.hostname === 'app.supabase.com') &&
    dashboardMatch
  ) {
    return `https://${dashboardMatch[1]}.supabase.co`;
  }

  // Strip accidental trailing /rest/v1 or trailing slashes
  return parsedUrl.origin.replace(/\/+$/, '');
}

function getSupabaseClient(): SupabaseClient | null {
  const rawUrl = process.env.SUPABASE_URL ?? '';
  const rawKey =
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    '';

  const url = normalizeSupabaseUrl(rawUrl);
  const key = stripQuotes(rawKey);

  if (!url || !key) {
    return null;
  }

  const configKey = `${url}:${key.length}:${key.slice(0, 6)}`;
  if (cachedClient && cachedConfigKey === configKey) {
    return cachedClient;
  }

  cachedClient = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  cachedConfigKey = configKey;
  return cachedClient;
}

function getTodayIsoInPakistan(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const year = parts.find((p) => p.type === 'year')?.value ?? '';
  const month = parts.find((p) => p.type === 'month')?.value ?? '';
  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  return `${year}-${month}-${day}`;
}

function isValidIsoDate(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function isSundayIsoDate(isoDate: string): boolean {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 0;
}

interface ValidatedAppointment {
  full_name: string;
  phone: string;
  email: string | null;
  preferred_date: string;
  preferred_time: string;
  service: string;
  message: string | null;
  status: 'pending';
}

function validateAppointmentBody(
  body: unknown,
): {data?: ValidatedAppointment; error?: string} {
  if (!body || typeof body !== 'object') {
    return {error: 'Invalid request body.'};
  }

  const record = body as Record<string, unknown>;
  const fullName =
    typeof record.fullName === 'string' ? record.fullName.trim() : '';
  const phone = typeof record.phone === 'string' ? record.phone.trim() : '';
  const email = typeof record.email === 'string' ? record.email.trim() : '';
  const preferredDate =
    typeof record.preferredDate === 'string' ? record.preferredDate.trim() : '';
  const preferredTime =
    typeof record.preferredTime === 'string' ? record.preferredTime.trim() : '';
  const service =
    typeof record.service === 'string' ? record.service.trim() : '';
  const message =
    typeof record.message === 'string' ? record.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 120) {
    return {error: 'Please enter a valid patient full name.'};
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phone.length > 25 || phoneDigits.length < 10 || phoneDigits.length > 15) {
    return {error: 'Please enter a valid phone number (10–15 digits).'};
  }

  if (email.length > 0) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length > 160 || !emailRegex.test(email)) {
      return {error: 'Please enter a valid email address.'};
    }
  }

  if (!isValidIsoDate(preferredDate)) {
    return {error: 'Please choose a valid preferred appointment date.'};
  }

  if (preferredDate < getTodayIsoInPakistan()) {
    return {error: 'Please select today or an upcoming date.'};
  }

  if (isSundayIsoDate(preferredDate)) {
    return {
      error:
        'The clinic is closed on Sundays. Please pick Monday through Saturday.',
    };
  }

  if (!ALLOWED_TIME_SLOTS.has(preferredTime)) {
    return {error: 'Please select a valid appointment time slot.'};
  }

  if (!ALLOWED_SERVICES.has(service)) {
    return {error: 'Please select a valid dental service.'};
  }

  if (message.length > 1000) {
    return {error: 'Additional message must be 1,000 characters or fewer.'};
  }

  return {
    data: {
      full_name: fullName,
      phone,
      email: email || null,
      preferred_date: preferredDate,
      preferred_time: preferredTime,
      service,
      message: message || null,
      status: 'pending',
    },
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.post('/api/appointments', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        saved: false,
        code: 'RATE_LIMITED',
        error:
          'Too many booking requests from this connection. Please try again later or message us on WhatsApp.',
      });
    }

    const validation = validateAppointmentBody(req.body);
    if (!validation.data) {
      return res.status(400).json({
        saved: false,
        code: 'VALIDATION_ERROR',
        error: validation.error ?? 'Invalid appointment details.',
      });
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return res.status(503).json({
        saved: false,
        code: 'NOT_CONFIGURED',
        error:
          'Online appointment storage is not connected yet. You can still send your request via WhatsApp below.',
      });
    }

    try {
      // Insert without .select() so insert-only RLS policies succeed cleanly
      const {error, status} = await supabase
        .from('appointments')
        .insert(validation.data);

      if (error) {
        const errorCode = error.code || 'UNKNOWN';
        const lowerMsg = (error.message || '').toLowerCase();
        const errorHint =
          errorCode === 'PGRST205' || errorCode === '42P01'
            ? 'TABLE_MISSING'
            : errorCode === '42501'
              ? 'RLS_DENIED'
              : errorCode === '23514' || errorCode === '22P02'
                ? 'SCHEMA_CONSTRAINT'
                : status === 401 ||
                    status === 403 ||
                    errorCode === 'PGRST301' ||
                    lowerMsg.includes('invalid api key') ||
                    lowerMsg.includes('jwt')
                  ? 'AUTH_INVALID'
                  : lowerMsg.includes('fetch failed') ||
                      lowerMsg.includes('enotfound')
                    ? 'NETWORK_ERROR'
                    : 'DATABASE_ERROR';

        console.error(
          'Supabase appointment insert failed:',
          {status, code: errorCode, hint: errorHint},
        );

        const friendlyMessage =
          errorHint === 'AUTH_INVALID'
            ? 'The clinic database rejected the API key. Please check SUPABASE_PUBLISHABLE_KEY in Settings → Secrets.'
            : errorHint === 'TABLE_MISSING'
              ? 'The appointments table was not found in Supabase yet.'
              : errorHint === 'RLS_DENIED'
                ? 'Supabase security rules blocked saving the appointment. Please run the policy SQL in supabase/schema.sql.'
                : errorHint === 'NETWORK_ERROR'
                  ? 'Could not reach the Supabase project URL. Please check SUPABASE_URL in Settings → Secrets.'
                  : 'Could not save your request to the clinic database right now. You can still send it via WhatsApp below.';

        return res.status(502).json({
          saved: false,
          code: errorHint,
          error: friendlyMessage,
        });
      }

      return res.status(201).json({saved: true});
    } catch {
      console.error('Unexpected error while saving appointment.');
      return res.status(500).json({
        saved: false,
        code: 'SERVER_ERROR',
        error:
          'Could not save your request right now. Please try again or send it via WhatsApp below.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`BrightSmile server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
