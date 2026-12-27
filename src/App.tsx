import { useEffect, useMemo, useState } from 'react';
import { ArrowUp, Check, ChevronDown, ChevronUp, Link2, Search, X } from 'lucide-react';
import { AppGuide } from './components/AppGuide';
import { ContactBlock } from './components/ContactBlock';
import { Header, type ActiveView } from './components/Header';
import { PermissionMatrix } from './components/PermissionMatrix';
import { GUIDE_CONTENT } from './data/guideContent';
import { POLICY_CONTENT, type Language, type PolicySection } from './data/privacyContent';

function sectionMatchesQuery(section: PolicySection, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  if (section.title.toLowerCase().includes(q)) return true;
  if (section.number.toLowerCase().includes(q)) return true;
  if (section.paragraphs.some((p) => p.toLowerCase().includes(q))) return true;
  if (section.bullets?.some((b) => b.toLowerCase().includes(q))) return true;
  if (section.footerNote?.toLowerCase().includes(q)) return true;
  if (
    section.features?.some(
      (f) => f.title.toLowerCase().includes(q) || f.description.toLowerCase().includes(q),
    )
  ) {
    return true;
  }

  return false;
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#privacy') {
      return 'privacy';
    }
    return 'guide';
  });
  const [language, setLanguage] = useState<Language>('hi');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionId, setActiveSectionId] = useState('section-1');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const doc = POLICY_CONTENT[language];
  const guide = GUIDE_CONTENT[language];

  const filteredSections = useMemo(
    () => doc.sections.filter((section) => sectionMatchesQuery(section, searchQuery)),
    [doc.sections, searchQuery],
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#privacy' || hash.startsWith('#section-')) {
        setActiveView('privacy');
      } else if (hash === '#guide' || hash.startsWith('#guide-')) {
        setActiveView('guide');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionElements = doc.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0,
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [doc.sections, filteredSections]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      setLinkCopied(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(doc.contact.emailValue);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const scrollToSection = (id: string) => {
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const switchView = (nextView: ActiveView) => {
    setActiveView(nextView);
    setMobileTocOpen(false);
    const nextHash = nextView === 'guide' ? '#guide' : '#privacy';
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPrivacySection = (sectionId: string) => {
    if (activeView !== 'privacy') {
      setActiveView('privacy');
      window.history.replaceState(null, '', `#${sectionId}`);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    scrollToSection(sectionId);
  };

  const hasSearch = searchQuery.trim().length > 0;
  const viewLabels = {
    privacy: language === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy',
    guide: language === 'hi' ? 'ऐप गाइड' : 'App Guide',
  };

  return (
    <div id="top" className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header
        doc={doc}
        language={language}
        activeView={activeView}
        scrollProgress={scrollProgress}
        onNavigatePrivacy={navigateToPrivacySection}
        onNavigateGuide={() => switchView('guide')}
        onPrint={handlePrint}
      />

      <main className="print-full-width max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
        {/* Editorial Masthead */}
        <div className="pb-8 sm:pb-10 border-b border-[var(--color-hairline)]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[var(--color-ink-muted)] mb-4">
            <span className="font-medium text-[var(--color-ink-secondary)]">
              {activeView === 'privacy' ? doc.docLabel : guide.docLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {doc.metaUpdatedLabel}: {doc.metaUpdatedValue}
            </span>
            <span aria-hidden="true">·</span>
            <span>{doc.metaPlatformValue}</span>
          </div>

          <h1 className="font-editorial-serif headline-balance text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-ink)] leading-[1.2]">
            {activeView === 'privacy' ? doc.pageTitle : guide.pageTitle}
          </h1>

          <p className="mt-3 text-lg sm:text-xl text-[var(--color-ink-secondary)] font-normal leading-relaxed max-w-3xl">
            {activeView === 'privacy' ? doc.appSubtitle : guide.subtitle}
          </p>

          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            {doc.metaDeveloperLabel}:{' '}
            <span className="text-[var(--color-ink)] font-medium">{doc.metaDeveloperValue}</span>
          </p>

          {/* Document Utility Toolbar: View switcher, Language toggle, search, copy link */}
          <div className="no-print mt-8 pt-6 border-t border-[var(--color-hairline)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* View segmented control */}
              <div
                role="tablist"
                aria-label="Document section"
                className="inline-flex items-center p-1 bg-[var(--color-paper-subtle)] rounded-md border border-[var(--color-hairline)] shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeView === 'privacy'}
                  onClick={() => switchView('privacy')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'privacy'
                      ? 'bg-white text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {viewLabels.privacy}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeView === 'guide'}
                  onClick={() => switchView('guide')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'guide'
                      ? 'bg-white text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {viewLabels.guide}
                </button>
              </div>

              {/* Language segmented control */}
              <div
                role="group"
                aria-label="Language"
                className="inline-flex items-center p-1 bg-[var(--color-paper-subtle)] rounded-md border border-[var(--color-hairline)] shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'hi'
                      ? 'bg-white text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  हिन्दी
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'en'
                      ? 'bg-white text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="flex flex-1 lg:flex-initial items-center gap-3 w-full lg:w-auto">
              {activeView === 'privacy' && (
                <div className="relative flex-1 lg:w-72">
                  <Search
                    className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={doc.searchPlaceholder}
                    aria-label={doc.searchPlaceholder}
                    className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-[var(--color-hairline)] rounded-md text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/25 focus:border-[var(--color-accent)] transition-colors"
                  />
                  {hasSearch && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={doc.clearSearchLabel}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] bg-white border border-[var(--color-hairline)] hover:border-[var(--color-ink)]/30 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--color-whatsapp)]" aria-hidden="true" />
                    <span>{doc.copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{doc.copyLinkLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {activeView === 'privacy' && hasSearch && (
            <p className="no-print mt-3 text-xs text-[var(--color-ink-muted)] tabular-nums">
              {doc.resultsCountLabel(filteredSections.length)}
            </p>
          )}
        </div>

        {activeView === 'guide' ? (
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
            <aside className="no-print hidden lg:block sticky top-24">
              <nav aria-label={doc.tocHeading}>
                <h2 className="text-xs font-semibold text-[var(--color-ink-muted)] tracking-wide mb-4">
                  {doc.tocHeading}
                </h2>
                <ol className="space-y-1 border-t border-[var(--color-hairline)] pt-3">
                  <li>
                    <a
                      href="#guide-design"
                      className="flex items-baseline gap-2.5 py-1.5 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors leading-snug"
                    >
                      <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                        {guide.previewNumber}
                      </span>
                      <span className="truncate">{guide.previewHeading}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#guide-tools"
                      className="flex items-baseline gap-2.5 py-1.5 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors leading-snug"
                    >
                      <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                        {guide.toolsNumber}
                      </span>
                      <span className="truncate">{guide.toolsHeading}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#guide-accounts"
                      className="flex items-baseline gap-2.5 py-1.5 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors leading-snug"
                    >
                      <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                        {guide.accountsNumber}
                      </span>
                      <span className="truncate">{guide.accountsHeading}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#guide-testing"
                      className="flex items-baseline gap-2.5 py-1.5 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors leading-snug"
                    >
                      <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                        {guide.testingNumber}
                      </span>
                      <span className="truncate">{guide.testingHeading}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#guide-troubleshooting"
                      className="flex items-baseline gap-2.5 py-1.5 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors leading-snug"
                    >
                      <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                        {guide.troubleshootingNumber}
                      </span>
                      <span className="truncate">{guide.troubleshootingHeading}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#guide-security"
                      className="flex items-baseline gap-2.5 py-1.5 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors leading-snug"
                    >
                      <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                        {guide.securityNumber}
                      </span>
                      <span className="truncate">{guide.securityHeading}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#guide-advice"
                      className="flex items-baseline gap-2.5 py-1.5 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors leading-snug"
                    >
                      <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                        {guide.adviceNumber}
                      </span>
                      <span className="truncate">{guide.adviceHeading}</span>
                    </a>
                  </li>
                </ol>
              </nav>

              <div className="mt-8 pt-6 border-t border-[var(--color-hairline)] space-y-2.5 text-xs text-[var(--color-ink-secondary)]">
                <p className="font-semibold text-[var(--color-ink)]">{viewLabels.privacy}</p>
                <p>
                  <button
                    type="button"
                    onClick={() => switchView('privacy')}
                    className="text-[var(--color-accent)] hover:underline cursor-pointer text-left"
                  >
                    {language === 'hi'
                      ? 'आरुसी की पूरी गोपनीयता नीति पढ़ें →'
                      : 'Read the full Aarushi Privacy Policy →'}
                  </button>
                </p>
              </div>
            </aside>

            <div>
              <AppGuide language={language} />
              <footer className="max-w-3xl mt-4 pt-8 border-t border-[var(--color-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--color-ink-muted)]">
                <p>{doc.closing.copyright}</p>
                <button
                  type="button"
                  onClick={() => switchView('privacy')}
                  className="no-print text-[var(--color-accent)] hover:underline font-medium whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
                >
                  {language === 'hi' ? 'गोपनीयता नीति देखें' : 'View Privacy Policy'}
                </button>
              </footer>
            </div>
          </div>
        ) : (
          <>
        {/* Mobile Table of Contents Accordion */}
        <div className="no-print lg:hidden border-b border-[var(--color-hairline)] py-3">
          <button
            type="button"
            onClick={() => setMobileTocOpen((prev) => !prev)}
            aria-expanded={mobileTocOpen}
            className="w-full flex items-center justify-between py-2 text-sm font-medium text-[var(--color-ink)] cursor-pointer"
          >
            <span>{doc.tocHeading}</span>
            {mobileTocOpen ? (
              <ChevronUp className="w-4 h-4 text-[var(--color-ink-muted)]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[var(--color-ink-muted)]" aria-hidden="true" />
            )}
          </button>
          {mobileTocOpen && (
            <nav aria-label={doc.tocHeading} className="pb-3 pt-1">
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left py-1.5 text-sm flex items-baseline gap-2.5 cursor-pointer transition-colors ${
                        activeSectionId === section.id
                          ? 'text-[var(--color-accent)] font-medium'
                          : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                        {section.number}.
                      </span>
                      <span>{section.shortLabel}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>

        {/* Main Asymmetric Two-Column Reading Canvas */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
          {/* Left Sticky Table of Contents (Desktop) */}
          <aside className="no-print hidden lg:block sticky top-24">
            <nav aria-label={doc.tocHeading}>
              <h2 className="text-xs font-semibold text-[var(--color-ink-muted)] tracking-wide mb-4">
                {doc.tocHeading}
              </h2>
              <ol className="space-y-1 border-t border-[var(--color-hairline)] pt-3">
                {doc.sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  const isVisible = !hasSearch || filteredSections.some((f) => f.id === section.id);
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`flex items-baseline gap-2.5 py-1.5 text-sm transition-colors leading-snug ${
                          !isVisible
                            ? 'text-[var(--color-ink-muted)]/50'
                            : isActive
                              ? 'text-[var(--color-accent)] font-semibold'
                              : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        <span className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                          {section.number}
                        </span>
                        <span className="truncate">{section.shortLabel}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className="mt-8 pt-6 border-t border-[var(--color-hairline)] space-y-2.5 text-xs text-[var(--color-ink-secondary)]">
              <p className="font-semibold text-[var(--color-ink)]">{doc.summaryHeading}</p>
              <p>
                <span className="text-[var(--color-ink-muted)]">{doc.metaDeveloperLabel}: </span>
                <span className="text-[var(--color-ink)]">{doc.metaDeveloperValue}</span>
              </p>
              <p className="tabular-nums">
                <span className="text-[var(--color-ink-muted)]">{doc.metaUpdatedLabel}: </span>
                <span className="text-[var(--color-ink)]">{doc.metaUpdatedValue}</span>
              </p>
              <p>
                <a
                  href={`mailto:${doc.contact.emailValue}`}
                  className="text-[var(--color-accent)] hover:underline break-all"
                >
                  {doc.contact.emailValue}
                </a>
              </p>
            </div>
          </aside>

          {/* Right Main Reading Column */}
          <article className="max-w-3xl min-w-0">
            {filteredSections.length === 0 ? (
              <div className="py-16 text-center border-t border-b border-[var(--color-hairline)]">
                <h2 className="font-editorial-serif text-xl font-semibold text-[var(--color-ink)]">
                  {doc.noResultsTitle}
                </h2>
                <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">{doc.noResultsBody}</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-5 px-4 py-2 text-xs font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-md transition-colors cursor-pointer"
                >
                  {doc.clearSearchLabel}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--color-hairline)]">
                {filteredSections.map((section, idx) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className={`scroll-mt-24 ${idx === 0 ? 'pb-10' : 'py-10'}`}
                  >
                    <header className="mb-4">
                      <span className="block text-xs font-mono tabular-nums text-[var(--color-ink-muted)] mb-1.5">
                        {section.number}
                      </span>
                      <h2 className="font-editorial-serif text-2xl sm:text-[1.65rem] font-semibold text-[var(--color-ink)] leading-snug headline-balance">
                        {section.title}
                      </h2>
                    </header>

                    <div className="space-y-4 text-[15.5px] sm:text-base text-[var(--color-ink-secondary)] leading-[1.85]">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Section 2: Clean 2-column hairline-divided feature index */}
                    {section.features && (
                      <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-[var(--color-hairline)]">
                        {section.features.map((feature) => (
                          <div
                            key={feature.title}
                            className="py-4 border-b border-[var(--color-hairline)]"
                          >
                            <dt className="text-sm font-semibold text-[var(--color-ink)]">
                              {feature.title}
                            </dt>
                            <dd className="mt-1 text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                              {feature.description}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {/* Bulleted rights / support items */}
                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5 text-[15.5px] sm:text-base text-[var(--color-ink-secondary)] leading-[1.75] list-disc pl-6 marker:text-[var(--color-accent)]">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {section.footerNote && (
                      <p className="mt-5 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                        {section.footerNote}
                      </p>
                    )}

                    {/* Insert clean permissions summary table after Section 5 */}
                    {section.id === 'section-5' && !hasSearch && <PermissionMatrix doc={doc} />}

                    {/* Subtle external apps text list under Section 6 */}
                    {section.id === 'section-6' && (
                      <div className="mt-5 pt-4 border-t border-[var(--color-hairline)] flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--color-ink-muted)]">
                        <span className="font-medium text-[var(--color-ink-secondary)]">
                          {doc.externalNoticeLabel}:
                        </span>
                        {doc.externalApps.map((appName, appIdx) => (
                          <span key={appName} className="inline-flex items-center gap-3">
                            <span className="text-[var(--color-ink)]">{appName}</span>
                            {appIdx < doc.externalApps.length - 1 && (
                              <span aria-hidden="true">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Developer Contact details block in Section 12 */}
                    {section.id === 'section-12' && (
                      <ContactBlock
                        doc={doc}
                        emailCopied={emailCopied}
                        onCopyEmail={handleCopyEmail}
                      />
                    )}
                  </section>
                ))}
              </div>
            )}

            {/* Editorial Closing Note */}
            <footer className="mt-6 pt-10 border-t border-[var(--color-ink)]/20">
              <h2 className="font-editorial-serif text-xl sm:text-2xl font-semibold text-[var(--color-ink)]">
                {doc.closing.heading}
              </h2>
              <p className="mt-3 text-base text-[var(--color-ink-secondary)] leading-[1.85] max-w-2xl">
                {doc.closing.body}
              </p>
              <p className="mt-5 font-editorial-serif text-lg sm:text-xl text-[var(--color-accent)] font-medium">
                {doc.closing.tagline}
              </p>

              <div className="mt-10 pt-6 border-t border-[var(--color-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--color-ink-muted)]">
                <p>{doc.closing.copyright}</p>
                <a
                  href="#top"
                  className="no-print inline-flex items-center gap-1.5 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] font-medium whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{doc.backToTopLabel}</span>
                </a>
              </div>
            </footer>
          </article>
        </div>
          </>
        )}
      </main>
    </div>
  );
}
