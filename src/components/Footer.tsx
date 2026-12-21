import React from 'react';
import {
  buildGmailUrl,
  buildSmsUrl,
  PC_BUILDS,
  STUDIO_CONTACT,
} from '../data/studioData';

interface FooterProps {
  onNavigatePath: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePath }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <footer className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 pb-10 pt-2">
      <div className="border-t-2 border-ink/15 pt-6 flex flex-col gap-5">
        <nav
          aria-label="Footer"
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display font-bold text-ink text-sm hover:text-plum transition-colors"
            >
              {STUDIO_CONTACT.brand}
            </a>
            <span aria-hidden="true">·</span>
            <span>Custom PC Atelier, India (INR ₹)</span>
            <span aria-hidden="true">·</span>
            <span>GST Tax Invoice Ready</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold">
            <a
              href="/catalogue"
              onClick={(e) => handleLink(e, '/catalogue')}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              PC Catalogue
            </a>
            <a
              href="/performance"
              onClick={(e) => handleLink(e, '/performance')}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Performance Blogs
            </a>
            <a
              href="/guides"
              onClick={(e) => handleLink(e, '/guides')}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Lab Guides
            </a>
            <a
              href="/inquiry"
              onClick={(e) => handleLink(e, '/inquiry')}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Custom Quote
            </a>
            <a
              href={buildGmailUrl(
                'Custom PC Inquiry (INR)',
                'Hello Gen S Studio,\n\nI would like to request a custom PC quotation in INR.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              {STUDIO_CONTACT.email}
            </a>
            <a
              href={buildSmsUrl("Hi Gen S Studio, I'd like to discuss a custom PC build.")}
              className="hover:text-ink transition-colors whitespace-nowrap tabular-nums"
            >
              {STUDIO_CONTACT.phoneDisplay}
            </a>
          </div>
        </nav>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
          <span className="font-bold text-ink">All {PC_BUILDS.length} Builds:</span>
          {PC_BUILDS.map((build) => (
            <a
              key={build.id}
              href={`/builds/${build.id}`}
              onClick={(e) => handleLink(e, `/builds/${build.id}`)}
              className="hover:text-plum hover:underline underline-offset-2 transition-colors whitespace-nowrap"
            >
              {build.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
