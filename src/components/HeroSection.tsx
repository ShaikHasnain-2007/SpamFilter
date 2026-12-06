import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Network,
  Cpu,
  Server,
  ShieldCheck,
  Terminal,
  Activity,
} from 'lucide-react';
import { NetworkBackground } from './NetworkBackground';

const STATUS_ITEMS = [
  {
    label: 'Classification Engine',
    value: 'Ready (demo mode)',
    icon: Cpu,
    dotColor: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]',
    accent: 'text-emerald-300',
  },
  {
    label: 'RMI Architecture',
    value: 'Conceptual',
    icon: Network,
    dotColor: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]',
    accent: 'text-cyan-300',
  },
  {
    label: 'Classifier Nodes',
    value: 'Demo visualization',
    icon: Server,
    dotColor: 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.85)]',
    accent: 'text-blue-300',
  },
  {
    label: 'Detection Model',
    value: 'Naive Bayes (Hasnain-NB)',
    icon: ShieldCheck,
    dotColor: 'bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.85)]',
    accent: 'text-cyan-200',
  },
];

const HERO_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-36 left-1/5 h-[460px] w-[460px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute top-1/3 right-1/6 h-[420px] w-[420px] rounded-full bg-blue-600/14 blur-[130px]" />
        <div className="absolute -bottom-32 left-1/2 h-[360px] w-[480px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[140px]" />
      </div>

      {/* Interactive Server Node & Packet Mesh */}
      <NetworkBackground />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#070A12] to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: HERO_EASE }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-cyan-500/30 bg-[#0A1122]/85 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-200 uppercase">
                Engineered by Shaik Hasnain · Hasnain-NB v2.0
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]">
              Intelligent Spam Detection.{' '}
              <span className="relative inline-block text-cyan-300">
                Decentralized by Design.
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1.5 h-[3px] rounded-full bg-cyan-400/55"
                />
              </span>
            </h1>

            <p className="mt-7 max-w-[60ch] text-base leading-relaxed text-slate-300 sm:text-lg">
              A distributed AI-powered spam filtering engine using Java RMI and Naive
              Bayes classification to identify unwanted messages through modular remote
              classifier services.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#detector')}
                className="pressable group inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_10px_30px_-6px_rgba(34,211,238,0.6)] hover:bg-cyan-300"
              >
                <span>Launch Spam Detector</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#architecture')}
                className="pressable inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl border border-slate-700/90 bg-[#0B1120]/85 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md hover:border-cyan-400/55 hover:bg-slate-800/90"
              >
                <Network className="h-4 w-4 text-cyan-300" />
                <span>Explore Architecture</span>
              </button>
            </div>

            {/* Architectural Spec Strip */}
            <div className="mt-10 grid max-w-xl grid-cols-1 divide-y divide-slate-800/80 overflow-hidden rounded-2xl border border-slate-800/85 bg-[#0A0F1E]/80 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="px-4 py-3.5">
                <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  Custom Model
                </div>
                <div className="mt-1 font-mono text-xs font-semibold text-cyan-300">
                  Hasnain-NB v2.0
                </div>
              </div>
              <div className="px-4 py-3.5">
                <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  RPC Transport
                </div>
                <div className="mt-1 font-mono text-xs font-semibold text-white">
                  Java RMI (Port 1099)
                </div>
              </div>
              <div className="px-4 py-3.5">
                <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  Numeric Guard
                </div>
                <div className="mt-1 font-mono text-xs font-semibold text-blue-300">
                  Log-Space + Laplace α=1
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Cybersecurity Telemetry Command Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.08, ease: HERO_EASE }}
            className="lg:col-span-5"
          >
            <div className="cyber-panel-elevated overflow-hidden rounded-2xl">
              {/* Terminal Window Bar */}
              <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#060913]/90 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
                  <span className="ml-2 font-mono text-[11px] font-medium text-slate-300">
                    hasnain-rmi://system-status
                  </span>
                </div>
                <span className="rounded-full border border-amber-500/35 bg-amber-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                  DEMO DATA
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-cyan-300" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                      System Status Console
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-300">
                    ● LIVE DEMO READY
                  </span>
                </div>

                <div className="space-y-2.5">
                  {STATUS_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center justify-between rounded-xl border border-slate-800/85 bg-[#060912]/80 px-4 py-3 transition-colors duration-150 hover:border-slate-700"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-cyan-300">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-xs font-medium text-slate-200 sm:text-sm">
                            {item.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${item.dotColor}`} />
                          <span className={`font-mono text-xs font-semibold ${item.accent}`}>
                            {item.value}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Stub Contract Footer */}
                <div className="mt-5 rounded-xl border border-slate-800/80 bg-[#05070E] p-3.5">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                      REMOTE CONTRACT
                    </span>
                    <span className="text-cyan-300">SpamService.classify(msg)</span>
                  </div>
                  <div className="tabular flex items-center justify-between font-mono text-[11px] text-slate-400">
                    <span>Author: Shaik Hasnain</span>
                    <span>Conceptual JRMP · Demo Mode</span>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-400">
                  <span className="font-semibold text-slate-200">Demo Notice:</span>{' '}
                  Telemetry values are simulated for visualization. Below, the live
                  detector runs <strong className="text-cyan-200">Hasnain-NB v2.0</strong>{' '}
                  in-browser alongside an API-ready Java RMI gateway adapter.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
