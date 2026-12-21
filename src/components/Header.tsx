import React, { useState } from 'react';
import { Box, Menu, MessageCircle, X } from 'lucide-react';
import { buildSmsUrl, PageId, STUDIO_CONTACT } from '../data/studioData';
import { getRoutePath } from '../seo/seoConfig';

interface HeaderProps {
  activePage: PageId | 'notfound';
  onNavigatePath: (path: string) => void;
}

const NAV_ITEMS: { id: PageId; label: string; href: string }[] = [
  { id: 'workflows', label: 'Workflows', href: getRoutePath('workflows') },
  { id: 'catalogue', label: 'Catalogue', href: getRoutePath('catalogue') },
  { id: 'quote', label: 'Quote', href: getRoutePath('quote') },
  { id: 'performance', label: 'Performance', href: getRoutePath('performance') },
  { id: 'guides', label: 'Guides', href: getRoutePath('guides') },
  { id: 'inquiry', label: 'Inquiry', href: getRoutePath('inquiry') },
];

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigatePath }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const smsHref = buildSmsUrl("Hi Gen S Studio, I'd like help picking a PC build.");

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigatePath(path);
    setMobileOpen(false);
  };

  return (
    <header className="px-4 sm:px-8 py-5 max-w-[1280px] w-full mx-auto">
      <div className="flex items-center justify-between gap-4 sm:gap-6">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="flex items-center gap-3 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum rounded-2xl"
          aria-label={`${STUDIO_CONTACT.brand} — Custom PC Builds Home`}
        >
          <span className="w-10 h-10 rounded-2xl bg-ink text-volt flex items-center justify-center border-2 border-ink shrink-0">
            <Box className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold text-ink whitespace-nowrap">
            {STUDIO_CONTACT.brand}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 bg-cream px-2 py-1.5 rounded-full border-2 border-ink shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum ${
                  isActive
                    ? 'bg-plum text-white font-bold'
                    : 'text-muted hover:text-ink font-semibold'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={smsHref}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-signal text-ink border-2 border-ink text-sm font-bold hover:bg-volt transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Message Us (+91)</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-cream text-ink border-2 border-ink hover:bg-volt transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden mt-4 bg-cream rounded-3xl p-4 border-2 border-ink flex flex-col gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-4 py-3 rounded-2xl text-sm transition-colors ${
                  isActive
                    ? 'bg-plum text-white font-bold'
                    : 'text-ink hover:bg-sand font-semibold'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={smsHref}
            className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-signal text-ink border-2 border-ink text-sm font-bold hover:bg-volt transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Message Us (+91)</span>
          </a>
        </nav>
      )}
    </header>
  );
};
