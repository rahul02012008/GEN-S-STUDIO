import React from 'react';
import { FaqItem } from '../seo/seoConfig';

interface FaqSectionProps {
  heading: string;
  subtitle?: string;
  items: FaqItem[];
  className?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  heading,
  subtitle,
  items,
  className = '',
}) => {
  return (
    <section
      aria-labelledby="faq-section-heading"
      className={`bg-cream rounded-3xl p-6 sm:p-8 border-2 border-ink flex flex-col gap-6 ${className}`}
    >
      <div>
        <h2
          id="faq-section-heading"
          className="font-display text-2xl sm:text-3xl font-extrabold text-ink"
        >
          {heading}
        </h2>
        {subtitle && (
          <p className="text-sm text-muted mt-1.5 max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2 border-t border-tint">
        {items.map((item) => (
          <article key={item.question} className="flex flex-col gap-2">
            <h3 className="font-display text-base font-bold text-ink leading-snug">
              {item.question}
            </h3>
            <p className="text-sm text-muted leading-relaxed">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
