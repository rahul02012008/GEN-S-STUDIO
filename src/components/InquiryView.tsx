import React from 'react';
import { Copy, Mail, MessageCircle } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  buildGmailUrl,
  buildSmsUrl,
  STUDIO_CONTACT,
  WORKLOAD_OPTIONS,
} from '../data/studioData';
import { INQUIRY_FAQS } from '../seo/seoConfig';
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
  const message = `Hello Gen S Studio,\n\nI'd like a custom PC quotation in INR:\n- Workload: ${
    draft.workload
  }\n- Target Budget: ${draft.budget}\n- Notes: ${
    draft.notes.trim() || 'Please recommend optimal parts.'
  }`;

  const gmailUrl = buildGmailUrl(`Custom PC Inquiry: ${draft.workload}`, message);
  const smsUrl = buildSmsUrl(message);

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
        {/* Left 7 Cols: Custom Quote Form */}
        <section className="lg:col-span-7 bg-cream rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-volt text-ink border border-ink text-[11px] font-bold tracking-wide">
              NO PAYMENT GATEWAY · HUMAN QUOTATION ONLY
            </span>
            <h1 className="font-display text-3xl lg:text-4xl font-extrabold text-ink mt-2.5">
              Request a Custom INR Quote
            </h1>
            <p className="text-sm text-muted mt-1.5 leading-relaxed">
              Fill in your target workload and budget in Indian Rupees. Clicking either button opens
              Gmail or Messages with your exact brief pre-filled.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="inq-use" className="text-xs font-bold text-ink">
                Primary Workload
              </label>
              <select
                id="inq-use"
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
              rows={4}
              value={draft.notes}
              onChange={(e) => onChangeDraft({ ...draft, notes: e.target.value })}
              placeholder="e.g., DaVinci Resolve + Blender, Bengaluru delivery, need GST invoice..."
              className="rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20 resize-y"
            />
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 px-6 rounded-full bg-plum text-white border-2 border-ink text-center text-sm font-bold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open Pre-Filled Gmail Quote</span>
            </a>
            <a
              href={smsUrl}
              className="flex-1 py-3.5 px-6 rounded-full bg-coral text-white border-2 border-ink text-center text-sm font-bold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 whitespace-nowrap"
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
                  Send your build or parts list via Gmail or Messages.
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
