import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type PreferredTime = 'Morning' | 'Evening' | 'Either';

export interface AppointmentRequestPayload {
  full_name: string;
  phone: string;
  email: string;
  service: string;
  preferred_time: PreferredTime;
  wsib_or_insurance: boolean;
  notes?: string;
}

export interface SubmissionResult {
  mode: 'supabase' | 'static-fallback';
  referenceId: string;
  submittedAt: string;
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
      },
    });
  }
  return cachedClient;
}

/**
 * Submits an appointment request to Supabase when configured.
 * Falls back cleanly on static GitHub Pages deployments until Supabase env vars are added.
 */
export async function submitAppointmentRequest(
  payload: AppointmentRequestPayload
): Promise<SubmissionResult> {
  const client = getSupabaseClient();
  const submittedAt = new Date().toISOString();

  if (!client) {
    return {
      mode: 'static-fallback',
      referenceId: `RR-${Date.now().toString(36).toUpperCase()}`,
      submittedAt,
    };
  }

  const { error } = await client
    .from('appointment_requests')
    .insert([
      {
        full_name: payload.full_name,
        phone: payload.phone,
        email: payload.email,
        service: payload.service,
        preferred_time: payload.preferred_time,
        wsib_or_insurance: payload.wsib_or_insurance,
        notes: payload.notes || null,
      },
    ]);

  if (error) {
    throw new Error(error.message || 'Unable to save appointment request.');
  }

  return {
    mode: 'supabase',
    referenceId: `RR-${Date.now().toString(36).toUpperCase()}`,
    submittedAt,
  };
}
