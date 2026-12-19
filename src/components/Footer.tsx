import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-bold text-[var(--text-primary)]">
            {PROFILE.name}{' '}
            <span className="font-normal text-[var(--text-muted)]">
              · {PROFILE.role}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            © {year} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="hidden items-center gap-5 md:flex">
          {NAV_ITEMS.slice(0, 4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn (placeholder)"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
