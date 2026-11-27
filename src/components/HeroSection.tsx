import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Network,
  Cpu,
  Server,
  ShieldCheck,
  Sparkles,
  Activity,
} from 'lucide-react';
import { NetworkBackground } from './NetworkBackground';

const STATUS_ITEMS = [
  {
    label: 'Classification Engine',
    value: 'Ready (demo mode)',
    icon: Cpu,
    dotColor: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]',
    accent: 'text-emerald-300',
  },
  {
    label: 'RMI Architecture',
    value: 'Conceptual',
    icon: Network,
    dotColor: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]',
    accent: 'text-cyan-300',
  },
  {
    label: 'Classifier Nodes',
    value: 'Demo visualization',
    icon: Server,
    dotColor: 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]',
    accent: 'text-blue-300',
  },
  {
    label: 'Detection Model',
    value: 'Naive Bayes',
    icon: ShieldCheck,
    dotColor: 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]',
    accent: 'text-violet-300',
  },
];

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Ambient Radial Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute top-1/3 right-1/5 h-[440px] w-[440px] rounded-full bg-cyan-500/12 blur-[120px]" />
        <div className="absolute -bottom-32 left-1/2 h-[400px] w-[480px] -translate-x-1/2 rounded-full bg-violet-600/12 blur-[140px]" />
      </div>

      {/* Subtle grid + Animated server node mesh */}
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" />
      <NetworkBackground />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#070A12] to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span className="font-mono text-xs font-medium tracking-wider text-cyan-200 uppercase">
                Decentralized Spam Filter Engine · Java RMI + AI/ML
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Intelligent Spam Detection.{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Decentralized by Design.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              A distributed AI-powered spam filtering engine using Java RMI and Naive
              Bayes classification to identify unwanted messages through modular remote
              classifier services.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#detector')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_100%] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-4px_rgba(34,211,238,0.55)] transition-all duration-300 hover:bg-right hover:shadow-[0_0_40px_rgba(34,211,238,0.75)]"
              >
                Launch Spam Detector
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#architecture')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white"
              >
                <Network className="h-4 w-4 text-cyan-400" />
                Explore Architecture
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span className="flex items-center gap-2 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                Java RMI Remote Interface
              </span>
              <span className="flex items-center gap-2 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Multinomial Naive Bayes
              </span>
              <span className="flex items-center gap-2 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                Laplace Smoothing & Log Probabilities
              </span>
            </div>
          </motion.div>

          {/* Right Live-Looking System Status Panel */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden rounded-2xl p-6">
              {/* Top glowing border hairline */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

              <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2.5">
                  <Activity className="h-4 w-4 text-cyan-400" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                    System Status Console
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-300">
                  SIMULATED DEMO DATA
                </span>
              </div>

              <div className="space-y-3">
                {STATUS_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#070A12]/65 px-4 py-3 transition-colors hover:border-slate-700"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 text-slate-300">
                          <Icon className="h-4 w-4 text-cyan-300" />
                        </div>
                        <span className="text-sm font-medium text-slate-300">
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

              {/* Simulated RMI Topology Mini Readout */}
              <div className="mt-5 rounded-xl border border-slate-800/70 bg-slate-950/70 p-3.5">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>DISPATCH INTERFACE</span>
                  <span className="text-cyan-400">SpamService.classify(msg)</span>
                </div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
                  <span>RMI Port: 1099 (Conceptual)</span>
                  <span className="text-slate-400">α = 1.0 Laplace</span>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-300">Demo Notice:</span>{' '}
                Status indicators represent simulated architecture telemetry for frontend
                demonstration. The live spam detector below runs an illustrative browser
                Naive Bayes engine with a Java RMI service adapter ready for backend integration.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
