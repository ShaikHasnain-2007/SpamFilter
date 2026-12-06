import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Network, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const CREATOR_CONTRIBUTIONS = [
  {
    icon: Cpu,
    title: 'Hasnain-NB v2.0 Model',
    detail:
      'Designed the Multinomial Naive Bayes text pipeline with log-space inference, Laplace smoothing (α = 1.0), and token log-odds explainability.',
  },
  {
    icon: Network,
    title: 'Java RMI Distributed Architecture',
    detail:
      'Architected the remote SpamService interface, registry discovery flow, modular worker nodes, and result aggregation contract.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Resilience Design',
    detail:
      'Defined mitigations for concept drift, RMI deserialization controls (JEP 290 / TLS), and bounded remote exception handling.',
  },
];

/**
 * Bespoke geometric monogram emblem for Shaik Hasnain.
 */
const CreatorMonogram: React.FC = () => (
  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#060A15] shadow-[0_12px_32px_-12px_rgba(34,211,238,0.45)]">
    <svg
      viewBox="0 0 96 96"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <rect width="96" height="96" fill="rgba(34, 211, 238, 0.08)" />
      <circle
        cx="48"
        cy="48"
        r="34"
        fill="none"
        stroke="rgba(56, 189, 248, 0.28)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <polygon
        points="48,12 80,66 16,66"
        fill="none"
        stroke="rgba(34, 211, 238, 0.35)"
        strokeWidth="1.2"
      />
    </svg>
    <span className="relative z-10 font-mono text-2xl font-bold tracking-wider text-white">
      SH
    </span>
  </div>
);

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="relative border-t border-slate-900/90 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Author & Model Architect"
          title="Engineered by Shaik Hasnain"
          description="Original creator, distributed systems architect, and author of the Hasnain-NB v2.0 Naive Bayes spam classification engine."
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          className="cyber-panel-elevated overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-slate-800/85 pb-7 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <CreatorMonogram />

              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/12 px-3 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                  <Code2 className="h-3 w-3" />
                  <span>Creator & Lead Architect</span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Shaik Hasnain
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-300">
                  Author of Hasnain-NB v2.0 · Advanced Java & AI/ML Distributed Systems
                </p>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Built to unify modular Java Remote Method Invocation (RMI) architecture with
                  interpretable probabilistic text classification for real-time spam detection.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href="https://github.com/ShaikHasnain-2007/SpamFilter"
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:border-cyan-400/55 hover:text-cyan-200"
              >
                <span>github.com/ShaikHasnain-2007/SpamFilter</span>
                <ArrowUpRight className="h-4 w-4 text-cyan-300" />
              </a>
            </div>
          </div>

          {/* 3-Column Ownership Breakdown */}
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {CREATOR_CONTRIBUTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-800/85 bg-[#060913]/85 p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
