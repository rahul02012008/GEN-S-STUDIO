import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  buildGmailUrl,
  buildSmsUrl,
  formatINR,
  LAB_GUIDES,
  PC_BUILDS,
} from '../data/studioData';
import { HOME_FAQS } from '../seo/seoConfig';
import { StudioImage } from './StudioImage';
import { FaqSection } from './FaqSection';
import { OrbitalHeroShowcase } from './OrbitalHeroShowcase';

interface HomeViewProps {
  onNavigatePath: (path: string) => void;
  onSelectBuild: (buildId: string) => void;
  onSelectGuide: (guideId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigatePath,
  onSelectBuild,
  onSelectGuide,
}) => {
  const compact = PC_BUILDS[1];
  const creator = PC_BUILDS[2];
  const fleet = PC_BUILDS[3];
  const featuredGuide = LAB_GUIDES[0];

  const handleBuildLink = (e: React.MouseEvent<HTMLAnchorElement>, buildId: string) => {
    e.preventDefault();
    onSelectBuild(buildId);
  };

  const handleGuideLink = (e: React.MouseEvent<HTMLAnchorElement>, guideId: string) => {
    e.preventDefault();
    onSelectGuide(guideId);
  };

  const handlePathLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pb-10 pt-2 flex flex-col gap-6">
      {/* Interactive Round Hero Showcase */}
      <OrbitalHeroShowcase onSelectBuild={onSelectBuild} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

        {/* Row 2: 3 Color-Distinct Workflow Bento Tiles */}
        <article className="lg:col-span-4 bg-cream rounded-3xl p-6 border-2 border-ink flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <a
              href={`/builds/${compact.id}`}
              onClick={(e) => handleBuildLink(e, compact.id)}
              className="block w-full group"
              aria-label={`Configure ${compact.name}`}
            >
              <StudioImage
                src={compact.image}
                alt="Compact matte charcoal GS-Apex 4080S gaming PC chassis with perforated mesh steel on a studio desk"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 380px"
                className="w-full h-44 object-cover rounded-2xl border border-ink transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </a>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-coral text-white text-[11px] font-bold tracking-wide">
                {compact.badgeText}
              </span>
              <h2 className="font-display text-xl font-bold mt-2 text-ink">
                <a
                  href={`/builds/${compact.id}`}
                  onClick={(e) => handleBuildLink(e, compact.id)}
                  className="hover:text-plum transition-colors"
                >
                  {compact.name}
                </a>
              </h2>
              <p className="text-xs text-muted mt-1 leading-relaxed">{compact.summarySpecs}</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-tint">
            <span className="font-display font-bold text-lg text-plum tabular-nums">
              {formatINR(compact.basePriceInr)}
            </span>
            <a
              href={buildGmailUrl(
                `Quote: ${compact.shortName}`,
                `Hello Gen S Studio,\n\nPlease quote ${compact.name} (${formatINR(
                  compact.basePriceInr
                )}) in INR.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Request ${compact.name} quote in Gmail`}
              className="px-4 py-2 rounded-full bg-plum text-white text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Quote in Gmail
            </a>
          </div>
        </article>

        <article className="lg:col-span-4 bg-cream rounded-3xl p-6 border-2 border-ink flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <a
              href={`/builds/${creator.id}`}
              onClick={(e) => handleBuildLink(e, creator.id)}
              className="block w-full group"
              aria-label={`Configure ${creator.name}`}
            >
              <StudioImage
                src={creator.image}
                alt="Acoustic-dampened GS-Render Studio Tower in brushed dark aluminum with walnut slats beside studio headphones"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 380px"
                className="w-full h-44 object-cover rounded-2xl border border-ink transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </a>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-plum text-white text-[11px] font-bold tracking-wide">
                {creator.badgeText}
              </span>
              <h2 className="font-display text-xl font-bold mt-2 text-ink">
                <a
                  href={`/builds/${creator.id}`}
                  onClick={(e) => handleBuildLink(e, creator.id)}
                  className="hover:text-plum transition-colors"
                >
                  {creator.name}
                </a>
              </h2>
              <p className="text-xs text-muted mt-1 leading-relaxed">{creator.summarySpecs}</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-tint">
            <span className="font-display font-bold text-lg text-plum tabular-nums">
              {formatINR(creator.basePriceInr)}
            </span>
            <a
              href={buildGmailUrl(
                `Quote: ${creator.shortName}`,
                `Hello Gen S Studio,\n\nPlease quote ${creator.name} (${formatINR(
                  creator.basePriceInr
                )}) in INR.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Request ${creator.name} quote in Gmail`}
              className="px-4 py-2 rounded-full bg-coral text-white text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Quote in Gmail
            </a>
          </div>
        </article>

        <article className="lg:col-span-4 bg-signal rounded-3xl p-6 border-2 border-ink flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <a
              href={`/builds/${fleet.id}`}
              onClick={(e) => handleBuildLink(e, fleet.id)}
              className="block w-full group"
              aria-label={`Configure ${fleet.name}`}
            >
              <StudioImage
                src={fleet.image}
                alt="Three identical matte black GS-Fleet Enterprise workstations aligned on a concrete counter"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 380px"
                className="w-full h-44 object-cover rounded-2xl border-2 border-ink transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </a>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-ink text-volt text-[11px] font-bold tracking-wide">
                OFFICE &amp; CAD FLEET
              </span>
              <h2 className="font-display text-xl font-bold text-ink mt-2">
                <a
                  href={`/builds/${fleet.id}`}
                  onClick={(e) => handleBuildLink(e, fleet.id)}
                  className="hover:text-plum transition-colors"
                >
                  {fleet.shortName}
                </a>
              </h2>
              <p className="text-xs text-ink mt-1 leading-relaxed">{fleet.summarySpecs}</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-ink/20">
            <span className="font-display font-bold text-lg text-ink tabular-nums">
              {formatINR(fleet.basePriceInr)}
            </span>
            <a
              href={buildSmsUrl(`Fleet Quote GS-Fleet (${formatINR(fleet.basePriceInr)} per unit)`)}
              aria-label="Message Gen S Studio team for GS-Fleet Enterprise quote"
              className="px-4 py-2 rounded-full bg-ink text-white text-xs font-bold hover:bg-plum transition-colors whitespace-nowrap"
            >
              Message Team
            </a>
          </div>
        </article>

        {/* Row 3: Lab Journal Carbon Bento Banner */}
        <a
          href={`/guides/${featuredGuide.id}`}
          onClick={(e) => handleGuideLink(e, featuredGuide.id)}
          className="lg:col-span-12 w-full text-left bg-ink text-white rounded-3xl p-6 border-2 border-ink flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-plum transition-colors group"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <StudioImage
              src={featuredGuide.image}
              alt={featuredGuide.imageAlt}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 100vw, 140px"
              className="w-full sm:w-28 h-36 sm:h-20 object-cover rounded-2xl border border-volt shrink-0"
            />
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-volt text-ink text-[11px] font-bold tracking-wide">
                {featuredGuide.kicker}
              </span>
              <h2 className="font-display text-xl font-bold text-white mt-1.5">
                {featuredGuide.title}
              </h2>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-coral text-white text-xs font-bold shrink-0 whitespace-nowrap group-hover:translate-x-0.5 transition-transform">
            <span>Read Thermal Guides</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </a>
      </div>

      {/* AEO Direct-Answer FAQ Section */}
      <FaqSection
        heading="Frequently Asked Questions About Gen S Custom PCs"
        subtitle="Direct answers on INR pricing, GST invoicing, burn-in testing, and ordering without a payment gateway."
        items={HOME_FAQS}
      />

      {/* Contextual Internal Link Strip */}
      <section className="flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-muted">
        <span>Explore more from the studio:</span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-bold text-ink">
          <a
            href="/catalogue"
            onClick={(e) => handlePathLink(e, '/catalogue')}
            className="hover:text-plum hover:underline underline-offset-2"
          >
            Compare All 12 PC Builds &amp; 20 Parts
          </a>
          <a
            href="/performance"
            onClick={(e) => handlePathLink(e, '/performance')}
            className="hover:text-plum hover:underline underline-offset-2"
          >
            Performance Benchmarks &amp; Blogs
          </a>
          <a
            href="/guides"
            onClick={(e) => handlePathLink(e, '/guides')}
            className="hover:text-plum hover:underline underline-offset-2"
          >
            Thermal &amp; Acoustics Lab Guides
          </a>
          <a
            href="/inquiry"
            onClick={(e) => handlePathLink(e, '/inquiry')}
            className="hover:text-plum hover:underline underline-offset-2"
          >
            Submit Custom Workload Brief
          </a>
        </div>
      </section>
    </main>
  );
};
