import {createClient} from '@supabase/supabase-js';
import {CLINIC_INFO} from '../data/clinicData';
import {
  classifySupabaseInsertError,
  normalizeSupabaseUrl,
  stripSurroundingQuotes,
  validateAppointmentInput,
} from './appointmentValidation';

export interface AppointmentRequestPayload {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  message: string;
}

export interface FormattedBookingResult {
  messageText: string;
  whatsappUrl: string;
}

export function buildGeneralWhatsAppUrl(customText?: string): string {
  const defaultText = `Hello ${CLINIC_INFO.name}, I would like to inquire about a dental consultation with ${CLINIC_INFO.doctorName}.`;
  return `https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(
    customText ?? defaultText,
  )}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.toLocaleDateString('en-PK', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function isSundayIsoDate(isoDate: string): boolean {
  if (!isoDate) return false;
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return false;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.getDay() === 0;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats an appointment request for WhatsApp handoff.
 * Replace or extend this function when connecting a real backend booking API.
 */
export function prepareWhatsAppAppointmentRequest(
  payload: AppointmentRequestPayload,
): FormattedBookingResult {
  const lines = [
    `Appointment Request – ${CLINIC_INFO.name}`,
    `Doctor: ${CLINIC_INFO.doctorName}`,
    '',
    `Patient Name: ${payload.fullName.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    payload.email.trim() ? `Email: ${payload.email.trim()}` : null,
    `Service: ${payload.service}`,
    `Preferred Date: ${formatReadableDate(payload.preferredDate)}`,
    `Preferred Time: ${payload.preferredTime}`,
    payload.message.trim() ? `Additional Message: ${payload.message.trim()}` : null,
    '',
    'Please confirm availability for this requested slot. Thank you.',
  ].filter((line): line is string => line !== null);

  const messageText = lines.join('\n');
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(
    messageText,
  )}`;

  return {messageText, whatsappUrl};
}

export interface SaveAppointmentResult {
  saved: boolean;
  error?: string;
}

function getBrowserSupabaseConfig(): {url: string; key: string} | null {
  const url = normalizeSupabaseUrl(
    import.meta.env.VITE_SUPABASE_URL ?? '',
  );
  const key = stripSurroundingQuotes(
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
      import.meta.env.VITE_SUPABASE_ANON_KEY ??
      '',
  );

  if (!url || !key) {
    return null;
  }

  return {url, key};
}

async function saveDirectlyToSupabase(
  payload: AppointmentRequestPayload,
): Promise<SaveAppointmentResult | null> {
  const config = getBrowserSupabaseConfig();
  if (!config) {
    return null;
  }

  const validation = validateAppointmentInput(payload);
  if (!validation.data) {
    return {
      saved: false,
      error: validation.error ?? 'Invalid appointment details.',
    };
  }

  try {
    const supabase = createClient(config.url, config.key, {
      auth: {persistSession: false, autoRefreshToken: false},
    });

    // Insert without .select() so insert-only RLS policies succeed cleanly
    const {error, status} = await supabase
      .from('appointments')
      .insert(validation.data);

    if (error) {
      return {
        saved: false,
        error: classifySupabaseInsertError(error, status).message,
      };
    }

    return {saved: true};
  } catch {
    return {
      saved: false,
      error:
        'Could not save your request to the clinic database right now. You can still send it via WhatsApp below.',
    };
  }
}

export async function submitAppointmentToDatabase(
  payload: AppointmentRequestPayload,
): Promise<SaveAppointmentResult> {
  let apiFallbackAllowed = false;
  let apiErrorMessage: string | undefined;

  try {
    const response = await fetch('/api/appointments', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');

    if (isJson) {
      const data = (await response.json().catch(() => null)) as
        | {saved?: boolean; code?: string; error?: string}
        | null;

      if (response.ok && data?.saved === true) {
        return {saved: true};
      }

      if (response.status === 503 && data?.code === 'NOT_CONFIGURED') {
        apiFallbackAllowed = true;
        apiErrorMessage = data.error;
      } else {
        return {
          saved: false,
          error:
            data?.error ??
            'Could not save your request right now. You can still send it via WhatsApp below.',
        };
      }
    } else if (
      response.status === 404 ||
      response.status === 405 ||
      contentType.includes('text/html')
    ) {
      // Static hosts (e.g. Netlify without functions) return HTML 404/200 SPA fallback
      apiFallbackAllowed = true;
    } else {
      apiErrorMessage =
        'Could not save your request right now. You can still send it via WhatsApp below.';
    }
  } catch {
    apiFallbackAllowed = true;
    apiErrorMessage =
      'Unable to reach the booking service right now. You can still send your request via WhatsApp below.';
  }

  if (apiFallbackAllowed) {
    const directResult = await saveDirectlyToSupabase(payload);
    if (directResult !== null) {
      return directResult;
    }
  }

  return {
    saved: false,
    error:
      apiErrorMessage ??
      'Online appointment storage is not connected on this host yet. Please send your request via WhatsApp below.',
  };
}
