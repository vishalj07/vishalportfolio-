import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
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
            05 / Education
          </p>
          <h2
            id="education-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Academic background
          </h2>
        </motion.div>

        <div className="space-y-6">
          {EDUCATION.map((edu) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl"
              />

              <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 text-white shadow-md">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[var(--accent)] sm:text-base">
                      {edu.degree} — {edu.field}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono font-medium text-[var(--text-secondary)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {edu.location}
                  </span>
                </div>
              </div>

              <p className="relative mt-5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {edu.description}
              </p>

              <div className="relative mt-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Key Focus Areas
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
