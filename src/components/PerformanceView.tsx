import React, { useState } from 'react';
import { ArrowRight, BarChart3 } from 'lucide-react';
import {
  PERFORMANCE_BLOGS,
  PERFORMANCE_CATEGORIES,
  PerformanceCategory,
} from '../data/performanceData';
import { StudioImage } from './StudioImage';
import { Breadcrumbs } from './Breadcrumbs';
import { FaqSection } from './FaqSection';

interface PerformanceViewProps {
  selectedSlug: string;
  isIndex: boolean;
  onSelectArticle: (slug: string) => void;
  onSelectBuild: (buildId: string) => void;
  onNavigatePath: (path: string) => void;
}

export const PerformanceView: React.FC<PerformanceViewProps> = ({
  selectedSlug,
  isIndex,
  onSelectArticle,
  onSelectBuild,
  onNavigatePath,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | PerformanceCategory>('All');

  const activeBlog =
    PERFORMANCE_BLOGS.find((post) => post.id === selectedSlug) ?? PERFORMANCE_BLOGS[0];

  const maxBarValue = Math.max(...activeBlog.bars.map((b) => b.value), 1);

  const visiblePosts =
    categoryFilter === 'All'
      ? PERFORMANCE_BLOGS
      : PERFORMANCE_BLOGS.filter((p) => p.category === categoryFilter);

  const breadcrumbs = isIndex
    ? [
        { label: 'Home', path: '/' },
        { label: 'Performance', path: '/performance' },
      ]
    : [
        { label: 'Home', path: '/' },
        { label: 'Performance', path: '/performance' },
        { label: activeBlog.shortTitle, path: `/performance/${activeBlog.id}` },
      ];

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pb-10 pt-2 flex flex-col gap-6">
      <Breadcrumbs items={breadcrumbs} onNavigatePath={onNavigatePath} />

      {/* Performance Hub Header */}
      <section className="bg-plum text-white rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-volt text-ink text-xs font-bold tracking-wide">
            <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>PERFORMANCE BENCHMARKS &amp; BLOGS</span>
          </span>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-3">
            Measured speed tests from our burn-in lab
          </p>
          <p className="text-sm text-white/90 mt-2 max-w-2xl leading-relaxed">
            Real tokens/sec, Blender OptiX scores, DaVinci Resolve 6K render times, 1440p 1% low
            FPS, and C++ compile benchmarks tested at Indian room ambients.
          </p>
        </div>
        <a
          href="/catalogue"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePath('/catalogue');
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-signal text-ink border-2 border-ink text-sm font-bold hover:bg-volt transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>Explore All 12 Builds</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </section>

      {/* Active Performance Article + Visual Benchmark Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <article className="lg:col-span-8 bg-cream rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-6">
          <StudioImage
            src={activeBlog.image}
            alt={activeBlog.imageAlt}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 780px"
            className="w-full h-64 sm:h-72 object-cover rounded-2xl border border-ink"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="px-3 py-1 rounded-full bg-coral text-white text-[11px] font-bold tracking-wide">
              {activeBlog.kicker}
            </span>
            <time
              dateTime={activeBlog.publishedIsoDate}
              className="text-xs font-semibold text-muted"
            >
              Tested {activeBlog.publishedDate}
            </time>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
              {activeBlog.title}
            </h1>
            <p className="text-[15px] text-muted mt-3 leading-relaxed">{activeBlog.summary}</p>
            <p className="text-xs font-semibold text-ink/75 mt-2">
              Test Bench: {activeBlog.testPlatform}
            </p>
          </div>

          {/* Native Bauhaus Benchmark Chart */}
          <section
            aria-labelledby="benchmark-chart-heading"
            className="bg-sand rounded-2xl p-5 sm:p-6 border-2 border-ink flex flex-col gap-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2
                id="benchmark-chart-heading"
                className="font-display text-lg font-bold text-ink"
              >
                {activeBlog.chartTitle}
              </h2>
              <span className="text-xs font-semibold text-muted">{activeBlog.chartSubtitle}</span>
            </div>

            <div className="flex flex-col gap-3.5">
              {activeBlog.bars.map((bar) => {
                const widthPct = Math.max(8, Math.round((bar.value / maxBarValue) * 100));
                return (
                  <div key={bar.label} className="flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <span className="font-bold text-ink">{bar.label}</span>
                        <span className="text-muted hidden sm:inline"> · {bar.spec}</span>
                      </div>
                      <span className="font-display font-bold text-sm text-ink tabular-nums shrink-0">
                        {bar.value.toLocaleString('en-IN')} {bar.unit}
                      </span>
                    </div>
                    <div className="w-full h-5 rounded-full bg-cream border border-ink overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          bar.highlight ? 'bg-plum' : 'bg-volt'
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-[11px] text-muted pt-1 border-t border-ink/15">
              {activeBlog.chartNote}
            </p>
          </section>

          <div className="flex flex-col gap-5 pt-2 border-t border-tint">
            {activeBlog.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg font-bold text-ink">{section.heading}</h2>
                <p className="text-sm text-muted mt-1.5 leading-relaxed">{section.body}</p>
              </section>
            ))}
          </div>

          <section
            aria-labelledby="perf-takeaways-heading"
            className="bg-ink text-white rounded-2xl p-5 sm:p-6 border-2 border-ink flex flex-col gap-3"
          >
            <h2
              id="perf-takeaways-heading"
              className="text-xs font-bold text-volt tracking-wide"
            >
              KEY BENCHMARK TAKEAWAYS
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm text-white/95">
              {activeBlog.takeaways.map((point, index) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-volt text-ink text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Right Sidebar: Headline Result + Quick Switcher */}
        <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-6">
          <div className="bg-signal text-ink rounded-3xl p-6 border-2 border-ink flex flex-col gap-2">
            <div className="text-[11px] font-bold tracking-wide">HEADLINE BENCHMARK</div>
            <div className="font-display text-4xl font-extrabold tabular-nums">
              {activeBlog.heroMetric}
            </div>
            <div className="text-sm font-semibold">{activeBlog.heroMetricLabel}</div>
            <a
              href={`/builds/${activeBlog.recommendedBuildId}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectBuild(activeBlog.recommendedBuildId);
              }}
              className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-ink text-volt border-2 border-ink text-xs font-bold hover:bg-plum hover:text-white transition-colors"
            >
              <span>{activeBlog.recommendedBuildLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <section
            aria-labelledby="switch-benchmark-heading"
            className="bg-cream rounded-3xl p-6 border-2 border-ink flex flex-col gap-3"
          >
            <h2 id="switch-benchmark-heading" className="font-display text-lg font-bold text-ink">
              All {PERFORMANCE_BLOGS.length} Benchmark Reports
            </h2>
            <div className="flex flex-col gap-2.5">
              {PERFORMANCE_BLOGS.map((post) => {
                const isActive = post.id === activeBlog.id;
                return (
                  <a
                    key={post.id}
                    href={`/performance/${post.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(post.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`p-3.5 rounded-2xl border transition-colors flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-plum text-white border-ink'
                        : 'bg-sand text-ink border-ink/20 hover:border-ink hover:bg-volt/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-[10px] font-bold tracking-wide ${
                          isActive ? 'text-volt' : 'text-coral'
                        }`}
                      >
                        {post.category}
                      </div>
                      <div className="font-display text-sm font-bold truncate mt-0.5">
                        {post.shortTitle}
                      </div>
                    </div>
                    <span className="text-xs font-bold tabular-nums shrink-0">
                      {post.heroMetric}
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        </aside>
      </div>

      {/* Browse All Performance Blogs Grid */}
      <section aria-labelledby="all-perf-blogs-heading" className="flex flex-col gap-5 pt-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 id="all-perf-blogs-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
            Browse Performance Blogs by Workload
          </h2>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter performance blogs">
            <button
              type="button"
              onClick={() => setCategoryFilter('All')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border border-ink cursor-pointer whitespace-nowrap transition-colors ${
                categoryFilter === 'All' ? 'bg-ink text-volt' : 'bg-cream text-ink hover:bg-volt'
              }`}
            >
              All ({PERFORMANCE_BLOGS.length})
            </button>
            {PERFORMANCE_CATEGORIES.map((category) => {
              const count = PERFORMANCE_BLOGS.filter((p) => p.category === category).length;
              const active = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCategoryFilter(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border border-ink cursor-pointer whitespace-nowrap transition-colors ${
                    active ? 'bg-ink text-volt' : 'bg-cream text-ink hover:bg-volt'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visiblePosts.map((post) => {
            const isCurrent = post.id === activeBlog.id;
            return (
              <article
                key={post.id}
                className={`rounded-3xl p-5 border-2 border-ink flex flex-col justify-between gap-4 ${
                  isCurrent ? 'bg-volt' : 'bg-cream'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <a
                    href={`/performance/${post.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(post.id);
                    }}
                    className="block w-full group"
                  >
                    <StudioImage
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, 390px"
                      className="w-full h-40 object-cover rounded-2xl border border-ink transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                  </a>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="text-coral">{post.category}</span>
                    <span className="text-ink/70">{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink leading-snug">
                    <a
                      href={`/performance/${post.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(post.id);
                      }}
                      className="hover:text-plum transition-colors"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="text-xs text-muted leading-relaxed line-clamp-2">{post.summary}</p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-ink/15">
                  <span className="font-display text-lg font-extrabold text-ink tabular-nums">
                    {post.heroMetric}
                  </span>
                  <a
                    href={`/performance/${post.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(post.id);
                    }}
                    className="px-4 py-2 rounded-full bg-ink text-white text-xs font-bold hover:bg-plum transition-colors whitespace-nowrap"
                  >
                    {isCurrent ? 'Reading Now' : 'Read Benchmark'}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Active Benchmark FAQ */}
      <FaqSection heading="Benchmark Questions & Answers" items={activeBlog.faqs} />
    </main>
  );
};
