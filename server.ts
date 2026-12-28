import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {createClient, type SupabaseClient} from '@supabase/supabase-js';
import {
  classifySupabaseInsertError,
  normalizeSupabaseUrl,
  stripSurroundingQuotes,
  validateAppointmentInput,
} from './src/lib/appointmentValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

function getSupabaseClient(): SupabaseClient | null {
  const rawUrl = process.env.SUPABASE_URL ?? '';
  const rawKey =
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    '';

  const url = normalizeSupabaseUrl(rawUrl);
  const key = stripSurroundingQuotes(rawKey);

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

    const validation = validateAppointmentInput(req.body);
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
        const classified = classifySupabaseInsertError(error, status);
        console.error('Supabase appointment insert failed:', {
          status,
          code: error.code || 'UNKNOWN',
          hint: classified.code,
        });

        return res.status(502).json({
          saved: false,
          code: classified.code,
          error: classified.message,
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
  console.error(
    'Failed to start server:',
    err instanceof Error ? err.message : err,
  );
  process.exit(1);
});
