const DEFAULT_FORM_ID = 'mbgyzkqk';

function extractFormId(raw?: string): string {
  const trimmed = raw?.trim() ?? '';
  if (!trimmed) return '';
  if (trimmed.startsWith('https://formspree.io/f/')) {
    const id = trimmed.replace('https://formspree.io/f/', '').split(/[/?#]/)[0];
    return id && id !== 'YOUR_FORM_ID' ? id : '';
  }
  return trimmed === 'YOUR_FORM_ID' ? '' : trimmed;
}

export const FORMSPREE_FORM_ID =
  extractFormId(import.meta.env.VITE_FORMSPREE_FORM_ID as string | undefined) ||
  extractFormId(import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined) ||
  DEFAULT_FORM_ID;

export const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_FORM_ID}`;
