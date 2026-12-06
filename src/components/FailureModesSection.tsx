import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  DatabaseZap,
  TrendingDown,
  WifiOff,
  LockKeyhole,
  RefreshCw,
  Cpu,
  CheckSquare,
  Square,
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
    id: 'data',
    title: 'Representative Training Data',
    bg: 'bg-[#EEF2FF] border-indigo-200',
    summary:
      'Balanced spam/ham corpora covering real phishing, transactional mail, and domain terminology.',
  },
  {
    id: 'metrics',
    title: 'Metric Monitoring',
    bg: 'bg-[#ECFDF5] border-emerald-200',
    summary:
      'Continuous precision, recall, F1, and false-positive alerts to detect concept drift early.',
  },
  {
    id: 'failure',
    title: 'Remote Failure Handling',
    bg: 'bg-[#FFFBEB] border-amber-200',
    summary:
      'Bounded RMI timeouts, graceful RemoteException handling, and fallback node routing.',
  },
  {
    id: 'validation',
    title: 'Input Validation',
    bg: 'bg-[#F0F9FF] border-sky-200',
    summary:
      'Sanitizing nulls, enforcing payload size limits, and bounding token counts before scoring.',
  },
  {
    id: 'security',
    title: 'Secure Network Communication',
    bg: 'bg-[#FFF1F2] border-rose-200',
    summary:
      'SSL/TLS RMI socket factories, JEP 290 deserialization filters, and registry access controls.',
  },
];

type FilterGroup = 'ALL' | 'ML' | 'RMI' | 'SECURITY';

export const FailureModesSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterGroup>('ALL');
  const [checkedPillars, setCheckedPillars] = useState<string[]>([
    'data',
    'metrics',
    'failure',
    'validation',
    'security',
  ]);
  const [focusedRisk, setFocusedRisk] = useState<string | null>(null);

  const filteredModes = useMemo(() => {
    if (filter === 'ALL') return FAILURE_MODES;
    if (filter === 'ML') {
      return FAILURE_MODES.filter((m) =>
        ['Data Integrity', 'Model Decay', 'Consistency'].includes(m.category)
      );
    }
    if (filter === 'RMI') {
      return FAILURE_MODES.filter((m) =>
        ['Distributed Systems', 'Performance'].includes(m.category)
      );
    }
    return FAILURE_MODES.filter((m) => m.category === 'Cybersecurity');
  }, [filter]);

  const togglePillar = (id: string) => {
    setCheckedPillars((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const readinessScore = Math.round(
    (checkedPillars.length / MITIGATION_PILLARS.length) * 100
  );

  return (
    <section id="security" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Resilience & Security"
            title="Failure Modes & Mitigation Architecture"
            description="Filter failure vectors by subsystem, click any threat card to inspect its defense focus, and toggle the interactive mitigation checklist below to test system hardening readiness."
          />

          <div className="mb-10 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-1.5">
            {(
              [
                ['ALL', 'All Risks'],
                ['ML', 'Data & ML'],
                ['RMI', 'Distributed RMI'],
                ['SECURITY', 'Security'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={`pressable cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                  filter === id
                    ? 'bg-[#0F172A] text-white'
                    : 'text-slate-600 hover:bg-white hover:text-slate-950'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredModes.map((item, idx) => {
            const Icon = FAILURE_ICONS[idx % FAILURE_ICONS.length];
            const isFocused = focusedRisk === item.title;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setFocusedRisk(isFocused ? null : item.title)}
                className={`pressable studio-card studio-card-hover flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-left ${
                  isFocused ? 'ring-2 ring-[#0F172A]' : ''
                }`}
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

                <div className="mt-4 w-full rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold text-emerald-800 uppercase">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{item.mitigationTag}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-emerald-950">
                    {item.mitigation}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Mitigation Checklist & Readiness Meter */}
        <div className="studio-card mt-8 rounded-3xl p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-700" />
              <div>
                <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Interactive System Hardening Checklist
                </h3>
                <p className="text-xs text-slate-500">
                  Toggle safeguards to simulate deployment readiness
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`tabular rounded-full px-3 py-1 text-xs font-bold ${
                  readinessScore === 100
                    ? 'bg-emerald-100 text-emerald-900'
                    : readinessScore >= 60
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-rose-100 text-rose-900'
                }`}
              >
                {checkedPillars.length}/{MITIGATION_PILLARS.length} Enabled ({readinessScore}%)
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MITIGATION_PILLARS.map((pillar) => {
              const checked = checkedPillars.includes(pillar.id);
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => togglePillar(pillar.id)}
                  aria-pressed={checked}
                  className={`pressable cursor-pointer rounded-2xl border p-4 text-left ${
                    checked
                      ? pillar.bg
                      : 'border-slate-200 bg-slate-50 opacity-65 hover:opacity-100'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      {pillar.title}
                    </span>
                    {checked ? (
                      <CheckSquare className="h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <Square className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-700">
                    {pillar.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
