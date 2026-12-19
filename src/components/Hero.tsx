import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[min(100svh,880px)] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Background texture + subtle glow */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] h-80 w-80 rounded-full bg-indigo-500/15 blur-[110px] dark:bg-indigo-500/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[5%] h-72 w-72 rounded-full bg-sky-500/12 blur-[100px] dark:bg-sky-400/12"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex min-w-0 flex-col items-start lg:order-1 lg:col-span-7"
        >
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-xs">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="truncate">Open to AI/ML &amp; Full Stack Opportunities</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem]">
            Hi, I&apos;m{' '}
            <span className="text-gradient">{PROFILE.name}</span>
          </h1>

          <p className="mt-3 font-display text-lg font-semibold text-[var(--text-secondary)] sm:text-xl lg:text-2xl">
            {PROFILE.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-[17px]">
            {PROFILE.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="hidden opacity-40 sm:inline">•</span>
            <span>B.E. AI &amp; ML, DMI College of Engineering</span>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-indigo-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Vishal_J_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <span className="mr-1 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Connect
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub (@vishalj07)"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile (placeholder link)"
              title="LinkedIn (replace placeholder URL in src/data/portfolio.ts)"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email to Vishal J"
              title={PROFILE.email}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Mail className="h-[18px] w-[18px]" />
            </a>
          </div>
        </motion.div>

        {/* Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex min-w-0 justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative">
            {/* Soft halo behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-indigo-600/35 via-sky-500/25 to-indigo-400/20 blur-xl dark:from-indigo-500/35 dark:via-sky-400/25"
            />
            <div className="relative h-60 w-60 overflow-hidden rounded-[2rem] border border-white/20 bg-[var(--bg-elevated)] p-1.5 shadow-2xl sm:h-72 sm:w-72 lg:h-[21.5rem] lg:w-[21.5rem]">
              <img
                src={PROFILE.heroPhoto}
                alt="Portrait of Vishal J, AI/ML Engineer and Full Stack Developer"
                width={800}
                height={800}
                loading="eager"
                decoding="async"
                className="h-full w-full rounded-[1.6rem] object-cover object-top"
              />
            </div>

            {/* Clean minimal floating pill */}
            <div className="surface-card absolute -bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-2xl px-4 py-2 text-xs font-medium text-[var(--text-primary)] lg:-left-6 lg:translate-x-0">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              <span className="font-mono">AI/ML • GenAI • React</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
