import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import type { PolicyDocument } from '../data/privacyContent';

interface ContactBlockProps {
  doc: PolicyDocument;
  emailCopied: boolean;
  onCopyEmail: () => void;
}

export function ContactBlock({ doc, emailCopied, onCopyEmail }: ContactBlockProps) {
  const { contact } = doc;

  return (
    <div className="mt-6">
      <dl className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
        <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
          <dt className="text-sm font-medium text-[var(--color-ink-muted)]">
            {contact.appNameLabel}
          </dt>
          <dd className="mt-1 sm:mt-0 sm:col-span-2 text-base font-medium text-[var(--color-ink)]">
            {contact.appNameValue}
          </dd>
        </div>

        <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
          <dt className="text-sm font-medium text-[var(--color-ink-muted)]">
            {contact.developerLabel}
          </dt>
          <dd className="mt-1 sm:mt-0 sm:col-span-2 text-base text-[var(--color-ink)]">
            {contact.developerValue}
          </dd>
        </div>

        <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6 items-start">
          <dt className="text-sm font-medium text-[var(--color-ink-muted)]">
            {contact.emailLabel}
          </dt>
          <dd className="mt-1 sm:mt-0 sm:col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={`mailto:${contact.emailValue}`}
              className="inline-flex items-center gap-2 text-base font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] underline underline-offset-4 break-all"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{contact.emailValue}</span>
            </a>
            <button
              type="button"
              onClick={onCopyEmail}
              className="no-print inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] border border-[var(--color-hairline)] hover:border-[var(--color-ink)]/30 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label={doc.copyEmailLabel}
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--color-whatsapp)]" aria-hidden="true" />
                  <span>{doc.emailCopiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{doc.copyEmailLabel}</span>
                </>
              )}
            </button>
          </dd>
        </div>

        <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
          <dt className="text-sm font-medium text-[var(--color-ink-muted)]">
            {contact.phoneLabel}
          </dt>
          <dd className="mt-1 sm:mt-0 sm:col-span-2 text-sm text-[var(--color-ink-secondary)] leading-relaxed">
            {contact.phoneValue}
          </dd>
        </div>

        <div className="py-5 sm:grid sm:grid-cols-3 sm:gap-6 items-start">
          <dt className="text-sm font-medium text-[var(--color-ink-muted)]">
            {contact.whatsappLabel}
          </dt>
          <dd className="mt-2 sm:mt-0 sm:col-span-2 space-y-2.5">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[var(--color-whatsapp)] hover:bg-[var(--color-whatsapp-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-whatsapp)] focus-visible:ring-offset-2"
            >
              <span>{contact.whatsappButtonLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <p className="text-xs text-[var(--color-ink-muted)] break-all font-mono">
              {contact.whatsappUrl}
            </p>
          </dd>
        </div>
      </dl>

      <p className="mt-4 text-sm text-[var(--color-ink-secondary)]">
        {contact.supportNote}
      </p>
    </div>
  );
}
