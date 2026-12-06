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
      cardBg: 'bg-[#EEF2FF] border-indigo-200',
      textAccent: 'text-indigo-700',
    },
    {
      key: 'precision' as const,
      label: 'Precision',
      value: `${metrics.precision.toFixed(1)}%`,
      icon: Crosshair,
      cardBg: 'bg-[#F0F9FF] border-sky-200',
      textAccent: 'text-sky-700',
    },
    {
      key: 'recall' as const,
      label: 'Recall',
      value: `${metrics.recall.toFixed(1)}%`,
      icon: Radar,
      cardBg: 'bg-[#ECFDF5] border-emerald-200',
      textAccent: 'text-emerald-700',
    },
    {
      key: 'f1Score' as const,
      label: 'F1 Score',
      value: `${metrics.f1Score.toFixed(1)}%`,
      icon: Award,
      cardBg: 'bg-[#FFF1F2] border-rose-200',
      textAccent: 'text-rose-700',
    },
    {
      key: 'latencyMs' as const,
      label: 'Avg Latency',
      value: `${metrics.latencyMs.toFixed(1)} ms`,
      icon: Gauge,
      cardBg: 'bg-[#FFFBEB] border-amber-200',
      textAccent: 'text-amber-700',
    },
    {
      key: 'throughputRps' as const,
      label: 'Throughput',
      value: `${metrics.throughputRps} req/s`,
      icon: Zap,
      cardBg: 'bg-[#F1F5F9] border-slate-300',
      textAccent: 'text-slate-900',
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
    <section id="analytics" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Performance Analytics"
            title="Classification Metrics & Scaling Behavior"
            badge={
              isCustomData
                ? 'User-Entered Benchmark Data'
                : 'Illustrative Demo Data (Not Measured)'
            }
            description="Evaluation metrics, latency profiles, and throughput curves comparing a single-JVM classifier against a horizontally distributed Java RMI cluster. Demo figures are illustrative and can be replaced with measured results."
          />

          <div className="mb-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowEditor((prev) => !prev)}
              aria-expanded={showEditor}
              className="btn-dark inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>
                {showEditor ? 'Hide Benchmark Editor' : 'Replace with Measured Values'}
              </span>
            </button>
            {isCustomData && (
              <button
                type="button"
                onClick={handleReset}
                className="pressable inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Demo</span>
              </button>
            )}
          </div>
        </div>

        {/* Inline editor */}
        {showEditor && (
          <div className="studio-card mb-8 rounded-2xl bg-[#F8FAFC] p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-indigo-700 uppercase">
                Custom Experimental Metrics Input
              </span>
              <span className="text-xs text-slate-600">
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
                  <span className="mb-1 block text-[11px] font-semibold text-slate-700">
                    {label}
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    value={metrics[field]}
                    onChange={(e) => handleMetricChange(field, e.target.value)}
                    className="tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Colorful 6-Block Metric Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {metricCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.key}
                className={`studio-card-hover rounded-2xl border p-5 ${card.cardBg}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <Icon className={`h-4.5 w-4.5 ${card.textAccent}`} />
                  <span className="text-[10px] font-bold tracking-wide text-slate-500 uppercase">
                    {isCustomData ? 'Measured' : 'Demo'}
                  </span>
                </div>
                <div className={`tabular text-2xl font-extrabold ${card.textAccent}`}>
                  {card.value}
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-700">
                  {card.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Recharts Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="studio-card rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Classification Quality Profile
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative batch progression (Accuracy, Precision, Recall %)
                </p>
              </div>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 uppercase">
                Demo Data
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEMO_BENCHMARK_SERIES}>
                  <defs>
                    <linearGradient id="accGradLight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="precGradLight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="batch" stroke="#64748B" fontSize={11} />
                  <YAxis domain={[90, 100]} stroke="#64748B" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#0F172A',
                      boxShadow: '0 10px 25px -10px rgba(15,23,42,0.18)',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="accuracy"
                    name="Accuracy %"
                    stroke="#4F46E5"
                    fill="url(#accGradLight)"
                    strokeWidth={2.5}
                  />
                  <Area
                    type="monotone"
                    dataKey="precision"
                    name="Precision %"
                    stroke="#059669"
                    fill="url(#precGradLight)"
                    strokeWidth={2.5}
                  />
                  <Area
                    type="monotone"
                    dataKey="recall"
                    name="Recall %"
                    stroke="#D97706"
                    fill="transparent"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="studio-card rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Standalone vs. Distributed Throughput
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative concurrency scaling across 3 RMI classifier nodes (req/s)
                </p>
              </div>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 uppercase">
                Demo Data
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_SCALING_COMPARISON}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="concurrency" stroke="#64748B" fontSize={11} />
                  <YAxis stroke="#64748B" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#0F172A',
                      boxShadow: '0 10px 25px -10px rgba(15,23,42,0.18)',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    dataKey="standaloneRps"
                    name="Standalone Classifier (req/s)"
                    fill="#94A3B8"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="distributedRps"
                    name="Distributed RMI Cluster (req/s)"
                    fill="#2563EB"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="studio-card mt-8 overflow-hidden rounded-3xl">
          <div className="border-b border-slate-200 bg-[#F8FAFC] px-6 py-4">
            <h3 className="text-base font-bold text-slate-900">
              Standalone Classifier vs. Distributed RMI Classifier
            </h3>
            <p className="text-xs text-slate-600">
              Architectural trade-offs between single-JVM inference and remote RMI services
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-white text-xs font-bold text-slate-600 uppercase">
                  <th className="px-6 py-3.5">Dimension</th>
                  <th className="px-6 py-3.5">Standalone Classifier</th>
                  <th className="px-6 py-3.5 text-indigo-700">Distributed RMI Classifier</th>
                  <th className="px-6 py-3.5">Engineering Trade-off</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {ARCHITECTURE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.metric} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-bold text-slate-900">{row.metric}</td>
                    <td className="px-6 py-4 text-slate-700">{row.standalone}</td>
                    <td className="px-6 py-4 font-semibold text-indigo-700">
                      {row.distributed}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{row.note}</td>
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
