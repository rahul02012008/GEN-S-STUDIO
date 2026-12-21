import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  buildGmailUrl,
  buildSmsUrl,
  STUDIO_CONTACT,
  WORKLOAD_OPTIONS,
} from '../data/studioData';
import { INQUIRY_FAQS } from '../seo/seoConfig';
import { isFormspreeConfigured, submitToFormspree } from '../utils/formspree';
import { Breadcrumbs } from './Breadcrumbs';
import { FaqSection } from './FaqSection';

export interface InquiryDraft {
  workload: string;
  budget: string;
  notes: string;
}

interface InquiryViewProps {
  draft: InquiryDraft;
  onChangeDraft: (next: InquiryDraft) => void;
  onNavigatePath: (path: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export const InquiryView: React.FC<InquiryViewProps> = ({
  draft,
  onChangeDraft,
  onNavigatePath,
  onCopyText,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formspreeReady = isFormspreeConfigured();

  const message = `Hello Gen S Studio,\n\nI'd like a custom PC quotation in INR:\n- Name: ${
    name.trim() || 'Not provided'
  }\n- Email: ${email.trim() || 'Not provided'}${
    phone.trim() ? `\n- Phone: ${phone.trim()}` : ''
  }\n- Workload: ${draft.workload}\n- Target Budget: ${draft.budget}\n- Notes: ${
    draft.notes.trim() || 'Please recommend optimal parts.'
  }`;

  const gmailUrl = buildGmailUrl(`Custom PC Inquiry: ${draft.workload}`, message);
  const smsUrl = buildSmsUrl(message);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setStatus('error');
      setErrorMessage('Please enter both your name and email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage(null);

    const result = await submitToFormspree({
      subject: `Custom PC Inquiry: ${draft.workload} (${draft.budget})`,
      source: 'Direct Inquiry Hub',
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim() || undefined,
      workload: draft.workload,
      budget_inr: draft.budget,
      notes: draft.notes.trim() || 'Please recommend optimal parts.',
    });

    if (result.ok) {
      setStatus('success');
    } else {
      setStatus('error');
      setErrorMessage(result.error ?? 'Failed to submit inquiry.');
    }
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pb-10 pt-2 flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Inquiry', path: '/inquiry' },
        ]}
        onNavigatePath={onNavigatePath}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Custom Quote Formspree Form */}
        <section className="lg:col-span-7 bg-cream rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-volt text-ink border border-ink text-[11px] font-bold tracking-wide">
              NO PAYMENT GATEWAY · HUMAN QUOTATION ONLY
            </span>
            <h1 className="font-display text-3xl lg:text-4xl font-extrabold text-ink mt-2.5">
              Request a Custom INR Quote
            </h1>
            <p className="text-sm text-muted mt-1.5 leading-relaxed">
              Submit your workload and INR budget directly to our build desk, or use Gmail /
              Messages below for an instant pre-filled draft.
            </p>
          </div>

          {status === 'success' ? (
            <div
              role="status"
              aria-live="polite"
              className="bg-volt rounded-2xl p-6 border-2 border-ink flex flex-col gap-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-ink shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-ink">
                    Inquiry sent to Gen S Studio
                  </h2>
                  <p className="text-sm text-ink/90 mt-1 leading-relaxed">
                    Thank you, {name.trim()}. Our engineers received your{' '}
                    <strong>{draft.workload}</strong> brief ({draft.budget}) and will reply to{' '}
                    <strong>{email.trim()}</strong> within 4 business hours.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setErrorMessage(null);
                    setName('');
                    setEmail('');
                    setPhone('');
                    onChangeDraft({ ...draft, notes: '' });
                  }}
                  className="px-5 py-2.5 rounded-full bg-ink text-white text-xs font-bold hover:bg-plum transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
                <a
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/catalogue');
                  }}
                  className="px-5 py-2.5 rounded-full bg-cream text-ink border-2 border-ink text-xs font-bold hover:bg-signal transition-colors"
                >
                  Browse Catalogue
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              {/* Anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="inq-gotcha">Leave this field empty</label>
                <input
                  id="inq-gotcha"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inq-name" className="text-xs font-bold text-ink">
                    Your Name <span className="text-coral">*</span>
                  </label>
                  <input
                    id="inq-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Arjun Mehta"
                    className="rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inq-email" className="text-xs font-bold text-ink">
                    Email Address <span className="text-coral">*</span>
                  </label>
                  <input
                    id="inq-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    className="rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-phone" className="text-xs font-bold text-ink">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  id="inq-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inq-use" className="text-xs font-bold text-ink">
                    Primary Workload
                  </label>
                  <select
                    id="inq-use"
                    name="workload"
                    value={draft.workload}
                    onChange={(e) => onChangeDraft({ ...draft, workload: e.target.value })}
                    className="bento-select rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm font-medium text-ink focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
                  >
                    {WORKLOAD_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inq-budget" className="text-xs font-bold text-ink">
                    Target Budget (INR ₹)
                  </label>
                  <select
                    id="inq-budget"
                    name="budget_inr"
                    value={draft.budget}
                    onChange={(e) => onChangeDraft({ ...draft, budget: e.target.value })}
                    className="bento-select rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm font-medium text-ink focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-notes" className="text-xs font-bold text-ink">
                  Software Stack, Preferred GPU/CPU, or Delivery City
                </label>
                <textarea
                  id="inq-notes"
                  name="notes"
                  rows={4}
                  value={draft.notes}
                  onChange={(e) => onChangeDraft({ ...draft, notes: e.target.value })}
                  placeholder="e.g., DaVinci Resolve + Blender, Bengaluru delivery, need GST invoice..."
                  className="rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20 resize-y"
                />
              </div>

              {status === 'error' && errorMessage && (
                <div
                  role="alert"
                  className="rounded-2xl bg-coral/10 border border-coral px-4 py-3 text-xs font-semibold text-ink flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-coral shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{errorMessage}</span>
                </div>
              )}

              {!formspreeReady && status === 'idle' && (
                <p className="text-xs text-muted bg-sand border border-ink/20 rounded-2xl px-4 py-2.5 leading-relaxed">
                  To receive submissions directly in Formspree, add{' '}
                  <code className="font-mono font-bold text-ink">VITE_FORMSPREE_ENDPOINT</code> in
                  your environment variables. Gmail and Messages below work immediately.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3.5 px-6 rounded-full bg-ink text-volt border-2 border-ink text-center text-sm font-bold hover:bg-plum hover:text-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Inquiry Request</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Direct Channels Fallback Row */}
          <div className="pt-4 border-t border-tint flex flex-col gap-3">
            <div className="text-xs font-bold text-muted">
              Or send directly using your preferred app:
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-5 rounded-full bg-plum text-white border-2 border-ink text-center text-xs font-bold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Open Pre-Filled Gmail Quote</span>
              </a>
              <a
                href={smsUrl}
                className="flex-1 py-3 px-5 rounded-full bg-coral text-white border-2 border-ink text-center text-xs font-bold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Redirect to Messages (+91)</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => onCopyText(message, 'Custom inquiry brief copied')}
              className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand text-ink border border-ink/30 text-xs font-bold hover:bg-tint transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy Brief to Clipboard</span>
            </button>
          </div>
        </section>

        {/* Right 5 Cols: Direct Channels + Process */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-plum text-white rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-4">
            <span className="self-start px-2.5 py-0.5 rounded-full bg-volt text-ink text-[11px] font-bold tracking-wide">
              DIRECT CHANNELS
            </span>
            <h2 className="font-display text-2xl font-bold leading-snug">
              Talk directly to a Gen S build engineer
            </h2>

            <div className="flex flex-col gap-3 text-sm pt-2">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink text-white rounded-2xl p-4 flex items-center justify-between gap-4 border border-volt hover:bg-ink/90 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-volt font-bold tracking-wide">
                    GMAIL QUOTATION DESK
                  </div>
                  <div className="font-bold truncate">{STUDIO_CONTACT.email}</div>
                </div>
                <Mail className="w-5 h-5 text-volt shrink-0" aria-hidden="true" />
              </a>

              <a
                href={smsUrl}
                className="bg-signal text-ink rounded-2xl p-4 flex items-center justify-between gap-4 border border-ink hover:bg-volt transition-colors"
              >
                <div>
                  <div className="text-[11px] font-bold tracking-wide">
                    MESSAGES / WHATSAPP (INDIA)
                  </div>
                  <div className="font-bold tabular-nums">{STUDIO_CONTACT.phoneDisplay}</div>
                </div>
                <MessageCircle className="w-5 h-5 text-ink shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <section className="bg-cream rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-4">
            <h2 className="font-display text-xl font-bold text-ink">How our quotation works</h2>
            <ol className="flex flex-col gap-3.5 text-sm text-muted">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-volt text-ink border border-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  1
                </span>
                <span className="leading-relaxed">
                  Submit your build or parts list through the form, Gmail, or Messages.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-signal text-ink border border-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  2
                </span>
                <span className="leading-relaxed">
                  Receive a line-item INR (₹) PDF quote with GST details within 4 hours.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-coral text-white border border-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  3
                </span>
                <span className="leading-relaxed">
                  Approve via NEFT/UPI/RTGS invoice—24-hour thermal burn-in before pan-India
                  dispatch.
                </span>
              </li>
            </ol>
          </section>
        </aside>
      </div>

      {/* Quotation FAQ */}
      <FaqSection heading="Quotation & Delivery FAQ" items={INQUIRY_FAQS} />
    </main>
  );
};
