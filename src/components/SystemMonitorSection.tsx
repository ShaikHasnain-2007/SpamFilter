import React, { useMemo, useState } from 'react';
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
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import type { HistoryLogEntry } from '../types/spam';

interface SystemMonitorSectionProps {
  history: HistoryLogEntry[];
  onResetHistory?: () => void;
  onReplaySnippet?: (text: string) => void;
}

interface ClusterNodeState {
  id: string;
  host: string;
  status: 'Online' | 'Standby';
  cpuLoad: string;
  avgLatency: number;
  modelVersion: string;
}

const INITIAL_NODES: ClusterNodeState[] = [
  {
    id: 'hasnain-rmi-01',
    host: '10.0.4.11:1099',
    status: 'Online',
    cpuLoad: '24%',
    avgLatency: 16,
    modelVersion: 'hasnain-nb-v2.0',
  },
  {
    id: 'hasnain-rmi-02',
    host: '10.0.4.12:1099',
    status: 'Online',
    cpuLoad: '31%',
    avgLatency: 18,
    modelVersion: 'hasnain-nb-v2.0',
  },
  {
    id: 'hasnain-rmi-03',
    host: '10.0.4.13:1099',
    status: 'Standby',
    cpuLoad: '14%',
    avgLatency: 19,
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
  onResetHistory,
  onReplaySnippet,
}) => {
  const [nodes, setNodes] = useState<ClusterNodeState[]>(INITIAL_NODES);
  const [historyFilter, setHistoryFilter] = useState<'ALL' | 'SPAM' | 'HAM'>('ALL');

  const onlineCount = nodes.filter((n) => n.status === 'Online').length;

  const avgLatency = useMemo(() => {
    if (history.length === 0) return 17;
    const sum = history.reduce((acc, item) => acc + item.latencyMs, 0);
    return Math.round(sum / history.length);
  }, [history]);

  const filteredHistory = useMemo(() => {
    if (historyFilter === 'ALL') return history;
    return history.filter((item) => item.label === historyFilter);
  }, [history, historyFilter]);

  const toggleNodeStatus = (id: string) => {
    setNodes((prev) =>
      prev.map((node) =>
        node.id === id
          ? {
              ...node,
              status: node.status === 'Online' ? 'Standby' : 'Online',
              cpuLoad: node.status === 'Online' ? '8%' : '26%',
            }
          : node
      )
    );
  };

  return (
    <section id="monitor" className="relative bg-[#FFFBEB]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Operational Telemetry"
          title="Distributed System Monitor"
          badge="Demo Values · Live Detector Synced"
          description="Click classifier nodes to toggle Online/Standby failover states, filter classification audit logs, or click any log entry to replay it inside the Live Spam Detector."
        />

        {/* 4-Block Status Strip */}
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
              <span>Online Classifier Nodes</span>
              <Server className="h-4 w-4 text-sky-600" />
            </div>
            <div className="tabular mt-2 text-2xl font-extrabold text-sky-700">
              {onlineCount} / {nodes.length} Online
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {onlineCount === 0
                ? 'Fallback alert: no active demo nodes'
                : 'Click nodes below to toggle'}
            </div>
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

            {/* Interactive Classifier Server Nodes */}
            <div className="studio-card rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Classifier Server Nodes (Interactive Demo)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Click any node to simulate Online / Standby failover
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-500">JRMP / TCP</span>
              </div>
              <div className="space-y-3">
                {nodes.map((node) => {
                  const isOnline = node.status === 'Online';
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => toggleNodeStatus(node.id)}
                      className="pressable flex w-full cursor-pointer flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left hover:border-slate-300 hover:bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          className={`h-4.5 w-4.5 ${
                            isOnline ? 'text-emerald-600' : 'text-amber-500'
                          }`}
                        />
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
                        <span className="text-indigo-700">{node.avgLatency} ms</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            isOnline
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {node.status} (Demo)
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Classification History Log */}
          <div className="studio-card flex flex-col rounded-3xl p-6 lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Classification History
                </h3>
                <p className="text-xs text-slate-500">
                  Click any entry to replay it in the Live Spam Detector
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {(['ALL', 'SPAM', 'HAM'] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setHistoryFilter(filter)}
                    className={`pressable cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                      historyFilter === filter
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
                {onResetHistory && (
                  <button
                    type="button"
                    onClick={onResetHistory}
                    title="Reset demo logs"
                    className="pressable cursor-pointer rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="max-h-[470px] flex-1 space-y-2.5 overflow-y-auto pr-1">
              {filteredHistory.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onReplaySnippet?.(item.snippet.replace(/…$/, ''))}
                  className="pressable group w-full cursor-pointer rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-left hover:border-indigo-300 hover:bg-white"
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
                      <ArrowUpRight className="h-3.5 w-3.5 text-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </div>
                  <p className="truncate text-xs text-slate-700">{item.snippet}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
