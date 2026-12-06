import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  Target,
  Crosshair,
  Radar,
  Award,
  Gauge,
  Zap,
  Sliders,
  RotateCcw,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import {
  ARCHITECTURE_COMPARISON_ROWS,
  DEFAULT_DEMO_METRICS,
  DEMO_BENCHMARK_SERIES,
  DEMO_SCALING_COMPARISON,
} from '../data/architectureData';
import type { AnalyticsMetrics } from '../types/spam';

export const AnalyticsSection: React.FC = () => {
  const [metrics, setMetrics] = useState<AnalyticsMetrics>(DEFAULT_DEMO_METRICS);
  const [isCustomData, setIsCustomData] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  const metricCards = [
    {
      key: 'accuracy' as const,
      label: 'Accuracy',
      value: `${metrics.accuracy.toFixed(1)}%`,
      icon: Target,
      accent: 'text-cyan-300',
    },
    {
      key: 'precision' as const,
      label: 'Precision',
      value: `${metrics.precision.toFixed(1)}%`,
      icon: Crosshair,
      accent: 'text-blue-300',
    },
    {
      key: 'recall' as const,
      label: 'Recall',
      value: `${metrics.recall.toFixed(1)}%`,
      icon: Radar,
      accent: 'text-violet-300',
    },
    {
      key: 'f1Score' as const,
      label: 'F1 Score',
      value: `${metrics.f1Score.toFixed(1)}%`,
      icon: Award,
      accent: 'text-emerald-300',
    },
    {
      key: 'latencyMs' as const,
      label: 'Avg Latency',
      value: `${metrics.latencyMs.toFixed(1)} ms`,
      icon: Gauge,
      accent: 'text-amber-300',
    },
    {
      key: 'throughputRps' as const,
      label: 'Throughput',
      value: `${metrics.throughputRps} req/s`,
      icon: Zap,
      accent: 'text-cyan-300',
    },
  ];

  const handleMetricChange = (field: keyof AnalyticsMetrics, val: string) => {
    const parsed = parseFloat(val);
    if (Number.isNaN(parsed)) return;
    setIsCustomData(true);
    setMetrics((prev) => ({ ...prev, [field]: parsed }));
  };

  const handleReset = () => {
    setMetrics(DEFAULT_DEMO_METRICS);
    setIsCustomData(false);
  };

  return (
    <section id="analytics" className="relative border-t border-slate-900/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Performance Analytics"
            title="Classification Metrics & Scaling Behavior"
            badge={
              isCustomData
                ? 'USER-ENTERED BENCHMARK DATA'
                : 'ILLUSTRATIVE DEMO DATA (NOT MEASURED)'
            }
            description="Evaluation metrics, latency profiles, and throughput curves comparing a single-JVM classifier against a horizontally distributed Java RMI cluster. Demo figures are illustrative and can be replaced with measured test-suite results."
          />

          <div className="mb-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowEditor((prev) => !prev)}
              aria-expanded={showEditor}
              className="pressable inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-500/45 hover:text-white"
            >
              <Sliders className="h-3.5 w-3.5 text-cyan-400" />
              <span>
                {showEditor ? 'Hide Benchmark Editor' : 'Replace with Measured Values'}
              </span>
            </button>
            {isCustomData && (
              <button
                type="button"
                onClick={handleReset}
                className="pressable inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Demo</span>
              </button>
            )}
          </div>
        </div>

        {/* Optional inline editor to replace demo metrics with measured experiment results */}
        {showEditor && (
          <div className="glass-card mb-8 rounded-2xl p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-cyan-300 uppercase">
                Custom Experimental Metrics Input
              </span>
              <span className="text-xs text-slate-400">
                Enter values measured from your Java RMI benchmark run
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {(
                [
                  ['accuracy', 'Accuracy (%)'],
                  ['precision', 'Precision (%)'],
                  ['recall', 'Recall (%)'],
                  ['f1Score', 'F1 Score (%)'],
                  ['latencyMs', 'Latency (ms)'],
                  ['throughputRps', 'Throughput (req/s)'],
                ] as const
              ).map(([field, label]) => (
                <label key={field} className="block">
                  <span className="mb-1 block font-mono text-[10px] text-slate-300">
                    {label}
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    value={metrics[field]}
                    onChange={(e) => handleMetricChange(field, e.target.value)}
                    className="tabular w-full rounded-lg border border-slate-700 bg-[#060912] px-3 py-2 font-mono text-xs text-white transition-colors duration-150 focus:border-cyan-400 focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* 6 Metric Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {metricCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.key}
                className="glass-card glass-card-hover rounded-2xl p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <Icon className={`h-4 w-4 ${card.accent}`} />
                  <span className="font-mono text-[10px] text-slate-400">
                    {isCustomData ? 'MEASURED' : 'DEMO'}
                  </span>
                </div>
                <div className={`tabular font-mono text-2xl font-bold ${card.accent}`}>
                  {card.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-300">
                  {card.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Recharts Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Chart 1: Quality Metrics Across Evaluation Batches */}
          <div className="glass-card rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-white">
                  Classification Quality Profile
                </h3>
                <p className="text-xs text-slate-400">
                  Illustrative batch progression (Accuracy, Precision, Recall %)
                </p>
              </div>
              <span className="rounded-md border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                DEMO DATA
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEMO_BENCHMARK_SERIES}>
                  <defs>
                    <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="precGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="batch" stroke="#94A3B8" fontSize={11} />
                  <YAxis domain={[90, 100]} stroke="#94A3B8" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B1020',
                      borderColor: 'rgba(56,189,248,0.35)',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#F1F5F9',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="accuracy"
                    name="Accuracy %"
                    stroke="#22D3EE"
                    fill="url(#accGrad)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="precision"
                    name="Precision %"
                    stroke="#3B82F6"
                    fill="url(#precGrad)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="recall"
                    name="Recall %"
                    stroke="#A78BFA"
                    fill="transparent"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Standalone vs Distributed Throughput Scaling */}
          <div className="glass-card rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-white">
                  Standalone vs. Distributed Throughput
                </h3>
                <p className="text-xs text-slate-400">
                  Illustrative concurrency scaling across 3 RMI classifier nodes (req/s)
                </p>
              </div>
              <span className="rounded-md border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                DEMO DATA
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_SCALING_COMPARISON}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="concurrency" stroke="#94A3B8" fontSize={11} />
                  <YAxis stroke="#94A3B8" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B1020',
                      borderColor: 'rgba(56,189,248,0.35)',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#F1F5F9',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    dataKey="standaloneRps"
                    name="Standalone Classifier (req/s)"
                    fill="#64748B"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="distributedRps"
                    name="Distributed RMI Cluster (req/s)"
                    fill="#22D3EE"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Comparison Table: Standalone vs Distributed Classifier */}
        <div className="glass-card mt-8 overflow-hidden rounded-2xl">
          <div className="border-b border-slate-800/80 px-6 py-4">
            <h3 className="text-base font-semibold text-white">
              Standalone Classifier vs. Distributed RMI Classifier
            </h3>
            <p className="text-xs text-slate-400">
              Architectural trade-offs between single-JVM inference and remote RMI services
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800/80 bg-slate-900/50 font-mono text-xs text-slate-300">
                  <th className="px-6 py-3.5">Dimension</th>
                  <th className="px-6 py-3.5">Standalone Classifier</th>
                  <th className="px-6 py-3.5 text-cyan-300">Distributed RMI Classifier</th>
                  <th className="px-6 py-3.5">Engineering Trade-off</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {ARCHITECTURE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.metric} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-4 font-semibold text-white">{row.metric}</td>
                    <td className="px-6 py-4 text-slate-300">{row.standalone}</td>
                    <td className="px-6 py-4 text-cyan-200">{row.distributed}</td>
                    <td className="px-6 py-4 text-slate-300">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
