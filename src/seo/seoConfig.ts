import {
  formatINR,
  IMAGES,
  LAB_GUIDES,
  LabGuide,
  PageId,
  PC_BUILDS,
  PcBuild,
  STUDIO_CONTACT,
} from '../data/studioData';
import { PERFORMANCE_BLOGS, PerformanceBlog } from '../data/performanceData';

/**
 * Production domain used for canonical URLs, Open Graph URLs, and JSON-LD schema.
 * Swap this constant (or set VITE_SITE_URL) before deploying to a different domain.
 */
export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ||
  'https://genscomputers.com';

export const LAST_MODIFIED_DATE = '2026-12-20';

/**
 * Placeholder social profiles — replace with verified Gen S Studio handles before launch.
 */
export const SOCIAL_SAME_AS: string[] = [
  // 'https://www.instagram.com/gensstudio',
  // 'https://x.com/gensstudio',
  // 'https://www.linkedin.com/company/gensstudio',
];

export const TWITTER_HANDLE = '@gensstudio';

export interface BreadcrumbItem {
  label: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article' | 'product';
  ogImage: string;
  robots: string;
  schemas: Record<string, unknown>[];
}

export type AppRoute =
  | { page: 'workflows'; path: '/' }
  | { page: 'catalogue'; path: '/catalogue' }
  | { page: 'quote'; buildId: string; path: string }
  | { page: 'performance'; slug: string; isIndex: boolean; path: string }
  | { page: 'guides'; guideId: string; isIndex: boolean; path: string }
  | { page: 'inquiry'; path: '/inquiry' }
  | { page: 'notfound'; path: string };

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const lower = clean.toLowerCase();

  if (lower === '/' || lower === '/workflows') {
    return { page: 'workflows', path: '/' };
  }
  if (lower === '/catalogue') {
    return { page: 'catalogue', path: '/catalogue' };
  }
  if (lower === '/quote') {
    return {
      page: 'quote',
      buildId: PC_BUILDS[0].id,
      path: `/builds/${PC_BUILDS[0].id}`,
    };
  }
  if (lower.startsWith('/builds/')) {
    const slug = lower.replace('/builds/', '');
    const matched = PC_BUILDS.find((b) => b.id === slug);
    if (matched) {
      return { page: 'quote', buildId: matched.id, path: `/builds/${matched.id}` };
    }
    return { page: 'notfound', path: clean };
  }
  if (lower === '/performance') {
    return {
      page: 'performance',
      slug: PERFORMANCE_BLOGS[0].id,
      isIndex: true,
      path: '/performance',
    };
  }
  if (lower.startsWith('/performance/')) {
    const slug = lower.replace('/performance/', '');
    const matched = PERFORMANCE_BLOGS.find((p) => p.id === slug);
    if (matched) {
      return {
        page: 'performance',
        slug: matched.id,
        isIndex: false,
        path: `/performance/${matched.id}`,
      };
    }
    return { page: 'notfound', path: clean };
  }
  if (lower === '/guides') {
    return {
      page: 'guides',
      guideId: LAB_GUIDES[0].id,
      isIndex: true,
      path: '/guides',
    };
  }
  if (lower.startsWith('/guides/')) {
    const slug = lower.replace('/guides/', '');
    const matched = LAB_GUIDES.find((g) => g.id === slug);
    if (matched) {
      return {
        page: 'guides',
        guideId: matched.id,
        isIndex: false,
        path: `/guides/${matched.id}`,
      };
    }
    return { page: 'notfound', path: clean };
  }
  if (lower === '/inquiry') {
    return { page: 'inquiry', path: '/inquiry' };
  }

  return { page: 'notfound', path: clean };
}

export function getRoutePath(page: PageId, slug?: string): string {
  switch (page) {
    case 'workflows':
      return '/';
    case 'catalogue':
      return '/catalogue';
    case 'quote':
      return `/builds/${slug ?? PC_BUILDS[0].id}`;
    case 'performance':
      return slug ? `/performance/${slug}` : '/performance';
    case 'guides':
      return slug ? `/guides/${slug}` : '/guides';
    case 'inquiry':
      return '/inquiry';
  }
}

