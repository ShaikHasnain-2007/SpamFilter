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
    num: '01',
    title: 'Client Application',
    role: 'Stub Invocation',
    detail:
      'Constructs message payloads, validates constraints, and executes classify(message) on the remote proxy reference.',
  },
  {
    num: '02',
    title: 'Java RMI Registry',
    role: 'Service Discovery',
    detail:
      'Runs on port 1099 (default) to map symbolic names like "SpamService" to active remote classifier stubs.',
  },
  {
    num: '03',
    title: 'Remote Interface (SpamService)',
    role: 'Distributed Contract',
    detail:
      'Extends java.rmi.Remote and declares RemoteException-aware method signatures shared by client and server JVMs.',
  },
  {
    num: '04',
    title: 'Classifier Server Instances',
    role: 'Modular Workers',
    detail:
      'Stateless remote server JVMs exporting UnicastRemoteObject stubs to handle concurrent classification traffic.',
  },
  {
    num: '05',
    title: 'Naive Bayes Model',
    role: 'Hasnain-NB Scoring',
    detail:
      'Computes Laplace-smoothed word likelihoods in log space to score incoming token distributions.',
  },
  {
    num: '06',
    title: 'Result Aggregation',
    role: 'Verdict Synthesis',
    detail:
      'Normalizes posteriors or reconciles responses from multiple worker nodes into a deterministic SPAM/HAM decision.',
  },
];

export const ArchitectureSection: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNodeSpec>(
    ARCHITECTURE_FLOW_NODES[0]
  );
  const [simulatingStep, setSimulatingStep] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleSimulateFlow = () => {
    if (simulatingStep !== null) return;
    let current = 0;
    setSimulatingStep(0);
    setSelectedNode(ARCHITECTURE_FLOW_NODES[0]);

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
    }, 550);
  };

  return (
    <section id="architecture" className="relative border-t border-slate-900/90 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Distributed Topology"
          title="Java RMI System Architecture"
          badge="CONCEPTUAL ARCHITECTURE"
          description="Modular remote classification powered by Java Remote Method Invocation. Click any layer in the transmission path or simulate a request packet trace to inspect how messages move from client to final verdict."
        />

        <div className="cyber-panel overflow-hidden rounded-3xl">
          <div className="grid divide-y divide-slate-800/80 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: Interactive Vertical Topology Conduit */}
            <div className="p-6 lg:col-span-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                    RMI Execution Flow
                  </span>
                  <p className="text-xs text-slate-400">
                    Click any layer to inspect · Simulate JRMP packet transmission
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateFlow}
                  disabled={simulatingStep !== null}
                  className="pressable inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-cyan-400/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 hover:bg-cyan-400/25 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>
                    {simulatingStep !== null ? 'Transmitting Packet…' : 'Simulate Flow'}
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
                        onClick={() => setSelectedNode(node)}
                        aria-pressed={isSelected}
                        className={`pressable group relative flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left ${
                          isSelected || isPulsing
                            ? 'border-cyan-400/65 bg-cyan-500/14 shadow-[0_8px_24px_-8px_rgba(34,211,238,0.4)]'
                            : 'border-slate-800/90 bg-[#060912]/90 hover:border-slate-700 hover:bg-slate-900/85'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 ${
                              isSelected || isPulsing
                                ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-300'
                                : 'border-slate-800 bg-slate-900 text-slate-300 group-hover:text-cyan-300'
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="tabular font-mono text-[10px] font-semibold text-cyan-400">
                                {node.step}
                              </span>
                              <span className="text-sm font-semibold text-white">
                                {node.title}
                              </span>
                            </div>
                            <div className="text-xs text-slate-400">{node.subtitle}</div>
                          </div>
                        </div>

                        <span className="hidden rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-[10px] text-slate-300 sm:inline-block">
                          {node.badge}
                        </span>
                      </button>

                      {index < ARCHITECTURE_FLOW_NODES.length - 1 && (
                        <div className="relative my-0.5 flex h-6 items-center justify-center">
                          <div className="h-full w-px bg-cyan-400/40" />
                          {!reduceMotion && (
                            <motion.div
                              animate={{
                                y: [-7, 7],
                                opacity: [0.25, 1, 0.25],
                              }}
                              transition={{
                                duration: 1.4,
                                repeat: Infinity,
                                delay: index * 0.2,
                                ease: 'easeInOut',
                              }}
                              className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                            />
                          )}
                          <ArrowDown className="absolute -bottom-1 h-3 w-3 text-cyan-400/80" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Right: Node Inspector & Scope Boundary */}
            <div className="flex flex-col justify-between gap-6 bg-[#060912]/70 p-6 lg:col-span-6">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                  <div>
                    <span className="tabular font-mono text-xs text-cyan-400">
                      STAGE {selectedNode.step} · ARCHITECTURE INSPECTOR
                    </span>
                    <h3 className="mt-1 text-2xl font-bold text-white">
                      {selectedNode.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/35 bg-blue-500/12 px-3 py-1 font-mono text-xs text-blue-300">
                    <FileCode2 className="h-3.5 w-3.5" />
                    <span>{selectedNode.javaArtifact}</span>
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {selectedNode.description}
                </p>

                <div className="mt-6 space-y-2.5">
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
                    Technical Responsibilities
                  </div>
                  {selectedNode.technicalDetails.map((detail, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-[#05070E] px-4 py-3 text-xs leading-relaxed text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="rounded-2xl border border-amber-500/30 bg-amber-950/15 p-5">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <h4 className="text-sm font-semibold text-amber-200">
                      Architectural Scope: Transport vs. Model Lifecycle
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      <strong>Java RMI enables remote method calls</strong> between distributed
                      JVMs (marshaling arguments, looking up stubs, and returning predictions),
                      while <strong>model training and distribution require separate implementation</strong>{' '}
                      — such as offline corpus training, serialized vocabulary artifacts, or a
                      dedicated parameter sync service across classifier nodes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Separate Component Specification Matrix */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENT_CARDS.map((comp) => (
            <div
              key={comp.num}
              className="glass-card glass-card-hover rounded-2xl p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="tabular font-mono text-xs font-semibold text-cyan-400">
                  COMPONENT {comp.num}
                </span>
                <span className="rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  {comp.role}
                </span>
              </div>
              <h3 className="text-base font-semibold text-white">{comp.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {comp.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
