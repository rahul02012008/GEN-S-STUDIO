import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Loader2, Send } from 'lucide-react';
import {
  buildGmailUrl,
  buildSmsUrl,
  formatINR,
  PC_BUILDS,
  STUDIO_CONTACT,
} from '../data/studioData';
import { getBuildFaqs } from '../seo/seoConfig';
import { submitToFormspree } from '../utils/formspree';
import { StudioImage } from './StudioImage';
import { Breadcrumbs } from './Breadcrumbs';
import { FaqSection } from './FaqSection';

interface BuildDetailViewProps {
  selectedBuildId: string;
  onSelectBuild: (buildId: string) => void;
  onNavigatePath: (path: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export const BuildDetailView: React.FC<BuildDetailViewProps> = ({
  selectedBuildId,
  onSelectBuild,
  onNavigatePath,
  onCopyText,
}) => {
  const build = PC_BUILDS.find((b) => b.id === selectedBuildId) ?? PC_BUILDS[0];

  const [ramIndex, setRamIndex] = useState(0);
  const [ssdIndex, setSsdIndex] = useState(0);
  const [qty, setQty] = useState(build.qtyOptions[0].value);
  const [showForm, setShowForm] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setRamIndex(0);
    setSsdIndex(0);
    setQty(build.qtyOptions[0].value);
    setSubmitState('idle');
    setSubmitError(null);
  }, [build]);

  const ramOption = build.memoryOptions[ramIndex] ?? build.memoryOptions[0];
  const ssdOption = build.storageOptions[ssdIndex] ?? build.storageOptions[0];
  const unitPrice = build.basePriceInr + ramOption.priceDelta + ssdOption.priceDelta;
  const total = unitPrice * qty;

  const quoteMessage = `Hello Gen S Studio,\n\nQuote Request for ${build.name}:\n- Memory: ${
    ramOption.shortLabel
  }\n- Storage: ${ssdOption.shortLabel}\n- Quantity: ${qty}\n- Estimated Total: ${formatINR(
    total
  )}`;

  const gmailUrl = buildGmailUrl(`Quote: ${build.shortName} (INR)`, quoteMessage);
  const smsUrl = buildSmsUrl(quoteMessage);

  const handleBuildQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;
    if (!customerName.trim() || !customerEmail.trim()) {
      setSubmitState('error');
      setSubmitError('Please enter your name and email address.');
      return;
    }

    setSubmitState('submitting');
    setSubmitError(null);

    const res = await submitToFormspree({
      subject: `Build Quote: ${build.name} (${formatINR(total)})`,
      source: 'Build Configurator',
      name: customerName.trim(),
      email: customerEmail.trim(),
      phone: customerPhone.trim() || undefined,
      build: build.name,
      memory: ramOption.shortLabel,
      storage: ssdOption.shortLabel,
      quantity: qty,
      estimated_total_inr: formatINR(total),
    });

