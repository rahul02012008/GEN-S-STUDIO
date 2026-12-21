import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Search,
  Send,
  X,
} from 'lucide-react';
import {
  BUILD_CATEGORIES,
  BuildCategory,
  buildGmailUrl,
  buildSmsUrl,
  formatINR,
  HARDWARE_PARTS,
  PART_CATEGORIES,
  PartCategory,
  PC_BUILDS,
  PcBuild,
} from '../data/studioData';
import { useForm, ValidationError } from '@formspree/react';
import { CATALOGUE_FAQS } from '../seo/seoConfig';
import { FORMSPREE_FORM_ID } from '../utils/formspree';
import { StudioImage } from './StudioImage';
import { Breadcrumbs } from './Breadcrumbs';
import { FaqSection } from './FaqSection';

interface CatalogueViewProps {
  selectedPartIds: string[];
  onTogglePart: (partId: string) => void;
  onClearParts: () => void;
  onSelectBuild: (buildId: string) => void;
  onNavigatePath: (path: string) => void;
  onCopyText: (text: string, label: string) => void;
}

type SortMode = 'featured' | 'price-asc' | 'price-desc';

function getBadgeClasses(style: PcBuild['badgeStyle']): string {
  switch (style) {
    case 'volt':
      return 'bg-volt text-ink border border-ink';
    case 'coral':
      return 'bg-coral text-white';
    case 'plum':
      return 'bg-plum text-white';
    case 'ink':
      return 'bg-ink text-volt';
  }
}

