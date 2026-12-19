import { motion } from 'framer-motion';
import { Compass, Cpu, Languages, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const pillarIcons = [Cpu, Sparkles, Compass];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            01 / About
          </p>
          <h2
            id="about-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Engineering intelligent software with clarity
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="surface-card relative overflow-hidden rounded-3xl p-2.5">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--bg-subtle)]">
                <img
                  src={PROFILE.aboutPhoto}
                  alt="Vishal J in formal attire"
                  width={720}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between px-2.5 pt-3.5 pb-1.5">
                <div>
                  <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{PROFILE.location}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                  <Languages className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {PROFILE.languages.join(' · ')}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Career Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PROFILE.focusPillars.map((pillar, index) => {
                const Icon = pillarIcons[index] ?? Cpu;
                return (
                  <div
                    key={pillar.title}
                    className="surface-card rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
