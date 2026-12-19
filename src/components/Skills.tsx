import { motion } from 'framer-motion';
import { BrainCircuit, Code2, TerminalSquare } from 'lucide-react';
import { CORE_SKILLS, SKILL_GROUPS, SOFT_SKILLS } from '../data/portfolio';

const iconMap = {
  brain: BrainCircuit,
  code: Code2,
  terminal: TerminalSquare,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              02 / Skills &amp; Expertise
            </p>
            <h2
              id="skills-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Technical toolkit
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Spanning machine learning, deep learning, NLP, generative AI, computer vision, and full-stack web engineering.
          </p>
        </motion.div>

        {/* Three-pillar expertise cards (inspired by react-portfolio-template) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = iconMap[group.icon];
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="surface-card flex flex-col rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[var(--text-primary)]">
                  {group.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {group.subtitle}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Complete core skills & soft skills strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="surface-card mt-8 grid grid-cols-1 gap-6 rounded-3xl p-6 md:grid-cols-12 md:items-center"
        >
          <div className="md:col-span-8">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Core Technologies
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {CORE_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-5 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Soft Skills
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {SOFT_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--accent)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