function absoluteUrl(pathOrAsset: string): string {
  if (pathOrAsset.startsWith('http://') || pathOrAsset.startsWith('https://')) {
    return pathOrAsset;
  }
  return `${SITE_URL}${pathOrAsset.startsWith('/') ? '' : '/'}${pathOrAsset}`;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildOrganizationSchema(): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: STUDIO_CONTACT.brand,
    url: SITE_URL,
    logo: absoluteUrl('/favicon.svg'),
    email: STUDIO_CONTACT.email,
    telephone: STUDIO_CONTACT.phoneRaw,
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: STUDIO_CONTACT.phoneRaw,
      email: STUDIO_CONTACT.email,
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English'],
    },
  };
  if (SOCIAL_SAME_AS.length > 0) {
    schema.sameAs = SOCIAL_SAME_AS;
  }
  return schema;
}

function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: STUDIO_CONTACT.brand,
    url: SITE_URL,
    description:
      'Custom PC Atelier in India offering direct INR quotations for AI workstations, 4K video editing rigs, compact gaming PCs, and CAD office fleets.',
    inLanguage: 'en-IN',
  };
}

function buildProductSchema(build: PcBuild): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: build.name,
    sku: build.id.toUpperCase(),
    image: absoluteUrl(build.image),
    description: `${build.catalogueSpecs}. Acoustic floor ${build.acousticFloor}, max GPU temperature ${build.maxGpuTemp}, ${build.powerSupply} power supply, 24-hour thermal burn-in included.`,
    brand: {
      '@type': 'Brand',
      name: STUDIO_CONTACT.brand,
    },
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(`/builds/${build.id}`),
      priceCurrency: 'INR',
      price: build.basePriceInr,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: STUDIO_CONTACT.brand,
      },
    },
  };
}

function buildArticleSchema(
  item: Pick<LabGuide | PerformanceBlog, 'title' | 'summary' | 'image' | 'publishedIsoDate'>,
  path: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: item.title,
    description: item.summary,
    image: [absoluteUrl(item.image)],
    author: {
      '@type': 'Organization',
      name: `${STUDIO_CONTACT.brand} Performance Lab`,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: STUDIO_CONTACT.brand,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/favicon.svg'),
      },
    },
    datePublished: item.publishedIsoDate,
    dateModified: LAST_MODIFIED_DATE,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(path),
    },
  };
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How does ordering a custom PC from Gen S Studio work?',
    answer:
      'There is no automated checkout cart. Pick a starting build, hardware parts list, or custom workload brief, then send it via Gmail or Messages (+91 98201 44820). A build engineer replies within 4 hours with a line-item INR quotation, GST breakdown, and NEFT/UPI/RTGS invoice options.',
  },
  {
    question: 'Are all custom PC prices listed in Indian Rupees with GST?',
    answer:
      'Yes, every build and individual component price on Gen S Studio is quoted in Indian Rupees (INR ₹) and is ready for full GST tax invoicing. Studio fleets of 5 or more workstations include HSN codes and input-tax credit documentation for Indian businesses and offices.',
  },
  {
    question: 'How long does assembly, burn-in testing, and dispatch take?',
    answer:
      'Standard studio rigs require 3 to 4 business days for precision assembly, cable routing, custom fan-curve tuning, and a mandatory 24-hour thermal burn-in test before pan-India dispatch. Each workstation ships with a 3-year warranty covering component support and acoustic stability.',
  },
];

export const CATALOGUE_FAQS: FaqItem[] = [
  {
    question: 'Can I request a single INR quote for multiple PC parts?',
    answer:
      'Yes. Switch to the Individual Parts tab in the catalogue, search or filter across 20 GPUs, CPUs, motherboards, RAM, SSDs, coolers, PSUs, and cases, and press Send Selected to Gmail or Message (+91). Your itemized part list and INR total are pre-filled automatically.',
  },
  {
    question: 'Which custom PC build is best for 4K video editing and local AI?',
    answer:
      'For heavy multi-threaded grading, 3D rendering, or local LLM inference, choose GS-Studio X99 or GS-Tensor Dual 4090. For quieter DaVinci Resolve suites under ₹3,00,000, the Ryzen 9 9950X GS-Render Studio Tower keeps noise at 26.8 dBA.',
  },
];

