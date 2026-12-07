import {
  insertAppointmentRequestToSupabase,
  isSupabaseConfigured,
  type AppointmentRequestPayload,
  type PreferredTime,
} from './supabase';

export type { AppointmentRequestPayload, PreferredTime };

export type SubmissionChannel =
  | 'email'
  | 'supabase'
  | 'email+supabase'
  | 'static-fallback';

export interface SubmissionResult {
  mode: SubmissionChannel;
  referenceId: string;
  submittedAt: string;
  payload: AppointmentRequestPayload;
}

const web3formsAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

export const isEmailBookingConfigured = Boolean(
  web3formsAccessKey || formspreeEndpoint
);

export const isOnlineBookingConfigured = Boolean(
  isEmailBookingConfigured || isSupabaseConfigured
);

async function sendViaWeb3Forms(
  accessKey: string,
  referenceId: string,
  payload: AppointmentRequestPayload
): Promise<void> {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New Appointment Request (${referenceId}) — ${payload.full_name}`,
      from_name: 'Rophe Rehab Website',
      replyto: payload.email,
      botcheck: false,
      Reference: referenceId,
      'Patient Name': payload.full_name,
      Phone: payload.phone,
      Email: payload.email,
      'Service Needed': payload.service,
      'Preferred Time': payload.preferred_time,
      'WSIB / Direct Insurance Billing': payload.wsib_or_insurance ? 'Yes' : 'No',
      Notes: payload.notes || 'None provided',
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.message || 'Unable to send your appointment request by email right now.'
    );
  }
}

async function sendViaFormspree(
  endpoint: string,
  referenceId: string,
  payload: AppointmentRequestPayload
): Promise<void> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: `New Appointment Request (${referenceId}) — ${payload.full_name}`,
      _replyto: payload.email,
      reference: referenceId,
      full_name: payload.full_name,
      phone: payload.phone,
      email: payload.email,
      service: payload.service,
      preferred_time: payload.preferred_time,
      wsib_or_insurance: payload.wsib_or_insurance ? 'Yes' : 'No',
      notes: payload.notes || 'None provided',
    }),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string; errors?: Array<{ message?: string }> }
      | null;
    const message =
      data?.error ||
      data?.errors?.map((item) => item.message).filter(Boolean).join(', ');
    throw new Error(
      message || 'Unable to send your appointment request by email right now.'
    );
  }
}

/**
 * Submits an appointment request via configured email delivery (Web3Forms or Formspree)
 * and/or Supabase, falling back cleanly when no backend channel is configured.
 */
export async function submitAppointmentRequest(
  payload: AppointmentRequestPayload
): Promise<SubmissionResult> {
  const referenceId = `RR-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  if (!isOnlineBookingConfigured) {
    return {
      mode: 'static-fallback',
      referenceId,
      submittedAt,
      payload,
    };
  }

  let sentEmail = false;
  if (web3formsAccessKey) {
    await sendViaWeb3Forms(web3formsAccessKey, referenceId, payload);
    sentEmail = true;
  } else if (formspreeEndpoint) {
    await sendViaFormspree(formspreeEndpoint, referenceId, payload);
    sentEmail = true;
  }

  let savedSupabase = false;
  if (isSupabaseConfigured) {
    await insertAppointmentRequestToSupabase(payload);
    savedSupabase = true;
  }

  const mode: SubmissionChannel =
    sentEmail && savedSupabase
      ? 'email+supabase'
      : sentEmail
        ? 'email'
        : 'supabase';

  return {
    mode,
    referenceId,
    submittedAt,
    payload,
  };
}
