import React from 'react';
import { ChevronRight } from 'lucide-react';
import { BreadcrumbItem } from '../seo/seoConfig';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigatePath: (path: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigatePath }) => {
  return (
    <nav aria-label="Breadcrumb" className="text-xs font-semibold text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="w-3.5 h-3.5 text-ink/40 shrink-0" aria-hidden="true" />
              )}
              {isLast ? (
                <span aria-current="page" className="text-ink font-bold">
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(item.path);
                  }}
                  className="hover:text-plum hover:underline underline-offset-2 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
