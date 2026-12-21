import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundViewProps {
  missingPath: string;
  onNavigatePath: (path: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ missingPath, onNavigatePath }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pb-12 pt-4 flex flex-col gap-6">
      <section className="bg-cream rounded-3xl p-8 sm:p-12 border-2 border-ink flex flex-col items-start gap-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-coral text-white text-xs font-bold tracking-wide">
          <Compass className="w-3.5 h-3.5" aria-hidden="true" />
          <span>ERROR 404 · PAGE NOT FOUND</span>
        </span>

        <div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-ink leading-tight">
            We couldn’t find that page.
          </h1>
          <p className="text-sm sm:text-base text-muted mt-3 max-w-xl leading-relaxed">
            The route <code className="font-mono text-ink bg-sand px-2 py-0.5 rounded-md border border-ink/20">{missingPath}</code> does not exist or may have moved. Jump back to our custom PC catalogue, thermal guides, or direct quote hub below.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-plum text-white border-2 border-ink text-sm font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Workflows Home</span>
          </a>
          <a
            href="/catalogue"
            onClick={(e) => handleLink(e, '/catalogue')}
            className="px-6 py-3 rounded-full bg-volt text-ink border-2 border-ink text-sm font-bold hover:bg-signal transition-colors whitespace-nowrap"
          >
            Browse PC Catalogue
          </a>
          <a
            href="/builds/gs-studio-x99"
            onClick={(e) => handleLink(e, '/builds/gs-studio-x99')}
            className="px-6 py-3 rounded-full bg-sand text-ink border-2 border-ink text-sm font-bold hover:bg-tint transition-colors whitespace-nowrap"
          >
            Configure GS-Studio X99
          </a>
          <a
            href="/performance"
            onClick={(e) => handleLink(e, '/performance')}
            className="px-6 py-3 rounded-full bg-sand text-ink border-2 border-ink text-sm font-bold hover:bg-tint transition-colors whitespace-nowrap"
          >
            Performance Benchmarks
          </a>
          <a
            href="/guides"
            onClick={(e) => handleLink(e, '/guides')}
            className="px-6 py-3 rounded-full bg-sand text-ink border-2 border-ink text-sm font-bold hover:bg-tint transition-colors whitespace-nowrap"
          >
            Read Lab Guides
          </a>
          <a
            href="/inquiry"
            onClick={(e) => handleLink(e, '/inquiry')}
            className="px-6 py-3 rounded-full bg-signal text-ink border-2 border-ink text-sm font-bold hover:bg-volt transition-colors whitespace-nowrap"
          >
            Request Custom Quote
          </a>
        </div>
      </section>
    </main>
  );
};