export function getBuildFaqs(build: PcBuild): FaqItem[] {
  return [
    {
      question: `What is included in the base ${formatINR(build.basePriceInr)} ${build.name} quote?`,
      answer: `The base ${build.name} configuration includes ${build.catalogueSpecs}. Every system passes a 24-hour thermal burn-in at our lab, arrives with custom positive-pressure fan curves tuned for ${build.acousticFloor} acoustic output, and ships with a GST-ready INR invoice.`,
    },
    {
      question: `Can I upgrade memory, storage, or order multiple ${build.name} units?`,
      answer: `Yes. Use the Memory Capacity, Scratch NVMe Storage, and Unit Quantity selectors in the configurator to preview live INR pricing before sending your brief via Gmail or Messages. Our engineers also confirm compatibility for alternate GPUs or custom RAID arrays during quotation.`,
    },
  ];
}

export const INQUIRY_FAQS: FaqItem[] = [
  {
    question: 'How fast do build engineers respond to custom PC inquiries?',
    answer:
      'Our quotation desk responds to Gmail and Messages inquiries within 4 business hours. You receive a line-item INR PDF quotation matched to your software stack, ambient room temperature, delivery city, and optional GST business invoicing requirements.',
  },
  {
    question: 'What payment methods and shipping options are supported in India?',
    answer:
      'Once you approve your finalized PDF quote, payment is completed directly via NEFT, UPI, or RTGS invoice—never through an impersonal checkout gateway. Every custom build undergoes a 24-hour burn-in before foam-crated pan-India dispatch.',
  },
];

