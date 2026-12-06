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
    bg: 'bg-[#EEF2FF] border-indigo-200',
    summary:
      'Balanced spam/ham corpora covering real phishing, transactional mail, and domain terminology.',
  },
  {
    title: 'Metric Monitoring',
    bg: 'bg-[#ECFDF5] border-emerald-200',
    summary:
      'Continuous precision, recall, F1, and false-positive alerts to detect concept drift early.',
  },
  {
    title: 'Remote Failure Handling',
    bg: 'bg-[#FFFBEB] border-amber-200',
    summary:
      'Bounded RMI timeouts, graceful RemoteException handling, and fallback node routing.',
  },
  {
    title: 'Input Validation',
    bg: 'bg-[#F0F9FF] border-sky-200',
    summary:
      'Sanitizing nulls, enforcing payload size limits, and bounding token counts before scoring.',
  },
  {
    title: 'Secure Network Communication',
    bg: 'bg-[#FFF1F2] border-rose-200',
    summary:
      'SSL/TLS RMI socket factories, JEP 290 deserialization filters, and registry access controls.',
  },
];

export const FailureModesSection: React.FC = () => {
  return (
    <section id="security" className="relative bg-white py-20 sm:py-24">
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
                className="studio-card studio-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-bold text-slate-700 uppercase">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>

                  <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#FFF1F2] p-3 text-xs leading-relaxed text-rose-950">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                    <span>{item.risk}</span>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold text-emerald-800 uppercase">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{item.mitigationTag}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-emerald-950">
                    {item.mitigation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Colorful 5-Pillar Mitigation Checklist */}
        <div className="studio-card mt-8 rounded-3xl p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-700" />
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Core Mitigation Checklist
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MITIGATION_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className={`rounded-2xl border p-4 ${pillar.bg}`}
              >
                <div className="text-xs font-bold text-slate-900">{pillar.title}</div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-700">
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
