import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
    role: 'Statistical Inference',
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

  const handleSimulateFlow = () => {
    if (simulatingStep !== null) return;
    let current = 0;
    setSimulatingStep(0);
    setSelectedNode(ARCHITECTURE_FLOW_NODES[0]);

    const timer = window.setInterval(() => {
      current += 1;
      if (current >= ARCHITECTURE_FLOW_NODES.length) {
        window.clearInterval(timer);
        setTimeout(() => setSimulatingStep(null), 700);
        return;
      }
      setSimulatingStep(current);
      setSelectedNode(ARCHITECTURE_FLOW_NODES[current]);
    }, 650);
  };

  return (
    <section id="architecture" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Distributed Topology"
          title="Java RMI System Architecture"
          badge="CONCEPTUAL ARCHITECTURE"
          description="Modular remote classification powered by Java Remote Method Invocation. Click any layer in the transmission path or run a simulated request trace to inspect how messages move from client to final verdict."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Vertical Flow Diagram */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div>
                <span className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                  RMI Execution Flow
                </span>
                <p className="text-xs text-slate-400">
                  Interactive vertical pipeline · Click any node to inspect
                </p>
              </div>

              <button
                type="button"
                onClick={handleSimulateFlow}
                disabled={simulatingStep !== null}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-200 transition-all hover:bg-cyan-500/25 disabled:opacity-60"
              >
                <Play className="h-3.5 w-3.5" />
                {simulatingStep !== null ? 'Transmitting Packet…' : 'Simulate Flow'}
              </button>
            </div>

            <div className="flex flex-col items-center">
              {ARCHITECTURE_FLOW_NODES.map((node, index) => {
                const Icon = NODE_ICONS[node.id] ?? ServerCog;
                const isSelected = selectedNode.id === node.id;
                const isPulsing = simulatingStep === index;

                return (
                  <React.Fragment key={node.id}>
                    <motion.button
                      type="button"
                      onClick={() => setSelectedNode(node)}
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.99 }}
                      className={`group relative flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                        isSelected || isPulsing
                          ? 'border-cyan-400/60 bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-violet-500/10 shadow-[0_0_28px_-8px_rgba(34,211,238,0.5)]'
                          : 'border-slate-800/90 bg-[#070B16]/85 hover:border-slate-700 hover:bg-slate-900/80'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                            isSelected || isPulsing
                              ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-300'
                              : 'border-slate-800 bg-slate-900 text-slate-400 group-hover:text-cyan-300'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-cyan-400">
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
                    </motion.button>

                    {index < ARCHITECTURE_FLOW_NODES.length - 1 && (
                      <div className="relative my-1 flex h-7 items-center justify-center">
                        <div className="h-full w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/40 to-cyan-400/60" />
                        <motion.div
                          animate={{
                            y: [-8, 8],
                            opacity: [0.2, 1, 0.2],
                          }}
                          transition={{
                            duration: 1.4,
                            repeat: Infinity,
                            delay: index * 0.2,
                            ease: 'easeInOut',
                          }}
                          className="absolute h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.95)]"
                        />
                        <ArrowDown className="absolute -bottom-1 h-3 w-3 text-cyan-400/80" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Right: Node Inspector & Important Boundary Note */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <span className="font-mono text-xs text-cyan-400">
                    STAGE {selectedNode.step} · ARCHITECTURE INSPECTOR
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {selectedNode.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-300">
                  <FileCode2 className="h-3.5 w-3.5" />
                  {selectedNode.javaArtifact}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">
                {selectedNode.description}
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Technical Responsibilities
                </div>
                {selectedNode.technicalDetails.map((detail, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-800/70 bg-slate-950/60 px-3.5 py-2.5 text-xs leading-relaxed text-slate-300"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Crucial architectural scope disclaimer */}
            <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-slate-900/80 to-[#070A12] p-5">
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

        {/* 6 Separate Component Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENT_CARDS.map((comp) => (
            <div
              key={comp.num}
              className="glass-card glass-card-hover rounded-2xl p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-cyan-400">
                  COMPONENT {comp.num}
                </span>
                <span className="rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  {comp.role}
                </span>
              </div>
              <h3 className="text-base font-semibold text-white">{comp.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {comp.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
