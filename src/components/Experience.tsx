import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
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
            03 / Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Internship timeline
          </h2>
        </motion.div>

        {/* Vertical Timeline (signature section inspired by react-portfolio-template) */}
        <div className="relative pl-6 sm:pl-9">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-indigo-500/70 via-sky-500/40 to-transparent sm:left-[15px]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -12, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative"
              >
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 -left-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--bg-page)] bg-gradient-to-br from-indigo-600 to-sky-500 text-white shadow-md sm:-left-9 sm:h-8 sm:w-8"
                >
                  <Briefcase className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </div>

                <div className="surface-card rounded-3xl p-6 transition-all duration-200 hover:border-[var(--border-strong)] sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        {exp.company}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--accent)] sm:text-[15px]">
                        {exp.role}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono font-medium text-[var(--text-secondary)]">
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2.5 py-1">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                    {exp.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                    {exp.highlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
