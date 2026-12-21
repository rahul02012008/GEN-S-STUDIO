const RAW_ENDPOINT =
  (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() ?? '';

export const FORMSPREE_ENDPOINT =
  RAW_ENDPOINT.startsWith('https://formspree.io/f/') &&
  !RAW_ENDPOINT.includes('YOUR_FORM_ID')
    ? RAW_ENDPOINT
    : '';

export function isFormspreeConfigured(): boolean {
  return FORMSPREE_ENDPOINT.length > 0;
}

export interface FormspreeSubmitResult {
  ok: boolean;
  error?: string;
}

interface FormspreePayload {
  subject: string;
  name: string;
  email: string;
  phone?: string;
  [key: string]: string | number | undefined;
}

export async function submitToFormspree(
  payload: FormspreePayload
): Promise<FormspreeSubmitResult> {
  if (!isFormspreeConfigured()) {
    return {
      ok: false,
      error:
        'Formspree endpoint is not configured yet. Set VITE_FORMSPREE_ENDPOINT in your .env or Vercel environment variables, or use Gmail / Messages below.',
    };
  }

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: payload.subject,
        _replyto: payload.email,
        ...payload,
      }),
    });

    if (response.ok) {
      return { ok: true };
    }

    let message = 'Could not send your inquiry. Please try again or use Gmail below.';
    try {
      const data = await response.json();
      if (data && Array.isArray(data.errors) && data.errors.length > 0) {
        const messages = data.errors
          .map((item: { message?: string }) => item?.message)
          .filter(Boolean);
        if (messages.length > 0) {
          message = messages.join(' ');
        }
      } else if (data && typeof data.error === 'string' && data.error.trim()) {
        message = data.error;
      }
    } catch {
      // keep default error message
    }

    return { ok: false, error: message };
  } catch {
    return {
      ok: false,
      error:
        'Network error while sending inquiry. Please check your connection or use Gmail / Messages below.',
    };
  }
}
