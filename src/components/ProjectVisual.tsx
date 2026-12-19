import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
}

export function ProjectVisual({ type }: ProjectVisualProps) {
  switch (type) {
    case 'botnet':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-5">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(129,140,248,0.6) 1px, transparent 0)',
              backgroundSize: '20px 20px',
            }}
          />
          <svg
            viewBox="0 0 280 120"
            className="relative z-10 h-full w-full max-w-[260px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Network links */}
            <path d="M52 34L140 60M52 86L140 60M228 34L140 60M228 86L140 60M140 18L140 60M140 102L140 60" stroke="#6366F1" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Peripheral nodes */}
            <circle cx="52" cy="34" r="10" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="52" cy="86" r="10" fill="#1E293B" stroke="#F43F5E" strokeWidth="2" />
            <circle cx="228" cy="34" r="10" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="228" cy="86" r="10" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="140" cy="18" r="8" fill="#1E293B" stroke="#818CF8" strokeWidth="2" />
            <circle cx="140" cy="102" r="8" fill="#1E293B" stroke="#818CF8" strokeWidth="2" />
            {/* Central shield node */}
            <circle cx="140" cy="60" r="24" fill="#312E81" stroke="#818CF8" strokeWidth="2" />
            <path d="M140 46L150 50V58C150 65 145.6 70.2 140 72.5C134.4 70.2 130 65 130 58V50L140 46Z" fill="#4F46E5" stroke="#E0E7FF" strokeWidth="1.5" />
            <path d="M136 59L139 62L144.5 56" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Alert pulse */}
            <circle cx="52" cy="86" r="16" stroke="#F43F5E" strokeOpacity="0.45" strokeWidth="1.5" />
          </svg>
          <span className="absolute right-3 bottom-3 rounded-md bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] text-rose-300 ring-1 ring-rose-400/30">
            traffic.classifier
          </span>
        </div>
      );

    case 'rag':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 p-5 pb-9">
          <div className="relative z-10 flex w-full max-w-[268px] items-center gap-3">
            {/* Docs stack */}
            <div className="flex flex-col gap-2">
              <div className="w-16 rounded-lg border border-sky-400/30 bg-slate-900/80 p-2">
                <div className="h-1.5 w-10 rounded bg-sky-400/70" />
                <div className="mt-1.5 h-1 w-12 rounded bg-slate-600" />
                <div className="mt-1 h-1 w-8 rounded bg-slate-600" />
              </div>
              <div className="w-16 rounded-lg border border-indigo-400/30 bg-slate-900/80 p-2">
                <div className="h-1.5 w-9 rounded bg-indigo-400/70" />
                <div className="mt-1.5 h-1 w-11 rounded bg-slate-600" />
                <div className="mt-1 h-1 w-7 rounded bg-slate-600" />
              </div>
            </div>
            {/* Connector */}
            <div className="flex flex-col items-center gap-1 text-sky-400">
              <span className="h-0.5 w-5 rounded bg-gradient-to-r from-indigo-400 to-sky-400" />
              <span className="font-mono text-[9px] text-slate-300">vec</span>
              <span className="h-0.5 w-5 rounded bg-gradient-to-r from-indigo-400 to-sky-400" />
            </div>
            {/* Chat panel */}
            <div className="flex-1 rounded-xl border border-indigo-400/25 bg-slate-900/85 p-3 shadow-lg">
              <div className="ml-auto w-20 rounded-lg bg-indigo-600/80 px-2 py-1 text-[9px] text-white">
                Ask docs...
              </div>
              <div className="mt-2 space-y-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 p-2">
                <div className="h-1.5 w-full rounded bg-sky-300/70" />
                <div className="h-1.5 w-4/5 rounded bg-slate-500" />
                <div className="flex gap-1 pt-1">
                  <span className="rounded bg-indigo-500/25 px-1.5 py-0.5 font-mono text-[8px] text-indigo-200">
                    src: #1
                  </span>
                  <span className="rounded bg-sky-500/25 px-1.5 py-0.5 font-mono text-[8px] text-sky-200">
                    src: #2
                  </span>
                </div>
              </div>
            </div>
          </div>
          <span className="absolute right-3 bottom-2.5 rounded-md bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] text-sky-300 ring-1 ring-sky-400/30">
            retrieve → generate
          </span>
        </div>
      );

    case 'health':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 p-5">
          <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-emerald-400/25 bg-slate-900/85 p-3.5 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-emerald-300">health.monitor</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                Active
              </span>
            </div>
            <svg viewBox="0 0 220 54" className="mt-2.5 h-12 w-full" fill="none" aria-hidden="true">
              <path
                d="M0 32 H34 L48 16 L62 44 L78 8 L94 38 L108 26 L124 32 H152 L166 18 L180 40 L194 24 L208 32 H220"
                stroke="#34D399"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {['Activity', 'Sleep', 'Trends'].map((label) => (
                <div
                  key={label}
                  className="rounded-lg bg-slate-800/85 px-2 py-1.5 text-center"
                >
                  <div className="h-1.5 w-full rounded bg-emerald-400/45" />
                  <span className="mt-1 block font-mono text-[8px] text-slate-300">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'translation':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-sky-950 via-slate-900 to-indigo-950 p-5">
          <div className="relative z-10 flex w-full max-w-[264px] items-center gap-2.5">
            <div className="flex-1 rounded-xl border border-slate-700 bg-slate-900/85 p-3">
              <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-sky-300">
                EN
              </span>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-slate-400/80" />
                <div className="h-1.5 w-4/5 rounded bg-slate-500/70" />
                <div className="h-1.5 w-3/5 rounded bg-slate-600/70" />
              </div>
            </div>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 text-xs font-bold text-white shadow-md">
              ⇄
            </div>
            <div className="flex-1 rounded-xl border border-indigo-400/35 bg-slate-900/85 p-3">
              <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-indigo-300">
                TA / ML
              </span>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-indigo-300/80" />
                <div className="h-1.5 w-3/4 rounded bg-indigo-400/60" />
                <div className="h-1.5 w-1/2 rounded bg-sky-400/60" />
              </div>
            </div>
          </div>
          <span className="absolute right-3 bottom-3 rounded-md bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] text-indigo-300 ring-1 ring-indigo-400/30">
            nlp.translate
          </span>
        </div>
      );

    case 'faq':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-violet-950 via-slate-900 to-indigo-950 p-5">
          <div className="relative z-10 w-full max-w-[258px] space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/30 font-mono text-[10px] font-bold text-violet-200">
                Q
              </span>
              <div className="flex-1 rounded-xl border border-slate-700 bg-slate-900/85 px-3 py-2">
                <div className="h-1.5 w-3/4 rounded bg-slate-300/75" />
              </div>
            </div>
            <div className="flex items-center gap-2 pl-4">
              <div className="flex-1 rounded-xl border border-violet-400/30 bg-violet-950/70 px-3 py-2.5">
                <div className="h-1.5 w-full rounded bg-violet-300/80" />
                <div className="mt-1.5 h-1.5 w-2/3 rounded bg-indigo-300/60" />
              </div>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500 font-mono text-[10px] font-bold text-white">
                A
              </span>
            </div>
            <div className="flex gap-1.5 pl-4">
              <span className="rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[8px] text-slate-300">
                intent
              </span>
              <span className="rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[8px] text-violet-300">
                matching
              </span>
              <span className="rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[8px] text-sky-300">
                fast-reply
              </span>
            </div>
          </div>
        </div>
      );

    case 'ecommerce':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-5">
          <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-sky-400/20 bg-slate-900/90 p-3 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[9px] text-slate-400">storefront.app</span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {[
                'from-indigo-500/40 to-sky-500/30',
                'from-sky-500/40 to-cyan-500/30',
                'from-violet-500/40 to-indigo-500/30',
              ].map((bg, i) => (
                <div key={i} className="rounded-lg border border-slate-800 bg-slate-800/60 p-1.5">
                  <div className={`h-10 w-full rounded bg-gradient-to-br ${bg}`} />
                  <div className="mt-1.5 h-1 w-4/5 rounded bg-slate-500" />
                  <div className="mt-1 h-1 w-1/2 rounded bg-sky-400/70" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
  }
}
