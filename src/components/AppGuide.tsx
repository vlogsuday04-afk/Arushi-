import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Maximize2, RotateCcw, X } from 'lucide-react';
import { GUIDE_CONTENT, GUIDE_DESIGN_IMAGE } from '../data/guideContent';
import type { Language } from '../data/privacyContent';

const STORAGE_KEY = 'aarushi-account-checklist-v1';
const TESTING_STORAGE_KEY = 'aarushi-testing-checklist-v1';
const SECURITY_STORAGE_KEY = 'aarushi-security-checklist-v1';

interface AppGuideProps {
  language: Language;
}

export function AppGuide({ language }: AppGuideProps) {
  const guide = GUIDE_CONTENT[language];
  const [imageError, setImageError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });
  const [completedTestIds, setCompletedTestIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(TESTING_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });
  const [completedSecurityIds, setCompletedSecurityIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(SECURITY_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TESTING_STORAGE_KEY, JSON.stringify(completedTestIds));
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }, [completedTestIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SECURITY_STORAGE_KEY, JSON.stringify(completedSecurityIds));
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }, [completedSecurityIds]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetChecklist = () => {
    setCompletedIds([]);
  };

  const toggleTestCompleted = (id: string) => {
    setCompletedTestIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetTestingChecklist = () => {
    setCompletedTestIds([]);
  };

  const toggleSecurityCompleted = (id: string) => {
    setCompletedSecurityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetSecurityChecklist = () => {
    setCompletedSecurityIds([]);
  };

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPromptId(id);
      window.setTimeout(() => {
        setCopiedPromptId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      setCopiedPromptId(null);
    }
  };

  const completedCount = guide.tools.filter((t) => completedIds.includes(t.id)).length;
  const totalCount = guide.tools.length;
  const progressRatio = totalCount > 0 ? completedCount / totalCount : 0;

  const completedTestCount = guide.testingSteps.filter((s) =>
    completedTestIds.includes(s.id),
  ).length;
  const totalTestCount = guide.testingSteps.length;
  const testingProgressRatio = totalTestCount > 0 ? completedTestCount / totalTestCount : 0;

  const completedSecurityCount = guide.securityItems.filter((item) =>
    completedSecurityIds.includes(item.id),
  ).length;
  const totalSecurityCount = guide.securityItems.length;
  const securityProgressRatio =
    totalSecurityCount > 0 ? completedSecurityCount / totalSecurityCount : 0;

  return (
    <article className="max-w-3xl divide-y divide-[var(--color-hairline)]">
      {/* Section 01: Interface Design Preview */}
      <section id="guide-design" className="pb-12 scroll-mt-24">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="block text-xs font-mono tabular-nums text-[var(--color-ink-muted)] mb-1.5">
              {guide.previewNumber}
            </span>
            <h2 className="font-editorial-serif text-2xl sm:text-[1.65rem] font-semibold text-[var(--color-ink)] leading-snug headline-balance">
              {guide.previewHeading}
            </h2>
          </div>

          {!imageError && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] bg-white border border-[var(--color-hairline)] hover:border-[var(--color-ink)]/30 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{guide.previewExpandLabel}</span>
            </button>
          )}
        </header>

        <figure>
          <div className="bg-[#030916] border border-[var(--color-hairline)] rounded-md overflow-hidden">
            {imageError ? (
              <div className="aspect-[16/10] flex items-center justify-center p-8 text-center text-sm text-cyan-200/80">
                {guide.previewAlt}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-inset"
                aria-label={guide.previewExpandLabel}
              >
                <img
                  src={GUIDE_DESIGN_IMAGE}
                  alt={guide.previewAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-auto block object-contain"
                />
              </button>
            )}
          </div>
          <figcaption className="mt-3 text-xs sm:text-sm text-[var(--color-ink-muted)] leading-relaxed">
            {guide.previewCaption}
          </figcaption>
        </figure>
      </section>

      {/* Section 02: Required Tools */}
      <section id="guide-tools" className="py-12 scroll-mt-24">
        <header className="mb-6">
          <span className="block text-xs font-mono tabular-nums text-[var(--color-ink-muted)] mb-1.5">
            {guide.toolsNumber}
          </span>
          <h2 className="font-editorial-serif text-2xl sm:text-[1.65rem] font-semibold text-[var(--color-ink)] leading-snug headline-balance">
            {guide.toolsHeading}
          </h2>
        </header>

        <div className="overflow-x-auto border-t border-b border-[var(--color-hairline)]">
          <table className="w-full text-left border-collapse text-sm sm:text-[15px]">
            <thead>
              <tr className="border-b border-[var(--color-ink)]/20 text-[var(--color-ink-muted)]">
                <th scope="col" className="py-3 pr-4 font-medium whitespace-nowrap">
                  {guide.toolHeaders.tool}
                </th>
                <th scope="col" className="py-3 px-4 font-medium">
                  {guide.toolHeaders.role}
                </th>
                <th scope="col" className="py-3 pl-4 font-medium text-right whitespace-nowrap">
                  {guide.toolHeaders.action}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-hairline)]">
              {guide.tools.map((tool) => (
                <tr key={tool.id} className="align-middle">
                  <td className="py-4 pr-4 font-semibold text-[var(--color-ink)] whitespace-nowrap">
                    {tool.name}
                  </td>
                  <td className="py-4 px-4 text-[var(--color-ink-secondary)] leading-relaxed">
                    {tool.role}
                  </td>
                  <td className="py-4 pl-4 text-right whitespace-nowrap">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] underline underline-offset-4"
                    >
                      <span>{tool.domain}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 03: Account Setup & Interactive Checklist */}
      <section id="guide-accounts" className="py-12 scroll-mt-24">
        <header className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="block text-xs font-mono tabular-nums text-[var(--color-ink-muted)] mb-1.5">
              {guide.accountsNumber}
            </span>
            <h2 className="font-editorial-serif text-2xl sm:text-[1.65rem] font-semibold text-[var(--color-ink)] leading-snug headline-balance">
              {guide.accountsHeading}
            </h2>
          </div>

          <div className="no-print flex items-center gap-3 text-xs text-[var(--color-ink-muted)] tabular-nums shrink-0">
            <span className="font-medium text-[var(--color-ink)]">
              {guide.checklistProgressLabel(completedCount, totalCount)}
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>{guide.resetChecklistLabel}</span>
              </button>
            )}
          </div>
        </header>

        <p className="text-[15.5px] sm:text-base text-[var(--color-ink-secondary)] leading-[1.85] mb-5">
          {guide.accountsIntro}
        </p>

        {/* Quiet hairline progress meter */}
        <div
          className="no-print h-[3px] w-full bg-[var(--color-paper-subtle)] mb-6 overflow-hidden"
          role="progressbar"
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={totalCount}
        >
          <div
            className="h-full bg-[var(--color-accent)] origin-left transition-transform duration-200 ease-out"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>

        <ul className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
          {guide.tools.map((tool) => {
            const isDone = completedIds.includes(tool.id);
            return (
              <li
                key={tool.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleCompleted(tool.id)}
                    aria-pressed={isDone}
                    aria-label={`${tool.name}: ${isDone ? guide.completedLabel : guide.markCompleteLabel}`}
                    className={`no-print mt-0.5 w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 ${
                      isDone
                        ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white'
                        : 'bg-white border-[var(--color-ink)]/30 hover:border-[var(--color-accent)]'
                    }`}
                  >
                    {isDone && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`text-base font-semibold ${
                          isDone
                            ? 'text-[var(--color-ink-muted)] line-through'
                            : 'text-[var(--color-ink)]'
                        }`}
                      >
                        {tool.name}
                      </span>
                      {isDone && (
                        <span className="no-print text-xs font-medium text-[var(--color-whatsapp)]">
                          · {guide.completedLabel}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-[var(--color-ink-secondary)]">
                      {tool.role}
                    </p>
                  </div>
                </div>

                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
                >
                  <span>{tool.accountLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-sm text-[var(--color-ink-secondary)] leading-[1.8]">
          {guide.freePlanNote}
        </p>
      </section>

      {/* Section 10: App Testing Checklist */}
      <section id="guide-testing" className="py-12 scroll-mt-24">
        <header className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="block text-xs font-mono tabular-nums text-[var(--color-ink-muted)] mb-1.5">
              {guide.testingNumber}
            </span>
            <h2 className="font-editorial-serif text-2xl sm:text-[1.65rem] font-semibold text-[var(--color-ink)] leading-snug headline-balance">
              {guide.testingHeading}
            </h2>
          </div>

          <div className="no-print flex items-center gap-3 text-xs text-[var(--color-ink-muted)] tabular-nums shrink-0">
            <span className="font-medium text-[var(--color-ink)]">
              {guide.testingProgressLabel(completedTestCount, totalTestCount)}
            </span>
            {completedTestCount > 0 && (
              <button
                type="button"
                onClick={resetTestingChecklist}
                className="inline-flex items-center gap-1 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>{guide.resetChecklistLabel}</span>
              </button>
            )}
          </div>
        </header>

        <p className="text-[15.5px] sm:text-base text-[var(--color-ink-secondary)] leading-[1.85] mb-5">
          {guide.testingIntro}
        </p>

        <div
          className="no-print h-[3px] w-full bg-[var(--color-paper-subtle)] mb-6 overflow-hidden"
          role="progressbar"
          aria-valuenow={completedTestCount}
          aria-valuemin={0}
          aria-valuemax={totalTestCount}
        >
          <div
            className="h-full bg-[var(--color-accent)] origin-left transition-transform duration-200 ease-out"
            style={{ transform: `scaleX(${testingProgressRatio})` }}
          />
        </div>

        <ul className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
          {guide.testingSteps.map((step) => {
            const isDone = completedTestIds.includes(step.id);
            const isCopied = copiedPromptId === step.id;
            return (
              <li
                key={step.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleTestCompleted(step.id)}
                    aria-pressed={isDone}
                    aria-label={`${step.text}: ${isDone ? guide.completedLabel : guide.markCompleteLabel}`}
                    className={`no-print mt-0.5 w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 ${
                      isDone
                        ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white'
                        : 'bg-white border-[var(--color-ink)]/30 hover:border-[var(--color-accent)]'
                    }`}
                  >
                    {isDone && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>

                  <span
                    className={`text-[15.5px] leading-relaxed ${
                      isDone
                        ? 'text-[var(--color-ink-muted)] line-through'
                        : 'text-[var(--color-ink)]'
                    }`}
                  >
                    {step.text}
                  </span>
                </div>

                {step.prompt && (
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(step.id, step.prompt!)}
                    className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] bg-white border border-[var(--color-hairline)] hover:border-[var(--color-ink)]/30 rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--color-whatsapp)]" aria-hidden="true" />
                        <span>{guide.promptCopiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{guide.copyPromptLabel}</span>
                      </>
                    )}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-sm text-[var(--color-ink-secondary)] leading-[1.8]">
          {guide.testingNote}
        </p>
      </section>

      {/* Troubleshooting */}
      <section id="guide-troubleshooting" className="py-12 scroll-mt-24">
        <header className="mb-6">
          <span className="block text-xs font-mono tabular-nums text-[var(--color-ink-muted)] mb-1.5">
            {guide.troubleshootingNumber}
          </span>
          <h2 className="font-editorial-serif text-2xl sm:text-[1.65rem] font-semibold text-[var(--color-ink)] leading-snug headline-balance">
            {guide.troubleshootingHeading}
          </h2>
        </header>

        <div className="overflow-x-auto border-t border-b border-[var(--color-hairline)]">
          <table className="w-full text-left border-collapse text-sm sm:text-[15px]">
            <thead>
              <tr className="border-b border-[var(--color-ink)]/20 text-[var(--color-ink-muted)]">
                <th scope="col" className="py-3 pr-4 font-medium whitespace-nowrap">
                  {guide.troubleshootingHeaders.issue}
                </th>
                <th scope="col" className="py-3 pl-4 font-medium">
                  {guide.troubleshootingHeaders.solution}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-hairline)]">
              {guide.troubleshootingRows.map((row) => (
                <tr key={row.issue} className="align-top">
                  <td className="py-3.5 pr-4 font-medium text-[var(--color-ink)]">
                    {row.issue}
                  </td>
                  <td className="py-3.5 pl-4 text-[var(--color-ink-secondary)] leading-relaxed">
                    {row.solution}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 13: Security & Cost Checklist */}
      <section id="guide-security" className="py-12 scroll-mt-24">
        <header className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="block text-xs font-mono tabular-nums text-[var(--color-ink-muted)] mb-1.5">
              {guide.securityNumber}
            </span>
            <h2 className="font-editorial-serif text-2xl sm:text-[1.65rem] font-semibold text-[var(--color-ink)] leading-snug headline-balance">
              {guide.securityHeading}
            </h2>
          </div>

          <div className="no-print flex items-center gap-3 text-xs text-[var(--color-ink-muted)] tabular-nums shrink-0">
            <span className="font-medium text-[var(--color-ink)]">
              {guide.securityProgressLabel(completedSecurityCount, totalSecurityCount)}
            </span>
            {completedSecurityCount > 0 && (
              <button
                type="button"
                onClick={resetSecurityChecklist}
                className="inline-flex items-center gap-1 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>{guide.resetChecklistLabel}</span>
              </button>
            )}
          </div>
        </header>

        <div
          className="no-print h-[3px] w-full bg-[var(--color-paper-subtle)] mb-6 overflow-hidden"
          role="progressbar"
          aria-valuenow={completedSecurityCount}
          aria-valuemin={0}
          aria-valuemax={totalSecurityCount}
        >
          <div
            className="h-full bg-[var(--color-accent)] origin-left transition-transform duration-200 ease-out"
            style={{ transform: `scaleX(${securityProgressRatio})` }}
          />
        </div>

        <ul className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
          {guide.securityItems.map((item) => {
            const isDone = completedSecurityIds.includes(item.id);
            return (
              <li key={item.id} className="py-4 flex items-start gap-3.5">
                <button
                  type="button"
                  onClick={() => toggleSecurityCompleted(item.id)}
                  aria-pressed={isDone}
                  aria-label={`${item.text}: ${isDone ? guide.completedLabel : guide.markCompleteLabel}`}
                  className={`no-print mt-0.5 w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 ${
                    isDone
                      ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white'
                      : 'bg-white border-[var(--color-ink)]/30 hover:border-[var(--color-accent)]'
                  }`}
                >
                  {isDone && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                </button>
                <span
                  className={`text-[15.5px] leading-relaxed ${
                    isDone
                      ? 'text-[var(--color-ink-muted)] line-through'
                      : 'text-[var(--color-ink)]'
                  }`}
                >
                  {item.text}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Final Recommendation & Suggested Features */}
      <section id="guide-advice" className="py-12 scroll-mt-24">
        <header className="mb-4">
          <span className="block text-xs font-mono tabular-nums text-[var(--color-ink-muted)] mb-1.5">
            {guide.adviceNumber}
          </span>
          <h2 className="font-editorial-serif text-2xl sm:text-[1.65rem] font-semibold text-[var(--color-ink)] leading-snug headline-balance">
            {guide.adviceHeading}
          </h2>
        </header>

        <p className="text-[15.5px] sm:text-base text-[var(--color-ink-secondary)] leading-[1.85] max-w-2xl">
          {guide.adviceBody}
        </p>

        <p className="mt-6 text-sm font-semibold text-[var(--color-ink)]">
          {guide.adviceListIntro}
        </p>

        <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-[var(--color-hairline)]">
          {guide.adviceFeatures.map((feature, index) => (
            <li
              key={feature}
              className="py-3.5 border-b border-[var(--color-hairline)] flex items-baseline gap-3 text-[15px] text-[var(--color-ink-secondary)] leading-relaxed"
            >
              <span className="text-xs font-mono tabular-nums text-[var(--color-accent)] shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-[var(--color-ink)]">{feature}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Full-size Design Preview Lightbox */}
      {lightboxOpen && !imageError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={guide.previewHeading}
          onClick={() => setLightboxOpen(false)}
          className="no-print fixed inset-0 z-50 bg-black/90 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={guide.previewCloseLabel}
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>{guide.previewCloseLabel}</span>
          </button>
          <img
            src={GUIDE_DESIGN_IMAGE}
            alt={guide.previewAlt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] w-auto h-auto rounded-md border border-white/15 object-contain"
          />
        </div>
      )}
    </article>
  );
}
