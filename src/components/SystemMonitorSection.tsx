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
    <section id="monitor" className="relative border-t border-slate-900/90 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Operational Telemetry"
          title="Distributed System Monitor"
          badge="DEMO VALUES · LIVE DETECTOR SYNCED"
          description="Simulated cluster telemetry illustrating client connectivity, RMI Registry health, modular classifier nodes, and classification audit history. Messages analyzed in the Live Detector above appear directly in the history feed."
        />

        {/* Unified Telemetry Strip */}
        <div className="cyber-panel grid divide-y divide-slate-800/80 overflow-hidden rounded-2xl sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          <div className="p-5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Client Connection</span>
              <Radio className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <span className="font-mono text-sm font-semibold text-white">
                Connected (Demo Stub)
              </span>
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-400">
              Demo telemetry value
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>RMI Registry Status</span>
              <Database className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
              <span className="font-mono text-sm font-semibold text-white">
                Port 1099 Conceptual
              </span>
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-400">
              Binding: SpamService (Demo)
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Active Classifier Nodes</span>
              <Server className="h-4 w-4 text-blue-400" />
            </div>
            <div className="tabular mt-2 font-mono text-xl font-bold text-blue-300">
              3 / 3 Nodes
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-400">
              Simulated node pool
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Simulated Response Latency</span>
              <Clock className="h-4 w-4 text-cyan-300" />
            </div>
            <div className="tabular mt-2 font-mono text-xl font-bold text-cyan-300">
              {avgLatency} ms
            </div>
            <div className="tabular mt-1 font-mono text-[11px] text-slate-400">
              Mean across {history.length} recent logs
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Nodes & Activity Chart */}
          <div className="space-y-6 lg:col-span-6">
            <div className="cyber-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-cyan-400" />
                  <h3 className="text-base font-semibold text-white">
                    Simulated Request Activity
                  </h3>
                </div>
                <span className="rounded border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                  DEMO VALUES
                </span>
              </div>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DEMO_TRAFFIC_TIMELINE}>
                    <defs>
                      <linearGradient id="reqActivityGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.38} />
                        <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                    <XAxis dataKey="window" stroke="#94A3B8" fontSize={11} />
                    <YAxis stroke="#94A3B8" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0B1020',
                        borderColor: 'rgba(56,189,248,0.35)',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="rps"
                      name="Requests/sec (Demo)"
                      stroke="#22D3EE"
                      fill="url(#reqActivityGrad)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Classifier Server Nodes */}
            <div className="cyber-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">
                  Classifier Server Nodes (Demo Visualization)
                </h3>
                <span className="font-mono text-[11px] text-slate-400">
                  JRMP / TCP
                </span>
              </div>
              <div className="space-y-3">
                {DEMO_CLUSTER_NODES.map((node) => (
                  <div
                    key={node.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#060912]/90 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <div>
                        <div className="font-mono text-xs font-semibold text-white">
                          {node.id}
                        </div>
                        <div className="tabular font-mono text-[11px] text-slate-400">
                          {node.host} · {node.modelVersion}
                        </div>
                      </div>
                    </div>
                    <div className="tabular flex items-center gap-4 font-mono text-[11px]">
                      <span className="text-slate-300">CPU: {node.cpuLoad}</span>
                      <span className="text-cyan-300">{node.avgLatency}</span>
                      <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                        {node.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Classification History Log */}
          <div className="cyber-panel flex flex-col rounded-2xl p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div>
                <h3 className="text-base font-semibold text-white">
                  Classification History
                </h3>
                <p className="text-xs text-slate-400">
                  Includes demo seed logs plus your live interactive analyses
                </p>
              </div>
              <span className="tabular rounded border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                {history.length} ENTRIES
              </span>
            </div>

            <div className="max-h-[470px] flex-1 space-y-2.5 overflow-y-auto pr-1">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-800/80 bg-[#060912]/90 p-3.5 transition-colors duration-150 hover:border-slate-700"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                          item.label === 'SPAM'
                            ? 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="tabular font-mono text-xs text-slate-200">
                        {item.confidence.toFixed(1)}%
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        via {item.nodeId}
                      </span>
                    </div>
                    <div className="tabular flex items-center gap-2 font-mono text-[11px] text-slate-400">
                      <span>{item.latencyMs} ms</span>
                      <span>·</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                  <p className="truncate font-mono text-xs text-slate-300">
                    {item.snippet}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
