import React from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  DatabaseZap,
  TrendingDown,
  WifiOff,
  LockKeyhole,
  RefreshCw,
  Cpu,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FAILURE_MODES } from '../data/architectureData';

const FAILURE_ICONS = [
  DatabaseZap,
  TrendingDown,
  WifiOff,
  LockKeyhole,
  RefreshCw,
  Cpu,
];

const MITIGATION_PILLARS = [
  {
    title: 'Representative Training Data',
    summary:
      'Balanced spam/ham corpora covering real phishing, transactional mail, and domain terminology.',
  },
  {
    title: 'Metric Monitoring',
    summary:
      'Continuous precision, recall, F1, and false-positive alerts to detect concept drift early.',
  },
  {
    title: 'Remote Failure Handling',
    summary:
      'Bounded RMI timeouts, graceful RemoteException handling, and fallback node routing.',
  },
  {
    title: 'Input Validation',
    summary:
      'Sanitizing nulls, enforcing payload size limits, and bounding token counts before scoring.',
  },
  {
    title: 'Secure Network Communication',
    summary:
      'SSL/TLS RMI socket factories, JEP 290 deserialization filters, and registry access controls.',
  },
];

export const FailureModesSection: React.FC = () => {
  return (
    <section id="security" className="relative border-t border-slate-900/90 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Resilience & Security"
          title="Failure Modes & Mitigation Architecture"
          description="Production distributed spam filtering requires defending both the statistical Naive Bayes model and the Java RMI network transport against drift, partial outages, and deserialization threats."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FAILURE_MODES.map((item, idx) => {
            const Icon = FAILURE_ICONS[idx % FAILURE_ICONS.length];
            return (
              <div
                key={item.title}
                className="cyber-panel glass-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/12 text-rose-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-700/80 bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] text-slate-300 uppercase">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-white">{item.title}</h3>

                  <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>{item.risk}</span>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold text-emerald-300 uppercase">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{item.mitigationTag}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {item.mitigation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mitigation Strategy Summary Strip */}
        <div className="cyber-panel mt-6 rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4.5 w-4.5 text-cyan-400" />
            <h3 className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Core Mitigation Checklist
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MITIGATION_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-800/80 bg-[#060912]/90 p-3.5"
              >
                <div className="text-xs font-semibold text-white">{pillar.title}</div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
