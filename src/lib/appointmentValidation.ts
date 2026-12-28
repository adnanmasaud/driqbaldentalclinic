import {APPOINTMENT_TIME_SLOTS, DENTAL_SERVICES} from '../data/clinicData.ts';

const ALLOWED_TIME_SLOTS = new Set<string>(APPOINTMENT_TIME_SLOTS);
const ALLOWED_SERVICES = new Set<string>([
  ...DENTAL_SERVICES.map((service) => service.title),
  'General Consultation',
]);

export interface ValidatedAppointmentRow {
  full_name: string;
  phone: string;
  email: string | null;
  preferred_date: string;
  preferred_time: string;
  service: string;
  message: string | null;
  status: 'pending';
}

export function stripSurroundingQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function normalizeSupabaseUrl(raw: string): string | null {
  const cleaned = stripSurroundingQuotes(raw);
  if (!cleaned) return null;

  // Support pasting bare Supabase project ID (e.g., nycnknpatyeamffwtsre)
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

  return parsedUrl.origin.replace(/\/+$/, '');
}

export function getTodayIsoInPakistan(): string {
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

export function validateAppointmentInput(
  body: unknown,
): {data?: ValidatedAppointmentRow; error?: string} {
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

export function classifySupabaseInsertError(error: {
  code?: string;
  message?: string;
}, status?: number): {code: string; message: string} {
  const errorCode = error.code || 'UNKNOWN';
  const lowerMsg = (error.message || '').toLowerCase();

  if (errorCode === 'PGRST205' || errorCode === '42P01') {
    return {
      code: 'TABLE_MISSING',
      message: 'The appointments table was not found in Supabase yet.',
    };
  }
  if (errorCode === '42501') {
    return {
      code: 'RLS_DENIED',
      message:
        'Supabase security rules blocked saving the appointment. Please run the policy SQL in supabase/schema.sql.',
    };
  }
  if (errorCode === '23514' || errorCode === '22P02') {
    return {
      code: 'SCHEMA_CONSTRAINT',
      message:
        'One of the appointment fields did not match the database rules. Please double-check your entries.',
    };
  }
  if (
    status === 401 ||
    status === 403 ||
    errorCode === 'PGRST301' ||
    lowerMsg.includes('invalid api key') ||
    lowerMsg.includes('jwt')
  ) {
    return {
      code: 'AUTH_INVALID',
      message:
        'The clinic database rejected the API key. Please check your Supabase key configuration.',
    };
  }
  if (lowerMsg.includes('fetch failed') || lowerMsg.includes('enotfound')) {
    return {
      code: 'NETWORK_ERROR',
      message:
        'Could not reach the Supabase project URL. Please check your Supabase URL configuration.',
    };
  }
  return {
    code: 'DATABASE_ERROR',
    message:
      'Could not save your request to the clinic database right now. You can still send it via WhatsApp below.',
  };
}
