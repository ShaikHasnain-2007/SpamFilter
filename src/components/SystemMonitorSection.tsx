import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Activity,
  Server,
  Radio,
  Clock,
  CheckCircle2,
  Database,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import type { HistoryLogEntry } from '../types/spam';

interface SystemMonitorSectionProps {
  history: HistoryLogEntry[];
}

const DEMO_CLUSTER_NODES = [
  {
    id: 'hasnain-rmi-01',
    host: '10.0.4.11:1099',
    status: 'Online (Demo)',
    cpuLoad: '24%',
    avgLatency: '16 ms',
    modelVersion: 'hasnain-nb-v2.0',
  },
  {
    id: 'hasnain-rmi-02',
    host: '10.0.4.12:1099',
    status: 'Online (Demo)',
    cpuLoad: '31%',
    avgLatency: '18 ms',
    modelVersion: 'hasnain-nb-v2.0',
  },
  {
    id: 'hasnain-rmi-03',
    host: '10.0.4.13:1099',
    status: 'Standby (Demo)',
    cpuLoad: '14%',
    avgLatency: '19 ms',
    modelVersion: 'hasnain-nb-v2.0',
  },
];

const DEMO_TRAFFIC_TIMELINE = [
  { window: '-25m', rps: 180, latency: 17 },
  { window: '-20m', rps: 240, latency: 18 },
  { window: '-15m', rps: 215, latency: 16 },
  { window: '-10m', rps: 310, latency: 19 },
  { window: '-5m', rps: 275, latency: 17 },
  { window: 'Now', rps: 295, latency: 18 },
];

export const SystemMonitorSection: React.FC<SystemMonitorSectionProps> = ({
  history,
}) => {
  const avgLatency = useMemo(() => {
    if (history.length === 0) return 17;
    const sum = history.reduce((acc, item) => acc + item.latencyMs, 0);
    return Math.round(sum / history.length);
  }, [history]);

  return (
    <section id="monitor" className="relative bg-[#FFFBEB]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Operational Telemetry"
          title="Distributed System Monitor"
          badge="Demo Values · Live Detector Synced"
          description="Simulated cluster telemetry illustrating client connectivity, RMI Registry health, modular classifier nodes, and classification audit history. Messages analyzed in the Live Detector above appear directly in the history feed."
        />

        {/* Colorful 4-Block Status Strip */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="studio-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Client Connection</span>
              <Radio className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="text-sm font-bold text-slate-900">
                Connected (Demo Stub)
              </span>
            </div>
            <div className="mt-1 text-xs text-slate-500">Demo telemetry value</div>
          </div>

          <div className="studio-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>RMI Registry Status</span>
              <Database className="h-4 w-4 text-indigo-600" />
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
              <span className="text-sm font-bold text-slate-900">
                Port 1099 Conceptual
              </span>
            </div>
            <div className="mt-1 text-xs text-slate-500">Binding: SpamService (Demo)</div>
          </div>

          <div className="studio-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Active Classifier Nodes</span>
              <Server className="h-4 w-4 text-sky-600" />
            </div>
            <div className="tabular mt-2 text-2xl font-extrabold text-sky-700">
              3 / 3 Nodes
            </div>
            <div className="mt-1 text-xs text-slate-500">Simulated node pool</div>
          </div>

          <div className="studio-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Simulated Response Latency</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <div className="tabular mt-2 text-2xl font-extrabold text-amber-700">
              {avgLatency} ms
            </div>
            <div className="tabular mt-1 text-xs text-slate-500">
              Mean across {history.length} recent logs
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Nodes & Activity Chart */}
          <div className="space-y-6 lg:col-span-6">
            <div className="studio-card rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-base font-bold text-slate-900">
                    Simulated Request Activity
                  </h3>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 uppercase">
                  Demo Values
                </span>
              </div>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DEMO_TRAFFIC_TIMELINE}>
                    <defs>
                      <linearGradient id="reqActivityLight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="window" stroke="#64748B" fontSize={11} />
                    <YAxis stroke="#64748B" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#CBD5E1',
                        borderRadius: '10px',
                        fontSize: '12px',
                        color: '#0F172A',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="rps"
                      name="Requests/sec (Demo)"
                      stroke="#2563EB"
                      fill="url(#reqActivityLight)"
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Classifier Server Nodes */}
            <div className="studio-card rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">
                  Classifier Server Nodes (Demo Visualization)
                </h3>
                <span className="text-xs font-semibold text-slate-500">JRMP / TCP</span>
              </div>
              <div className="space-y-3">
                {DEMO_CLUSTER_NODES.map((node) => (
                  <div
                    key={node.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          {node.id}
                        </div>
                        <div className="tabular text-[11px] text-slate-500">
                          {node.host} · {node.modelVersion}
                        </div>
                      </div>
                    </div>
                    <div className="tabular flex items-center gap-3 text-xs font-semibold">
                      <span className="text-slate-600">CPU: {node.cpuLoad}</span>
                      <span className="text-indigo-700">{node.avgLatency}</span>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                        {node.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Classification History Log */}
          <div className="studio-card flex flex-col rounded-3xl p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Classification History
                </h3>
                <p className="text-xs text-slate-500">
                  Includes demo seed logs plus your live interactive analyses
                </p>
              </div>
              <span className="tabular rounded-full bg-[#0F172A] px-3 py-1 text-[11px] font-bold text-white">
                {history.length} ENTRIES
              </span>
            </div>

            <div className="max-h-[470px] flex-1 space-y-2.5 overflow-y-auto pr-1">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-colors duration-150 hover:border-slate-300 hover:bg-white"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-lg px-2.5 py-0.5 text-[11px] font-bold ${
                          item.label === 'SPAM'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="tabular text-xs font-bold text-slate-900">
                        {item.confidence.toFixed(1)}%
                      </span>
                      <span className="text-xs text-slate-500">via {item.nodeId}</span>
                    </div>
                    <div className="tabular flex items-center gap-2 text-xs text-slate-500">
                      <span>{item.latencyMs} ms</span>
                      <span>·</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                  <p className="truncate text-xs text-slate-700">{item.snippet}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
