import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Network,
  Cpu,
  Server,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import { NetworkBackground } from './NetworkBackground';

const STATUS_ITEMS = [
  {
    label: 'Classification Engine',
    value: 'Ready (demo mode)',
    icon: Cpu,
    pillStyle: 'bg-emerald-100 text-emerald-800',
    dotColor: 'bg-emerald-500',
  },
  {
    label: 'RMI Architecture',
    value: 'Conceptual',
    icon: Network,
    pillStyle: 'bg-sky-100 text-sky-800',
    dotColor: 'bg-sky-500',
  },
  {
    label: 'Classifier Nodes',
    value: 'Demo visualization',
    icon: Server,
    pillStyle: 'bg-amber-100 text-amber-800',
    dotColor: 'bg-amber-500',
  },
  {
    label: 'Detection Model',
    value: 'Naive Bayes (Hasnain-NB)',
    icon: ShieldCheck,
    pillStyle: 'bg-indigo-100 text-indigo-800',
    dotColor: 'bg-indigo-600',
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
      className="relative flex min-h-screen items-center overflow-hidden bg-[#F8FAFC] pt-28 pb-16"
    >
      {/* Vivid Soft Studio Color Washes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-sky-200/55 blur-[110px]" />
        <div className="absolute top-1/4 right-0 h-[440px] w-[440px] rounded-full bg-indigo-200/50 blur-[120px]" />
        <div className="absolute -bottom-32 left-1/3 h-[380px] w-[460px] rounded-full bg-emerald-100/60 blur-[110px]" />
      </div>

      {/* Subtle Interactive Geometric Node Mesh */}
      <NetworkBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: HERO_EASE }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-indigo-200 bg-white/90 px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              <span className="text-xs font-bold tracking-wide text-slate-800">
                Created by Shaik Hasnain · Hasnain-NB v2.0
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
              Intelligent Spam Detection.{' '}
              <span className="text-indigo-600">Decentralized by Design.</span>
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-slate-600 sm:text-lg">
              A distributed AI-powered spam filtering engine using Java RMI and Naive
              Bayes classification to identify unwanted messages through modular remote
              classifier services.
            </p>

            {/* Primary & Secondary CTAs (Dark Signature Button) */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#detector')}
                className="btn-dark group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <span>Launch Spam Detector</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#architecture')}
                className="pressable inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm hover:border-slate-400 hover:bg-slate-50"
              >
                <Network className="h-4 w-4 text-indigo-600" />
                <span>Explore Architecture</span>
              </button>
            </div>

            {/* Vivid Colorful Content Blocks Strip */}
            <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-indigo-200 bg-[#EEF2FF] px-4 py-3.5">
                <div className="text-[11px] font-bold tracking-wide text-indigo-700 uppercase">
                  Custom Model
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  Hasnain-NB v2.0
                </div>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-[#ECFDF5] px-4 py-3.5">
                <div className="text-[11px] font-bold tracking-wide text-emerald-800 uppercase">
                  RPC Transport
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  Java RMI (1099)
                </div>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-[#FFFBEB] px-4 py-3.5">
                <div className="text-[11px] font-bold tracking-wide text-amber-800 uppercase">
                  Numeric Guard
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  Laplace α = 1.0
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Vivid Editorial Status Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.06, ease: HERO_EASE }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.14)]">
              {/* Vivid Indigo Top Header */}
              <div className="flex items-center justify-between bg-[#4F46E5] px-6 py-4 text-white">
                <div className="flex items-center gap-2.5">
                  <Activity className="h-4.5 w-4.5 text-indigo-100" />
                  <span className="text-sm font-bold tracking-tight">
                    System Status Console
                  </span>
                </div>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                  Simulated Demo Data
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="space-y-3">
                  {STATUS_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center justify-between rounded-2xl border border-slate-200/85 bg-[#F8FAFC] px-4 py-3 transition-colors duration-150 hover:border-slate-300 hover:bg-white"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-800 shadow-sm ring-1 ring-slate-200/80">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                            {item.label}
                          </span>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${item.pillStyle}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${item.dotColor}`} />
                          {item.value}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Stub Contract Summary */}
                <div className="mt-5 rounded-2xl bg-[#0F172A] p-4 text-white">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-300">Remote Contract</span>
                    <span className="font-mono font-semibold text-sky-300">
                      SpamService.classify(msg)
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Author: Shaik Hasnain</span>
                    <span>Conceptual JRMP · Demo Mode</span>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-900">Demo Notice:</strong> Status
                  indicators display simulated telemetry. The interactive detector below
                  runs <strong className="text-indigo-700">Hasnain-NB v2.0</strong> in
                  your browser alongside an integration-ready Java RMI gateway stub.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