export function getPageSeo(route: AppRoute): PageSeoMeta {
  if (route.page === 'workflows') {
    return {
      title: 'Gen S Studio — Custom PC Builds & INR Quotes India',
      description:
        'Commission custom AI workstations, 4K editing towers, gaming rigs, and CAD fleets in India. Get direct line-item INR quotes via Gmail or Messages in 4 hours.',
      canonicalUrl: absoluteUrl('/'),
      ogType: 'website',
      ogImage: absoluteUrl(IMAGES.flagship),
      robots: 'index, follow',
      schemas: [
        buildWebSiteSchema(),
        buildOrganizationSchema(),
        buildFaqSchema(HOME_FAQS),
      ],
    };
  }

  if (route.page === 'catalogue') {
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', path: '/' },
      { label: 'Catalogue', path: '/catalogue' },
    ];
    return {
      title: '12 Custom PC Builds & 20 Hardware Parts | Gen S Studio',
      description:
        'Filter 12 studio PCs and 20 individual GPUs, CPUs, motherboards, DDR5 RAM, SSDs, PSUs, and cases in Indian Rupees. Build an itemized INR quote via Gmail or SMS.',
      canonicalUrl: absoluteUrl('/catalogue'),
      ogType: 'website',
      ogImage: absoluteUrl(IMAGES.flagship),
      robots: 'index, follow',
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'PC Builds & Hardware Parts Catalogue',
          url: absoluteUrl('/catalogue'),
          description:
            'Turnkey custom PC builds and individual hardware components priced in Indian Rupees (INR).',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: PC_BUILDS.map((b, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(`/builds/${b.id}`),
              name: b.name,
            })),
          },
        },
        buildBreadcrumbSchema(breadcrumbs),
        buildFaqSchema(CATALOGUE_FAQS),
      ],
    };
  }

  if (route.page === 'quote') {
    const build = PC_BUILDS.find((b) => b.id === route.buildId) ?? PC_BUILDS[0];
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', path: '/' },
      { label: 'Catalogue', path: '/catalogue' },
      { label: build.name, path: `/builds/${build.id}` },
    ];
    const faqs = getBuildFaqs(build);
    return {
      title: `${build.name} Custom PC Quote (${formatINR(build.basePriceInr)}) | Gen S`,
      description: `Configure ${build.name} memory, NVMe storage, and quantity in INR. Review the full bill of materials, thermal specs, and request a GST quote in 4 hours.`.slice(0, 160),
      canonicalUrl: absoluteUrl(`/builds/${build.id}`),
      ogType: 'product',
      ogImage: absoluteUrl(build.image),
      robots: 'index, follow',
      schemas: [
        buildProductSchema(build),
        buildBreadcrumbSchema(breadcrumbs),
        buildFaqSchema(faqs),
      ],
    };
  }

  if (route.page === 'performance') {
    const post =
      PERFORMANCE_BLOGS.find((p) => p.id === route.slug) ?? PERFORMANCE_BLOGS[0];
    const canonicalPath = route.isIndex ? '/performance' : `/performance/${post.id}`;
    const breadcrumbs: BreadcrumbItem[] = route.isIndex
      ? [
          { label: 'Home', path: '/' },
          { label: 'Performance', path: '/performance' },
        ]
      : [
          { label: 'Home', path: '/' },
          { label: 'Performance', path: '/performance' },
          { label: post.shortTitle, path: `/performance/${post.id}` },
        ];

    return {
      title: route.isIndex
        ? 'PC Performance Benchmarks & Lab Blogs | Gen S Studio'
        : `${post.shortTitle} Benchmarks | Gen S Studio`,
      description: route.isIndex
        ? 'Measured LLM tokens/sec, Blender Cycles OptiX, DaVinci Resolve 6K renders, 1440p FPS, and UE5 C++ compile benchmarks tested at Indian studio ambients.'
        : post.summary.slice(0, 158),
      canonicalUrl: absoluteUrl(canonicalPath),
      ogType: 'article',
      ogImage: absoluteUrl(post.image),
      robots: 'index, follow',
      schemas: [
        buildArticleSchema(post, canonicalPath),
        buildBreadcrumbSchema(breadcrumbs),
        buildFaqSchema(post.faqs),
      ],
    };
  }

  if (route.page === 'guides') {
    const guide = LAB_GUIDES.find((g) => g.id === route.guideId) ?? LAB_GUIDES[0];
    const canonicalPath = route.isIndex ? '/guides' : `/guides/${guide.id}`;
    const breadcrumbs: BreadcrumbItem[] = route.isIndex
      ? [
          { label: 'Home', path: '/' },
          { label: 'Guides', path: '/guides' },
        ]
      : [
          { label: 'Home', path: '/' },
          { label: 'Guides', path: '/guides' },
          { label: guide.shortTitle, path: `/guides/${guide.id}` },
        ];
    return {
      title: route.isIndex
        ? 'PC Thermal & Acoustics Lab Guides | Gen S Studio'
        : `${guide.shortTitle} Guide | Gen S Studio Lab`,
      description: route.isIndex
        ? 'Read engineering guides on positive-pressure airflow, sub-28 dBA creator acoustics, UPS sizing for AI rigs, and GST CAD fleets tested for Indian summers.'
        : guide.summary.slice(0, 158),
      canonicalUrl: absoluteUrl(canonicalPath),
      ogType: 'article',
      ogImage: absoluteUrl(guide.image),
      robots: 'index, follow',
      schemas: [
        buildArticleSchema(guide, canonicalPath),
        buildBreadcrumbSchema(breadcrumbs),
        buildFaqSchema(guide.faqs),
      ],
    };
  }

  if (route.page === 'inquiry') {
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', path: '/' },
      { label: 'Inquiry', path: '/inquiry' },
    ];
    return {
      title: 'Request a Custom PC Quote in INR | Gen S Studio',
      description:
        'Send your software stack, target INR budget, and delivery city directly to Gen S Studio engineers. Receive a GST-ready PDF quote via Gmail or Messages fast.',
      canonicalUrl: absoluteUrl('/inquiry'),
      ogType: 'website',
      ogImage: absoluteUrl(IMAGES.flagship),
      robots: 'index, follow',
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Direct Inquiry & Custom Quote Hub',
          url: absoluteUrl('/inquiry'),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Custom PC Engineering & Quotation',
          serviceType: 'Custom Workstation Building',
          provider: {
            '@type': 'Organization',
            name: STUDIO_CONTACT.brand,
          },
          areaServed: {
            '@type': 'Country',
            name: 'India',
          },
        },
        buildBreadcrumbSchema(breadcrumbs),
        buildFaqSchema(INQUIRY_FAQS),
      ],
    };
  }

  return {
    title: 'Page Not Found (404) | Gen S Studio',
    description:
      'The requested Gen S Studio page could not be found. Browse custom PC builds, performance benchmarks, lab guides, or request an INR quote.',
    canonicalUrl: absoluteUrl(route.path),
    ogType: 'website',
    ogImage: absoluteUrl(IMAGES.flagship),
    robots: 'noindex, follow',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: '404 Page Not Found',
        url: absoluteUrl(route.path),
      },
    ],
  };
}