export const CatalogueView: React.FC<CatalogueViewProps> = ({
  selectedPartIds,
  onTogglePart,
  onClearParts,
  onSelectBuild,
  onNavigatePath,
  onCopyText,
}) => {
  const [activeTab, setActiveTab] = useState<'builds' | 'parts'>('builds');
  const [buildFilter, setBuildFilter] = useState<'All' | BuildCategory>('All');
  const [partFilter, setPartFilter] = useState<'All' | PartCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const [showPartsForm, setShowPartsForm] = useState(false);
  const [partsName, setPartsName] = useState('');
  const [partsEmail, setPartsEmail] = useState('');
  const [partsPhone, setPartsPhone] = useState('');
  const [partsFormState, handlePartsSubmit, resetPartsForm] = useForm(FORMSPREE_FORM_ID);
  const partsFormErrors = partsFormState.errors?.getFormErrors() ?? [];

  const query = searchQuery.trim().toLowerCase();

  const filteredBuilds = useMemo(() => {
    const list = PC_BUILDS.filter((build) => {
      if (buildFilter !== 'All' && build.category !== buildFilter) return false;
      if (!query) return true;
      return (
        build.name.toLowerCase().includes(query) ||
        build.category.toLowerCase().includes(query) ||
        build.catalogueSpecs.toLowerCase().includes(query) ||
        build.badgeText.toLowerCase().includes(query)
      );
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.basePriceInr - b.basePriceInr);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.basePriceInr - a.basePriceInr);
    }
    return list;
  }, [buildFilter, query, sortMode]);

  const filteredParts = useMemo(() => {
    const list = HARDWARE_PARTS.filter((part) => {
      if (partFilter !== 'All' && part.category !== partFilter) return false;
      if (!query) return true;
      return (
        part.model.toLowerCase().includes(query) ||
        part.category.toLowerCase().includes(query) ||
        part.specNote.toLowerCase().includes(query) ||
        part.availability.toLowerCase().includes(query)
      );
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.priceInr - a.priceInr);
    }
    return list;
  }, [partFilter, query, sortMode]);

  const selectedParts = HARDWARE_PARTS.filter((part) => selectedPartIds.includes(part.id));
  const selectedTotal = selectedParts.reduce((sum, part) => sum + part.priceInr, 0);

  const partsMessage =
    selectedParts.length > 0
      ? `Hello Gen S Studio,\n\nPlease quote these parts in INR:\n${selectedParts
          .map((p) => `- ${p.shortName} (${formatINR(p.priceInr)})`)
          .join('\n')}\n\nTotal: ${formatINR(selectedTotal)}`
      : 'Hello Gen S Studio,\n\nI would like an INR quote for individual PC parts.';

  const partsGmailUrl = buildGmailUrl('Parts Quote (INR)', partsMessage);
  const partsSmsUrl = buildSmsUrl(partsMessage);

  const handleBuildLink = (e: React.MouseEvent<HTMLAnchorElement>, buildId: string) => {
    e.preventDefault();
    onSelectBuild(buildId);
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pb-10 pt-2 flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Catalogue', path: '/catalogue' },
        ]}
        onNavigatePath={onNavigatePath}
      />

      {/* Header Bento Card */}
      <section className="bg-cream rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-volt text-ink text-xs font-bold border border-ink tracking-wide">
              ALL PRICES IN INDIAN RUPEES (₹)
            </span>
            <h1 className="font-display text-3xl lg:text-4xl font-extrabold text-ink mt-2.5">
              PC Builds &amp; Hardware Parts
            </h1>
            <p className="text-sm text-muted mt-1.5 max-w-xl leading-relaxed">
              Browse {PC_BUILDS.length} turnkey studio workstations and {HARDWARE_PARTS.length}{' '}
              individual PC components. Filter by category, compare INR pricing, and open a
              pre-filled Gmail or Messages quote.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Catalogue mode"
            className="inline-flex p-1.5 rounded-full bg-sand border-2 border-ink gap-1 shrink-0 self-start md:self-auto"
          >
            <button
              role="tab"
              type="button"
              id="tab-builds"
              aria-selected={activeTab === 'builds'}
              aria-controls="panel-builds"
              onClick={() => {
                setActiveTab('builds');
                setSearchQuery('');
              }}
              className={`px-5 py-2.5 rounded-full text-sm transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'builds'
                  ? 'bg-plum text-white font-bold'
                  : 'text-ink font-semibold hover:bg-volt'
              }`}
            >
              Custom PCs ({PC_BUILDS.length})
            </button>
            <button
              role="tab"
              type="button"
              id="tab-parts"
              aria-selected={activeTab === 'parts'}
              aria-controls="panel-parts"
              onClick={() => {
                setActiveTab('parts');
                setSearchQuery('');
              }}
              className={`px-5 py-2.5 rounded-full text-sm transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'parts'
                  ? 'bg-plum text-white font-bold'
                  : 'text-ink font-semibold hover:bg-volt'
              }`}
            >
              Individual Parts ({HARDWARE_PARTS.length})
            </button>
          </div>
        </div>

        {/* Search, Sort & Category Filter Toolbar */}
        <div className="pt-5 border-t border-tint flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === 'builds'
                    ? 'Search builds by CPU, GPU, or workload (e.g. RTX 4090, CAD, 9800X3D)...'
                    : 'Search parts by model, category, or spec (e.g. NVMe, DDR5, 1200W)...'
                }
                aria-label={activeTab === 'builds' ? 'Search custom PC builds' : 'Search PC parts'}
                className="w-full rounded-full border-2 border-ink bg-sand pl-11 pr-10 py-2.5 text-sm text-ink placeholder:text-muted/75 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="cat-sort" className="sr-only">
                Sort catalogue items
              </label>
              <select
                id="cat-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="bento-select rounded-full border-2 border-ink bg-sand px-4 py-2.5 text-xs font-bold text-ink focus:border-plum focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            {activeTab === 'builds' ? (
              <>
                <button
                  type="button"
                  onClick={() => setBuildFilter('All')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border border-ink transition-colors cursor-pointer whitespace-nowrap ${
                    buildFilter === 'All'
                      ? 'bg-ink text-volt'
                      : 'bg-sand text-ink hover:bg-volt'
                  }`}
                >
                  All Builds ({PC_BUILDS.length})
                </button>
                {BUILD_CATEGORIES.map((category) => {
                  const count = PC_BUILDS.filter((b) => b.category === category).length;
                  const active = buildFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setBuildFilter(category)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold border border-ink transition-colors cursor-pointer whitespace-nowrap ${
                        active ? 'bg-ink text-volt' : 'bg-sand text-ink hover:bg-volt'
                      }`}
                    >
                      {category} ({count})
                    </button>
                  );
                })}
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setPartFilter('All')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border border-ink transition-colors cursor-pointer whitespace-nowrap ${
                    partFilter === 'All' ? 'bg-ink text-volt' : 'bg-sand text-ink hover:bg-volt'
                  }`}
                >
                  All Parts ({HARDWARE_PARTS.length})
                </button>
                {PART_CATEGORIES.map((category) => {
                  const count = HARDWARE_PARTS.filter((p) => p.category === category).length;
                  const active = partFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setPartFilter(category)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold border border-ink transition-colors cursor-pointer whitespace-nowrap ${
                        active ? 'bg-ink text-volt' : 'bg-sand text-ink hover:bg-volt'
                      }`}
                    >
                      {category} ({count})
                    </button>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Panel 1: Custom PC Builds (12 Rigs) */}
      {activeTab === 'builds' ? (
        <section
          role="tabpanel"
          id="panel-builds"
          aria-labelledby="tab-builds"
          className="flex flex-col gap-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-semibold text-muted">
            <span className="tabular-nums">
              Showing {filteredBuilds.length} of {PC_BUILDS.length} custom PC builds
            </span>
            <a
              href="/performance"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/performance');
              }}
              className="font-bold text-plum hover:underline underline-offset-2"
            >
              Compare real benchmark data in Performance Blogs →
            </a>
          </div>

          {filteredBuilds.length === 0 ? (
            <div className="bg-cream rounded-3xl p-10 border-2 border-ink text-center flex flex-col items-center gap-3">
              <p className="font-display text-xl font-bold text-ink">
                No builds match “{searchQuery}”
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setBuildFilter('All');
                }}
                className="px-5 py-2.5 rounded-full bg-plum text-white text-xs font-bold border-2 border-ink cursor-pointer"
              >
                Reset Catalogue Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredBuilds.map((build, idx) => {
                const isSignal = build.cardTheme === 'signal';

                const primaryBtnColor =
                  build.priceCtaColor === 'coral'
                    ? 'bg-coral text-white'
                    : build.priceCtaColor === 'ink'
                    ? 'bg-ink text-white hover:bg-plum'
                    : 'bg-plum text-white';

                const priceColor = isSignal
                  ? 'text-ink'
                  : build.priceCtaColor === 'coral'
                  ? 'text-coral'
                  : 'text-plum';

                const secondaryBtnColor = isSignal
                  ? 'bg-cream text-ink border border-ink hover:bg-volt'
                  : 'bg-signal text-ink border border-ink hover:bg-volt';

                return (
                  <article
                    key={build.id}
                    className={`rounded-3xl p-5 border-2 border-ink flex flex-col justify-between gap-4 ${
                      isSignal ? 'bg-signal' : 'bg-cream'
                    }`}
                  >
                    <div className="flex flex-col gap-3.5">
                      <a
                        href={`/builds/${build.id}`}
                        onClick={(e) => handleBuildLink(e, build.id)}
                        className="block w-full group"
                        aria-label={`Open ${build.name} configurator`}
                      >
                        <StudioImage
                          src={build.image}
                          alt={`${build.imageAlt} custom PC build`}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          decoding={idx < 3 ? 'sync' : 'async'}
                          fetchPriority={idx === 0 ? 'high' : 'auto'}
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
                          className={`w-full h-44 object-cover rounded-2xl transition-transform duration-200 group-hover:scale-[1.01] ${
                            isSignal ? 'border-2 border-ink' : 'border border-ink'
                          }`}
                        />
                      </a>

                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide ${getBadgeClasses(
                              build.badgeStyle
                            )}`}
                          >
                            {build.badgeText}
                          </span>
                          <h2 className="font-display text-xl font-bold mt-1.5 text-ink leading-snug">
                            <a
                              href={`/builds/${build.id}`}
                              onClick={(e) => handleBuildLink(e, build.id)}
                              className="hover:text-plum transition-colors"
                            >
                              {build.name}
                            </a>
                          </h2>
                        </div>
                        <span
                          className={`font-display text-lg font-bold tabular-nums shrink-0 ${priceColor}`}
                        >
                          {formatINR(build.basePriceInr)}
                        </span>
                      </div>

                      <p
                        className={`text-xs leading-relaxed ${
                          isSignal ? 'text-ink' : 'text-muted'
                        }`}
                      >
                        {build.catalogueSpecs}
                      </p>

                      <div
                        className={`flex items-center gap-3 text-[11px] font-semibold tabular-nums ${
                          isSignal ? 'text-ink/85' : 'text-muted'
                        }`}
                      >
                        <span>{build.acousticFloor}</span>
                        <span aria-hidden="true">·</span>
                        <span>{build.maxGpuTemp} max</span>
                        <span aria-hidden="true">·</span>
                        <span>{build.powerSupply}</span>
                      </div>
                    </div>

                    <div
                      className={`flex items-center gap-2.5 pt-3 border-t ${
                        isSignal ? 'border-ink/20' : 'border-tint'
                      }`}
                    >
                      <a
                        href={`/builds/${build.id}`}
                        onClick={(e) => handleBuildLink(e, build.id)}
                        className={`flex-1 py-2.5 px-3 rounded-full text-center text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap ${primaryBtnColor}`}
                      >
                        Configure &amp; Quote
                      </a>
                      <a
                        href={buildSmsUrl(
                          `Quote for ${build.shortName} (${formatINR(build.basePriceInr)})`
                        )}
                        aria-label={`Message Gen S Studio about ${build.name}`}
                        className={`px-4 py-2.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${secondaryBtnColor}`}
                      >
                        Message
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        /* Panel 2: Individual Parts (20 Components) */
        <section
          role="tabpanel"
          id="panel-parts"
          aria-labelledby="tab-parts"
          className="flex flex-col gap-6"
        >
          <div className="bg-ink text-white rounded-3xl p-6 border-2 border-ink flex flex-col gap-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-xs font-bold text-volt tracking-wide">MULTI-ITEM INR QUOTE</h2>
                <div className="font-display text-2xl font-bold tabular-nums mt-0.5">
                  {selectedParts.length}{' '}
                  {selectedParts.length === 1 ? 'part selected' : 'parts selected'} —{' '}
                  {formatINR(selectedTotal)}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (!showPartsForm && partsFormState.succeeded) {
                      resetPartsForm();
                    }
                    setShowPartsForm((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-plum text-white border border-volt text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{showPartsForm ? 'Hide Form' : 'Submit Quote Form'}</span>
                </button>
                <a
                  href={partsGmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-coral text-white text-sm font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Send Selected to Gmail
                </a>
                <a
                  href={partsSmsUrl}
                  className="px-5 py-2.5 rounded-full bg-volt text-ink text-sm font-bold hover:bg-signal transition-colors whitespace-nowrap"
                >
                  Message (+91)
                </a>
                <button
                  type="button"
                  onClick={() => onCopyText(partsMessage, 'Parts quote brief copied')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-cream/10 text-white border border-white/30 text-xs font-bold hover:bg-cream/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy List</span>
                </button>
                {selectedParts.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (partsFormState.succeeded) {
                        resetPartsForm();
                      }
                      onClearParts();
                    }}
                    className="px-3 py-2 text-xs font-semibold text-white/75 hover:text-white underline underline-offset-2 cursor-pointer whitespace-nowrap"
                  >
                    Clear ({selectedParts.length})
                  </button>
                )}
              </div>
            </div>

            {showPartsForm &&
              (partsFormState.succeeded ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-volt text-ink rounded-2xl p-4 border border-ink flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm font-semibold"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>
                      Parts quote sent! We’ll email your itemized INR quotation to{' '}
                      <strong>{partsEmail.trim() || 'your email'}</strong> within 4 hours.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => resetPartsForm()}
                    className="self-start sm:self-auto text-xs font-bold underline underline-offset-2 cursor-pointer whitespace-nowrap"
                  >
                    Send another quote
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handlePartsSubmit}
                  className="pt-4 border-t border-white/15 grid grid-cols-1 md:grid-cols-4 gap-3 items-start"
                >
                  <input
                    type="hidden"
                    name="_subject"
                    value={`Parts Quote (${selectedParts.length} items — ${formatINR(selectedTotal)})`}
                  />
                  <input type="hidden" name="source" value="Catalogue Parts Selector" />
                  <input
                    type="hidden"
                    name="selected_parts"
                    value={selectedParts
                      .map((p) => `${p.shortName} (${formatINR(p.priceInr)})`)
                      .join(' | ')}
                  />
                  <input type="hidden" name="estimated_total_inr" value={formatINR(selectedTotal)} />
                  <div className="hidden" aria-hidden="true">
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <input
                      id="parts-quote-name"
                      type="text"
                      name="name"
                      required
                      value={partsName}
                      onChange={(e) => setPartsName(e.target.value)}
                      placeholder="Your Name *"
                      aria-label="Your Name"
                      className="rounded-xl border border-white/30 bg-cream/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/60 focus:border-volt focus:outline-none"
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={partsFormState.errors}
                      className="text-xs font-semibold text-signal"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <input
                      id="parts-quote-email"
                      type="email"
                      name="email"
                      required
                      value={partsEmail}
                      onChange={(e) => setPartsEmail(e.target.value)}
                      placeholder="Email Address *"
                      aria-label="Email Address"
                      className="rounded-xl border border-white/30 bg-cream/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/60 focus:border-volt focus:outline-none"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={partsFormState.errors}
                      className="text-xs font-semibold text-signal"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <input
                      id="parts-quote-phone"
                      type="tel"
                      name="phone"
                      value={partsPhone}
                      onChange={(e) => setPartsPhone(e.target.value)}
                      placeholder="Phone / WhatsApp"
                      aria-label="Phone or WhatsApp"
                      className="rounded-xl border border-white/30 bg-cream/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/60 focus:border-volt focus:outline-none"
                    />
                    <ValidationError
                      prefix="Phone"
                      field="phone"
                      errors={partsFormState.errors}
                      className="text-xs font-semibold text-signal"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={partsFormState.submitting || selectedParts.length === 0}
                    className="py-2.5 px-5 rounded-xl bg-volt text-ink text-sm font-bold hover:bg-signal transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {partsFormState.submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send Quote</span>
                      </>
                    )}
                  </button>
                  {partsFormErrors.length > 0 && (
                    <div
                      role="alert"
                      className="md:col-span-4 text-xs font-semibold text-signal flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{partsFormErrors.map((err) => err.message).join(' ')}</span>
                    </div>
                  )}
                </form>
              ))}
          </div>

          <div className="bg-cream rounded-3xl border-2 border-ink overflow-x-auto">
            <table className="w-full min-w-[700px] text-left border-collapse">
              <caption className="sr-only">
                Individual PC hardware components available for multi-item INR quotation
              </caption>
              <thead className="bg-tint text-xs font-bold text-ink tracking-wide">
                <tr>
                  <th scope="col" className="px-5 py-4 w-14">
                    <span className="sr-only">Select</span>
                  </th>
                  <th scope="col" className="px-5 py-4">CATEGORY</th>
                  <th scope="col" className="px-5 py-4">HARDWARE MODEL &amp; SPEC</th>
                  <th scope="col" className="px-5 py-4">AVAILABILITY</th>
                  <th scope="col" className="px-5 py-4 text-right">EST. UNIT (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tint text-sm">
                {filteredParts.map((part) => {
                  const checked = selectedPartIds.includes(part.id);
                  return (
                    <tr
                      key={part.id}
                      onClick={() => onTogglePart(part.id)}
                      className={`cursor-pointer transition-colors ${
                        checked ? 'bg-sand/80' : 'hover:bg-sand/40'
                      }`}
                    >
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          aria-label={`Select ${part.shortName}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onTogglePart(part.id);
                          }}
                          className={`w-5 h-5 rounded-md border-2 border-ink flex items-center justify-center transition-colors cursor-pointer ${
                            checked ? 'bg-plum text-white' : 'bg-cream'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />}
                        </button>
                      </td>
                      <td className="px-5 py-4 font-bold text-coral whitespace-nowrap">
                        {part.category}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-ink">{part.model}</div>
                        <div className="text-xs text-muted mt-0.5">{part.specNote}</div>
                      </td>
                      <td className="px-5 py-4 text-muted whitespace-nowrap">
                        {part.availability}
                      </td>
                      <td className="px-5 py-4 text-right font-bold text-plum tabular-nums whitespace-nowrap">
                        {formatINR(part.priceInr)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredParts.length === 0 && (
            <div className="bg-cream rounded-3xl p-8 border-2 border-ink text-center flex flex-col items-center gap-3">
              <p className="font-display text-lg font-bold text-ink">
                No parts match “{searchQuery}”
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setPartFilter('All');
                }}
                className="px-5 py-2.5 rounded-full bg-plum text-white text-xs font-bold border-2 border-ink cursor-pointer"
              >
                Show All {HARDWARE_PARTS.length} Parts
              </button>
            </div>
          )}
        </section>
      )}

      {/* AEO Buying FAQ */}
      <FaqSection heading="Catalogue & Parts Quotation FAQ" items={CATALOGUE_FAQS} />
    </main>
  );
};
