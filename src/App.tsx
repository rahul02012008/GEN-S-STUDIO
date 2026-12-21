import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SeoHead } from './components/SeoHead';
import { HomeView } from './components/HomeView';
import { CatalogueView } from './components/CatalogueView';
import { BuildDetailView } from './components/BuildDetailView';
import { PerformanceView } from './components/PerformanceView';
import { GuidesView } from './components/GuidesView';
import { InquiryDraft, InquiryView } from './components/InquiryView';
import { NotFoundView } from './components/NotFoundView';
import {
  BUDGET_OPTIONS,
  HARDWARE_PARTS,
  WORKLOAD_OPTIONS,
} from './data/studioData';
import { AppRoute, getRoutePath, parseRoute } from './seo/seoConfig';

const STORAGE_KEY_PARTS = 'gens_selected_parts_v1';
const STORAGE_KEY_INQUIRY = 'gens_inquiry_draft_v1';

function resolveInitialRoute(): AppRoute {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  if (hash && window.location.pathname === '/') {
    if (hash === 'workflows') return { page: 'workflows', path: '/' };
    if (hash === 'catalogue') return { page: 'catalogue', path: '/catalogue' };
    if (hash === 'quote') return parseRoute('/quote');
    if (hash === 'performance') return parseRoute('/performance');
    if (hash === 'guides') return parseRoute('/guides');
    if (hash === 'inquiry') return { page: 'inquiry', path: '/inquiry' };
  }
  return parseRoute(window.location.pathname);
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveInitialRoute());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [selectedPartIds, setSelectedPartIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_PARTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return HARDWARE_PARTS.filter((p) => p.defaultChecked).map((p) => p.id);
  });

  const [inquiryDraft, setInquiryDraft] = useState<InquiryDraft>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_INQUIRY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.workload === 'string') return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return {
      workload: WORKLOAD_OPTIONS[0],
      budget: BUDGET_OPTIONS[0],
      notes: '',
    };
  });

  useEffect(() => {
    if (window.location.hash && window.location.pathname === '/' && route.page !== 'notfound') {
      window.history.replaceState(null, '', route.path);
    }
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PARTS, JSON.stringify(selectedPartIds));
    } catch {
      // ignore storage errors
    }
  }, [selectedPartIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_INQUIRY, JSON.stringify(inquiryDraft));
    } catch {
      // ignore storage errors
    }
  }, [inquiryDraft]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigatePath = useCallback((path: string) => {
    const nextRoute = parseRoute(path);
    setRoute(nextRoute);
    if (window.location.pathname !== nextRoute.path || window.location.hash) {
      window.history.pushState(null, '', nextRoute.path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBuild = useCallback(
    (buildId: string) => {
      navigatePath(getRoutePath('quote', buildId));
    },
    [navigatePath]
  );

  const handleSelectPerformance = useCallback(
    (slug: string) => {
      navigatePath(getRoutePath('performance', slug));
    },
    [navigatePath]
  );

  const handleSelectGuide = useCallback(
    (guideId: string) => {
      navigatePath(getRoutePath('guides', guideId));
    },
    [navigatePath]
  );

  const handleTogglePart = useCallback((partId: string) => {
    setSelectedPartIds((prev) =>
      prev.includes(partId) ? prev.filter((id) => id !== partId) : [...prev, partId]
    );
  }, []);

  const handleClearParts = useCallback(() => {
    setSelectedPartIds([]);
    setToastMessage('Parts selection cleared');
  }, []);

  const handleCopyText = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage(label);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setToastMessage(label);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-sand text-ink font-sans">
      <SeoHead route={route} />
      <Header activePage={route.page} onNavigatePath={navigatePath} />

      {route.page === 'workflows' && (
        <HomeView
          onNavigatePath={navigatePath}
          onSelectBuild={handleSelectBuild}
          onSelectGuide={handleSelectGuide}
        />
      )}

      {route.page === 'catalogue' && (
        <CatalogueView
          selectedPartIds={selectedPartIds}
          onTogglePart={handleTogglePart}
          onClearParts={handleClearParts}
          onSelectBuild={handleSelectBuild}
          onNavigatePath={navigatePath}
          onCopyText={handleCopyText}
        />
      )}

      {route.page === 'quote' && (
        <BuildDetailView
          selectedBuildId={route.buildId}
          onSelectBuild={handleSelectBuild}
          onNavigatePath={navigatePath}
          onCopyText={handleCopyText}
        />
      )}

      {route.page === 'performance' && (
        <PerformanceView
          selectedSlug={route.slug}
          isIndex={route.isIndex}
          onSelectArticle={handleSelectPerformance}
          onSelectBuild={handleSelectBuild}
          onNavigatePath={navigatePath}
        />
      )}

      {route.page === 'guides' && (
        <GuidesView
          selectedGuideId={route.guideId}
          isIndex={route.isIndex}
          onSelectGuide={handleSelectGuide}
          onNavigatePath={navigatePath}
        />
      )}

      {route.page === 'inquiry' && (
        <InquiryView
          draft={inquiryDraft}
          onChangeDraft={setInquiryDraft}
          onNavigatePath={navigatePath}
          onCopyText={handleCopyText}
        />
      )}

      {route.page === 'notfound' && (
        <NotFoundView missingPath={route.path} onNavigatePath={navigatePath} />
      )}

      <Footer onNavigatePath={navigatePath} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-volt border-2 border-volt text-xs font-bold shadow-lg whitespace-nowrap"
        >
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