    if (res.ok) {
      setSubmitState('success');
    } else {
      setSubmitState('error');
      setSubmitError(res.error ?? 'Could not submit quote request.');
    }
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pb-10 pt-2 flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Catalogue', path: '/catalogue' },
          { label: build.name, path: `/builds/${build.id}` },
        ]}
        onNavigatePath={onNavigatePath}
      />

      {/* Build Switcher Row using crawlable links */}
      <nav
        aria-label="Choose custom workstation build"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {PC_BUILDS.map((item) => {
          const isSelected = item.id === build.id;
          return (
            <a
              key={item.id}
              href={`/builds/${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectBuild(item.id);
              }}
              aria-current={isSelected ? 'page' : undefined}
              className={`px-4 py-2 rounded-full text-xs font-bold border-2 border-ink transition-colors whitespace-nowrap shrink-0 ${
                isSelected ? 'bg-ink text-volt' : 'bg-cream text-ink hover:bg-volt'
              }`}
            >
              {item.name}
            </a>
          );
        })}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Flagship Visual + BOM Bento */}
        <article className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-cream rounded-3xl p-5 border-2 border-ink flex flex-col gap-5">
            <StudioImage
              src={build.image}
              alt={`${build.name} custom workstation build — ${build.summarySpecs}`}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 700px"
              className="w-full h-64 sm:h-72 object-cover rounded-2xl border border-ink"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-volt rounded-2xl p-4 border border-ink">
                <div className="text-[11px] font-bold tracking-wide text-ink">
                  ACOUSTIC FLOOR
                </div>
                <div className="font-display text-xl font-bold text-ink mt-1 tabular-nums">
                  {build.acousticFloor}
                </div>
              </div>
              <div className="bg-signal rounded-2xl p-4 border border-ink">
                <div className="text-[11px] font-bold tracking-wide text-ink">
                  MAX GPU TEMP
                </div>
                <div className="font-display text-xl font-bold text-ink mt-1 tabular-nums">
                  {build.maxGpuTemp}
                </div>
              </div>
              <div className="bg-ink text-white rounded-2xl p-4 border border-ink">
                <div className="text-[11px] font-bold tracking-wide text-volt">
                  POWER SUPPLY
                </div>
                <div className="font-display text-xl font-bold text-white mt-1 tabular-nums">
                  {build.powerSupply}
                </div>
              </div>
            </div>
          </div>

          {/* Bill of Materials Bento */}
          <section
            aria-labelledby="bom-heading"
            className="bg-cream rounded-3xl p-6 border-2 border-ink flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="bom-heading" className="font-display text-2xl font-bold text-ink">
                Bill of Materials (INR)
              </h2>
              <span className="px-3 py-1 rounded-full bg-coral text-white text-[11px] font-bold tracking-wide">
                24-HR BURN-IN INCLUDED
              </span>
            </div>

            <div className="divide-y divide-tint text-sm">
              {build.bom.map((item) => (
                <div
                  key={`${item.category}-${item.name}`}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="text-ink">
                    <span className="font-bold text-coral mr-2">{item.category}</span>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-bold text-plum tabular-nums shrink-0">
                    {formatINR(item.priceInr)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* Right 5 Cols: Bento Quote Configurator */}
        <aside className="lg:col-span-5 bg-cream rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-6 lg:sticky lg:top-6">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-volt text-ink text-[11px] font-bold border border-ink tracking-wide">
              DIRECT ENGINEER QUOTATION
            </span>
            <h1 className="font-display text-3xl font-extrabold text-ink mt-2">
              {build.name} Quote
            </h1>
            <p className="text-sm text-muted mt-1.5 leading-relaxed">
              Customize your memory, storage, and quantity—then send directly to Gmail or Messages.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="b-ram" className="text-xs font-bold text-ink">
                Memory Capacity
              </label>
              <select
                id="b-ram"
                value={ramIndex}
                onChange={(e) => setRamIndex(Number(e.target.value))}
                className="bento-select rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm font-medium text-ink focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
              >
                {build.memoryOptions.map((opt, idx) => (
                  <option key={opt.label} value={idx}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="b-ssd" className="text-xs font-bold text-ink">
                Scratch NVMe Storage
              </label>
              <select
                id="b-ssd"
                value={ssdIndex}
                onChange={(e) => setSsdIndex(Number(e.target.value))}
                className="bento-select rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm font-medium text-ink focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
              >
                {build.storageOptions.map((opt, idx) => (
                  <option key={opt.label} value={idx}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="b-qty" className="text-xs font-bold text-ink">
                Unit Quantity
              </label>
              <select
                id="b-qty"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="bento-select rounded-2xl border-2 border-ink bg-sand px-4 py-3 text-sm font-medium text-ink focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
              >
                {build.qtyOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-plum text-white rounded-2xl p-5 border-2 border-ink flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-volt">Estimated Total (INR)</div>
              <div className="text-xs text-white/80 mt-0.5">GST Invoice Ready</div>
            </div>
            <div className="font-display text-3xl font-extrabold tabular-nums">
              {formatINR(total)}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {submitState === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-volt border-2 border-ink p-4 flex items-start gap-2.5 text-xs text-ink"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-bold">Quote request sent!</div>
                  <p className="mt-0.5 leading-relaxed">
                    We received your {build.name} ({formatINR(total)}) configuration and will reply
                    to <strong>{customerEmail.trim()}</strong> within 4 hours.
                  </p>
                </div>
              </div>
            ) : !showForm ? (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="w-full py-3.5 px-5 rounded-full bg-ink text-volt border-2 border-ink text-center text-sm font-bold hover:bg-plum hover:text-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Request Quote via Website Form</span>
              </button>
            ) : (
              <form
                onSubmit={handleBuildQuoteSubmit}
                className="bg-sand rounded-2xl p-4 border-2 border-ink flex flex-col gap-3"
                noValidate
              >
                <div className="hidden" aria-hidden="true">
                  <input
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-ink">Send directly to our team</span>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-xs font-semibold text-muted hover:text-ink cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name *"
                  aria-label="Your Name"
                  className="rounded-xl border border-ink bg-cream px-3 py-2 text-xs text-ink focus:border-plum focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  className="rounded-xl border border-ink bg-cream px-3 py-2 text-xs text-ink focus:border-plum focus:outline-none"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone / WhatsApp (Optional)"
                  aria-label="Phone or WhatsApp"
                  className="rounded-xl border border-ink bg-cream px-3 py-2 text-xs text-ink focus:border-plum focus:outline-none"
                />
                {submitState === 'error' && submitError && (
                  <div
                    role="alert"
                    className="text-[11px] font-semibold text-coral flex items-start gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="w-full py-2.5 px-4 rounded-full bg-ink text-volt text-xs font-bold hover:bg-plum hover:text-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Submit {build.shortName} Quote</span>
                    </>
                  )}
                </button>
              </form>
            )}

            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-full bg-coral text-white border-2 border-ink text-center text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Send Quote Request via Gmail
            </a>
            <a
              href={smsUrl}
              className="w-full py-3.5 px-5 rounded-full bg-signal text-ink border-2 border-ink text-center text-sm font-bold hover:bg-volt transition-colors"
            >
              Message Team ({STUDIO_CONTACT.phoneDisplay})
            </a>
            <button
              type="button"
              onClick={() => onCopyText(quoteMessage, `${build.name} quote brief copied`)}
              className="w-full py-2.5 px-5 rounded-full bg-sand text-ink border border-ink/30 text-xs font-bold hover:bg-tint transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy Quote Brief</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Build-Specific AEO FAQ */}
      <FaqSection
        heading={`Questions About ${build.name}`}
        items={getBuildFaqs(build)}
      />
    </main>
  );
};
