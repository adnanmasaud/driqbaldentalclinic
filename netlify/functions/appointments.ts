import {createClient} from '@supabase/supabase-js';
import {
  classifySupabaseInsertError,
  normalizeSupabaseUrl,
  stripSurroundingQuotes,
  validateAppointmentInput,
} from '../../src/lib/appointmentValidation.ts';

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {'Content-Type': 'application/json'},
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return jsonResponse(
      {saved: false, code: 'METHOD_NOT_ALLOWED', error: 'Method not allowed.'},
      405,
    );
  }

  let body: unknown;
  try {
    const rawText = await req.text();
    if (rawText.length > 32 * 1024) {
      return jsonResponse(
        {saved: false, code: 'PAYLOAD_TOO_LARGE', error: 'Request too large.'},
        413,
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return jsonResponse(
      {saved: false, code: 'VALIDATION_ERROR', error: 'Invalid JSON body.'},
      400,
    );
  }

  const validation = validateAppointmentInput(body);
  if (!validation.data) {
    return jsonResponse(
      {
        saved: false,
        code: 'VALIDATION_ERROR',
        error: validation.error ?? 'Invalid appointment details.',
      },
      400,
    );
  }

  const url = normalizeSupabaseUrl(
    process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? '',
  );
  const key = stripSurroundingQuotes(
    process.env.SUPABASE_PUBLISHABLE_KEY ??
      process.env.SUPABASE_ANON_KEY ??
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
      process.env.VITE_SUPABASE_ANON_KEY ??
      '',
  );

  if (!url || !key) {
    return jsonResponse(
      {
        saved: false,
        code: 'NOT_CONFIGURED',
        error:
          'Online appointment storage is not connected yet. You can still send your request via WhatsApp below.',
      },
      503,
    );
  }

  try {
    const supabase = createClient(url, key, {
      auth: {persistSession: false, autoRefreshToken: false},
    });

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
      return jsonResponse(
        {saved: false, code: classified.code, error: classified.message},
        502,
      );
    }

    return jsonResponse({saved: true}, 201);
  } catch {
    console.error('Unexpected error while saving appointment on Netlify.');
    return jsonResponse(
      {
        saved: false,
        code: 'SERVER_ERROR',
        error:
          'Could not save your request right now. Please try again or send it via WhatsApp below.',
      },
      500,
    );
  }
}

export const config = {
  path: '/api/appointments',
};
