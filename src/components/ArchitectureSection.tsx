import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MonitorSmartphone,
  BookMarked,
  ServerCog,
  BrainCircuit,
  GitMerge,
  ShieldCheck,
  ArrowDown,
  Play,
  Info,
  FileCode2,
  Terminal,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import {
  ARCHITECTURE_FLOW_NODES,
  type ArchitectureNodeSpec,
} from '../data/architectureData';

const NODE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  client: MonitorSmartphone,
  registry: BookMarked,
  'remote-services': ServerCog,
  'naive-bayes': BrainCircuit,
  aggregation: GitMerge,
  output: ShieldCheck,
};

const COMPONENT_CARDS = [
  {
    nodeId: 'client',
    num: '01',
    title: 'Client Application',
    role: 'Stub Invocation',
    bg: 'bg-[#EEF2FF] border-indigo-200',
    tag: 'bg-indigo-600 text-white',
    detail:
      'Constructs message payloads, validates constraints, and executes classify(message) on the remote proxy reference.',
  },
  {
    nodeId: 'registry',
    num: '02',
    title: 'Java RMI Registry',
    role: 'Service Discovery',
    bg: 'bg-[#F0F9FF] border-sky-200',
    tag: 'bg-sky-700 text-white',
    detail:
      'Runs on port 1099 (default) to map symbolic names like "SpamService" to active remote classifier stubs.',
  },
  {
    nodeId: 'remote-services',
    num: '03',
    title: 'Remote Interface (SpamService)',
    role: 'Distributed Contract',
    bg: 'bg-[#FFFBEB] border-amber-200',
    tag: 'bg-amber-600 text-white',
    detail:
      'Extends java.rmi.Remote and declares RemoteException-aware method signatures shared by client and server JVMs.',
  },
  {
    nodeId: 'remote-services',
    num: '04',
    title: 'Classifier Server Instances',
    role: 'Modular Workers',
    bg: 'bg-[#ECFDF5] border-emerald-200',
    tag: 'bg-emerald-700 text-white',
    detail:
      'Stateless remote server JVMs exporting UnicastRemoteObject stubs to handle concurrent classification traffic.',
  },
  {
    nodeId: 'naive-bayes',
    num: '05',
    title: 'Naive Bayes Model',
    role: 'Hasnain-NB Scoring',
    bg: 'bg-[#FFF1F2] border-rose-200',
    tag: 'bg-rose-600 text-white',
    detail:
      'Computes Laplace-smoothed word likelihoods in log space to score incoming token distributions.',
  },
  {
    nodeId: 'aggregation',
    num: '06',
    title: 'Result Aggregation',
    role: 'Verdict Synthesis',
    bg: 'bg-[#F1F5F9] border-slate-300',
    tag: 'bg-[#0F172A] text-white',
    detail:
      'Normalizes posteriors or reconciles responses from multiple worker nodes into a deterministic SPAM/HAM decision.',
  },
];

const TRACE_MESSAGES = [
  '[01 Client] Validated payload -> LocateRegistry.getRegistry("localhost", 1099)',
  '[02 Registry] Resolved stub reference for binding "SpamService"',
  '[03 Remote Stub] Marshaled String payload over JRMP/TCP -> hasnain-rmi-02',
  '[04 Hasnain-NB] Scored tokens in log space (α = 1.0 Laplace)',
  '[05 Aggregator] Normalized posteriors via log-sum-exp consensus',
  '[06 Verdict] Returned SPAM / HAM verdict to caller JVM (17 ms demo)',
];

