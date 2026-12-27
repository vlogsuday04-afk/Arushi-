import { Printer } from 'lucide-react';
import type { Language, PolicyDocument } from '../data/privacyContent';

export type ActiveView = 'privacy' | 'guide';

interface HeaderProps {
  doc: PolicyDocument;
  language: Language;
  activeView: ActiveView;
  scrollProgress: number;
  onNavigatePrivacy: (sectionId: string) => void;
  onNavigateGuide: () => void;
  onPrint: () => void;
}

export function Header({
  doc,
  language,
  activeView,
  scrollProgress,
  onNavigatePrivacy,
  onNavigateGuide,
  onPrint,
}: HeaderProps) {
  const guideNavLabel = language === 'hi' ? 'ऐप गाइड' : 'App Guide';

  return (
    <header className="no-print sticky top-0 z-30 bg-[var(--color-paper)]/95 backdrop-blur-sm border-b border-[var(--color-hairline)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-editorial-serif text-xl font-bold tracking-tight text-[var(--color-ink)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 rounded-sm"
        >
          {doc.brandWordmark}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--color-ink-secondary)]"
        >
          <button
            type="button"
            onClick={() => onNavigatePrivacy('section-1')}
            className={`underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'privacy' ? 'text-[var(--color-ink)]' : 'hover:text-[var(--color-ink)]'
            }`}
          >
            {doc.navLinks.intro}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePrivacy('section-2')}
            className="hover:text-[var(--color-ink)] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {doc.navLinks.features}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePrivacy('section-3')}
            className="hover:text-[var(--color-ink)] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {doc.navLinks.permissions}
          </button>
          <button
            type="button"
            onClick={onNavigateGuide}
            className={`underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'guide'
                ? 'text-[var(--color-accent)] font-semibold underline'
                : 'hover:text-[var(--color-ink)]'
            }`}
          >
            {guideNavLabel}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{doc.printLabel}</span>
        </button>
      </div>

      {/* Subtle reading progress hairline */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[var(--color-accent)] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
