import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Network, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const CREATOR_CONTRIBUTIONS = [
  {
    icon: Cpu,
    target: '#detector',
    iconBg: 'bg-indigo-600 text-white',
    title: 'Hasnain-NB v2.0 Model',
    detail:
      'Designed the Multinomial Naive Bayes text pipeline with log-space inference, Laplace smoothing (α = 1.0), and token log-odds explainability.',
  },
  {
    icon: Network,
    target: '#architecture',
    iconBg: 'bg-emerald-600 text-white',
    title: 'Java RMI Distributed Architecture',
    detail:
      'Architected the remote SpamService interface, registry discovery flow, modular worker nodes, and result aggregation contract.',
  },
  {
    icon: ShieldCheck,
    target: '#security',
    iconBg: 'bg-amber-600 text-white',
    title: 'Security & Resilience Design',
    detail:
      'Defined mitigations for concept drift, RMI deserialization controls (JEP 290 / TLS), and bounded remote exception handling.',
  },
];

const CreatorMonogram: React.FC = () => (
  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#0F172A] text-white shadow-lg">
    <span className="text-3xl font-extrabold tracking-tight">SH</span>
  </div>
);

export const TeamSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="team" className="relative bg-white py-20 sm:py-24">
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
          transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden rounded-3xl border border-indigo-200 bg-[#EEF2FF] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-indigo-200/80 pb-7 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <CreatorMonogram />

              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Creator & Lead Architect</span>
                </div>

                <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  Shaik Hasnain
                </h3>
                <p className="mt-1 text-sm font-bold text-indigo-700">
                  Author of Hasnain-NB v2.0 · Advanced Java & AI/ML Distributed Systems
                </p>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-700 sm:text-sm">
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
                className="btn-dark inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
              >
                <span>github.com/ShaikHasnain-2007/SpamFilter</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Interactive 3 Ownership Pillars */}
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {CREATOR_CONTRIBUTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => scrollTo(item.target)}
                  className="pressable studio-card-hover group cursor-pointer rounded-2xl border border-white/80 bg-white p-5 text-left shadow-sm"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-900" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