export const ArchitectureSection: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNodeSpec>(
    ARCHITECTURE_FLOW_NODES[0]
  );
  const [simulatingStep, setSimulatingStep] = useState<number | null>(null);
  const [packetLogs, setPacketLogs] = useState<string[]>([TRACE_MESSAGES[0]]);
  const timerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleSelectNode = (node: ArchitectureNodeSpec, index: number) => {
    setSelectedNode(node);
    setPacketLogs(TRACE_MESSAGES.slice(0, index + 1));
  };

  const handleSimulateFlow = () => {
    if (simulatingStep !== null) return;
    let current = 0;
    setSimulatingStep(0);
    setSelectedNode(ARCHITECTURE_FLOW_NODES[0]);
    setPacketLogs([TRACE_MESSAGES[0]]);

    timerRef.current = window.setInterval(() => {
      current += 1;
      if (current >= ARCHITECTURE_FLOW_NODES.length) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        window.setTimeout(() => setSimulatingStep(null), 500);
        return;
      }
      setSimulatingStep(current);
      setSelectedNode(ARCHITECTURE_FLOW_NODES[current]);
      setPacketLogs(TRACE_MESSAGES.slice(0, current + 1));
    }, 520);
  };

  return (
    <section id="architecture" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Distributed Topology"
          title="Java RMI System Architecture"
          badge="Conceptual Architecture"
          description="Modular remote classification powered by Java Remote Method Invocation. Click any stage in the diagram or any of the 6 component cards below to inspect its role and live JRMP call trace."
        />

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] shadow-[0_20px_50px_-24px_rgba(15,23,42,0.12)]">
          <div className="grid divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: Interactive Vertical Flow */}
            <div className="bg-white p-6 lg:col-span-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-bold tracking-wide text-slate-900 uppercase">
                    RMI Execution Flow
                  </span>
                  <p className="text-xs text-slate-500">
                    Click any node to inspect · Simulate JRMP packet transmission
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateFlow}
                  disabled={simulatingStep !== null}
                  className="btn-dark inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>
                    {simulatingStep !== null ? 'Transmitting…' : 'Simulate Flow'}
                  </span>
                </button>
              </div>

              <div className="flex flex-col items-center">
                {ARCHITECTURE_FLOW_NODES.map((node, index) => {
                  const Icon = NODE_ICONS[node.id] ?? ServerCog;
                  const isSelected = selectedNode.id === node.id;
                  const isPulsing = simulatingStep === index;

                  return (
                    <React.Fragment key={node.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectNode(node, index)}
                        aria-pressed={isSelected}
                        className={`pressable group relative flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left ${
                          isSelected || isPulsing
                            ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-md'
                            : 'border-slate-200 bg-[#F8FAFC] text-slate-900 hover:border-slate-300 hover:bg-slate-100/80'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-150 ${
                              isSelected || isPulsing
                                ? 'bg-indigo-500 text-white'
                                : 'bg-white text-slate-700 ring-1 ring-slate-200'
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span
                                className={`tabular text-[11px] font-bold ${
                                  isSelected || isPulsing ? 'text-sky-300' : 'text-indigo-600'
                                }`}
                              >
                                {node.step}
                              </span>
                              <span className="text-sm font-bold">{node.title}</span>
                            </div>
                            <div
                              className={`text-xs ${
                                isSelected || isPulsing ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {node.subtitle}
                            </div>
                          </div>
                        </div>

                        <span
                          className={`hidden rounded-full px-2.5 py-1 text-[10px] font-bold sm:inline-block ${
                            isSelected || isPulsing
                              ? 'bg-white/15 text-white'
                              : 'bg-white text-slate-600 ring-1 ring-slate-200'
                          }`}
                        >
                          {node.badge}
                        </span>
                      </button>

                      {index < ARCHITECTURE_FLOW_NODES.length - 1 && (
                        <div className="relative my-0.5 flex h-6 items-center justify-center">
                          <div className="h-full w-0.5 bg-slate-300" />
                          {!reduceMotion && (
                            <motion.div
                              animate={{
                                y: [-7, 7],
                                opacity: [0.3, 1, 0.3],
                              }}
                              transition={{
                                duration: 1.4,
                                repeat: Infinity,
                                delay: index * 0.2,
                                ease: 'easeInOut',
                              }}
                              className="absolute h-2 w-2 rounded-full bg-indigo-600"
                            />
                          )}
                          <ArrowDown className="absolute -bottom-1 h-3 w-3 text-slate-500" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Right: Node Inspector + Live JRMP Log + Scope Boundary */}
            <div className="flex flex-col justify-between gap-5 p-6 lg:col-span-6">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div>
                    <span className="tabular text-xs font-bold text-indigo-600 uppercase">
                      Stage {selectedNode.step} · Architecture Inspector
                    </span>
                    <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                      {selectedNode.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF2FF] px-3 py-1.5 font-mono text-xs font-semibold text-indigo-800">
                    <FileCode2 className="h-3.5 w-3.5" />
                    <span>{selectedNode.javaArtifact}</span>
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-700">
                  {selectedNode.description}
                </p>

                <div className="mt-5 space-y-2.5">
                  <div className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                    Technical Responsibilities
                  </div>
                  {selectedNode.technicalDetails.map((detail, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-700"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Live JRMP Packet Console */}
              <div className="rounded-2xl bg-[#0F172A] p-4 font-mono text-[11px] text-slate-200">
                <div className="mb-2 flex items-center gap-2 font-sans text-xs font-bold text-sky-300 uppercase">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Conceptual JRMP Trace Log</span>
                </div>
                <div className="space-y-1">
                  {packetLogs.map((log, i) => (
                    <div
                      key={i}
                      className={
                        i === packetLogs.length - 1 ? 'text-emerald-300' : 'text-slate-400'
                      }
                    >
                      {log}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-amber-300 bg-[#FFFBEB] p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                  <div>
                    <h4 className="text-sm font-bold text-amber-950">
                      Architectural Scope: Transport vs. Model Lifecycle
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-amber-900">
                      <strong>Java RMI enables remote method calls</strong> between distributed
                      JVMs, while <strong>model training and distribution require separate implementation</strong>{' '}
                      across classifier nodes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clickable Colorful 6-Block Component Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENT_CARDS.map((comp) => {
            const isSelected = selectedNode.id === comp.nodeId;
            return (
              <button
                key={comp.num}
                type="button"
                onClick={() => {
                  const idx = ARCHITECTURE_FLOW_NODES.findIndex(
                    (n) => n.id === comp.nodeId
                  );
                  if (idx >= 0) handleSelectNode(ARCHITECTURE_FLOW_NODES[idx], idx);
                }}
                className={`pressable studio-card-hover cursor-pointer rounded-2xl border p-5 text-left ${
                  comp.bg
                } ${isSelected ? 'ring-2 ring-[#0F172A]' : ''}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="tabular text-xs font-extrabold text-slate-800">
                    COMPONENT {comp.num}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${comp.tag}`}>
                    {comp.role}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{comp.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {comp.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
