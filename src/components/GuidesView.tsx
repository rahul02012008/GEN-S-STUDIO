import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { buildGmailUrl, LAB_GUIDES } from '../data/studioData';
import { StudioImage } from './StudioImage';
import { Breadcrumbs } from './Breadcrumbs';
import { FaqSection } from './FaqSection';

interface GuidesViewProps {
  selectedGuideId: string;
  isIndex: boolean;
  onSelectGuide: (guideId: string) => void;
  onNavigatePath: (path: string) => void;
}

export const GuidesView: React.FC<GuidesViewProps> = ({
  selectedGuideId,
  isIndex,
  onSelectGuide,
  onNavigatePath,
}) => {
  const activeGuide = LAB_GUIDES.find((g) => g.id === selectedGuideId) ?? LAB_GUIDES[0];
  const otherGuides = LAB_GUIDES.filter((g) => g.id !== activeGuide.id);

  const breadcrumbs = isIndex
    ? [
        { label: 'Home', path: '/' },
        { label: 'Guides', path: '/guides' },
      ]
    : [
        { label: 'Home', path: '/' },
        { label: 'Guides', path: '/guides' },
        { label: activeGuide.shortTitle, path: `/guides/${activeGuide.id}` },
      ];

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pb-10 pt-2 flex flex-col gap-6">
      <Breadcrumbs items={breadcrumbs} onNavigatePath={onNavigatePath} />

      {/* Header Tile */}
      <section className="bg-ink text-white rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-volt text-ink text-xs font-bold tracking-wide">
            LAB JOURNAL &amp; HARDWARE GUIDES
          </span>
          <p className="font-display text-2xl lg:text-3xl font-extrabold text-white mt-3">
            Notes from the thermal &amp; acoustics bench
          </p>
          <p className="text-sm text-white/80 mt-2 max-w-2xl leading-relaxed">
            Practical build research tested in 32–36°C Indian studio rooms—no sponsor fluff, just
            measured delta-T, noise floor, and power-delivery data.
          </p>
        </div>
        <a
          href="/inquiry"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePath('/inquiry');
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-signal text-ink border-2 border-ink text-sm font-bold hover:bg-volt transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>Ask Our Engineers</span>
        </a>
      </section>

      {/* Active Guide Reader Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <article className="lg:col-span-8 bg-cream rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-6">
          <StudioImage
            src={activeGuide.image}
            alt={activeGuide.imageAlt}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 780px"
            className="w-full h-64 sm:h-80 object-cover rounded-2xl border border-ink"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="px-3 py-1 rounded-full bg-volt text-ink border border-ink text-[11px] font-bold tracking-wide">
              {activeGuide.kicker}
            </span>
            <time
              dateTime={activeGuide.publishedIsoDate}
              className="text-xs font-semibold text-muted"
            >
              Published {activeGuide.publishedDate}
            </time>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
              {activeGuide.title}
            </h1>
            <p className="text-[15px] text-muted mt-3 leading-relaxed">{activeGuide.summary}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 pt-2 border-t border-tint">
            {activeGuide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg font-bold text-ink">{section.heading}</h2>
                <p className="text-sm text-muted mt-1.5 leading-relaxed">{section.body}</p>
              </section>
            ))}
          </div>

          <section
            aria-labelledby="takeaways-heading"
            className="bg-sand rounded-2xl p-5 border-2 border-ink flex flex-col gap-3"
          >
            <h2
              id="takeaways-heading"
              className="text-xs font-bold text-ink tracking-wide"
            >
              BENCH TAKEAWAYS
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-ink">
              {activeGuide.keyTakeaways.map((point, index) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-plum text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Right Sidebar: Key Metric + Other Guides */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-plum text-white rounded-3xl p-6 border-2 border-ink flex flex-col gap-2">
            <div className="text-[11px] font-bold text-volt tracking-wide">
              MEASURED BENCH RESULT
            </div>
            <div className="font-display text-4xl font-extrabold tabular-nums">
              {activeGuide.highlightMetric}
            </div>
            <div className="text-sm text-white/85">{activeGuide.highlightLabel}</div>
            <a
              href={buildGmailUrl(
                `Question about guide: ${activeGuide.title}`,
                `Hello Gen S Studio,\n\nI just read "${activeGuide.title}" and would like to discuss applying this to my build.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-coral text-white border-2 border-ink text-xs font-bold hover:opacity-90 transition-opacity"
            >
              <span>Discuss Build in Gmail</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <section
            aria-labelledby="more-guides-heading"
            className="bg-cream rounded-3xl p-6 border-2 border-ink flex flex-col gap-4"
          >
            <h2 id="more-guides-heading" className="font-display text-lg font-bold text-ink">
              More Lab Guides
            </h2>
            <div className="flex flex-col gap-3">
              {otherGuides.map((guide) => (
                <a
                  key={guide.id}
                  href={`/guides/${guide.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectGuide(guide.id);
                  }}
                  className="text-left p-4 rounded-2xl bg-sand border border-ink/20 hover:border-ink hover:bg-signal/40 transition-colors flex flex-col gap-1.5"
                >
                  <div className="text-[11px] font-bold text-plum tracking-wide">
                    {guide.kicker}
                  </div>
                  <h3 className="font-display text-base font-bold text-ink leading-snug">
                    {guide.title}
                  </h3>
                  <div className="text-xs text-muted line-clamp-2">{guide.summary}</div>
                </a>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {/* Guide-Specific AEO FAQ */}
      <FaqSection
        heading="Quick Answers From This Guide"
        items={activeGuide.faqs}
      />
    </main>
  );
};
