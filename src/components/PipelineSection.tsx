import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, Shield, Sigma, Ban } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PIPELINE_STAGES } from '../data/architectureData';
import {
  normalizeAndTokenize,
  runDemoNaiveBayesClassification,
} from '../engine/naiveBayesDemo';

interface PipelineSectionProps {
  syncedMessage?: string;
}

export const PipelineSection: React.FC<PipelineSectionProps> = ({ syncedMessage }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [customInput, setCustomInput] = useState(
    'URGENT!! Claim $1000 FREE prize at http://promo.example!'
  );
  const [useSynced, setUseSynced] = useState(false);
  const [smoothingEnabled, setSmoothingEnabled] = useState(true);
  const reduceMotion = useReducedMotion();

  const effectiveMessage =
    useSynced && syncedMessage?.trim() ? syncedMessage.trim() : customInput;

  const liveStageData = useMemo(() => {
    const safeText = effectiveMessage.trim() || 'Empty payload';
    const { normalizedText, allTokens, extractedFeatures } =
      normalizeAndTokenize(safeText);
    const freqMap: Record<string, number> = {};
    for (const f of extractedFeatures) {
      freqMap[f] = (freqMap[f] ?? 0) + 1;
    }
    const result = runDemoNaiveBayesClassification(safeText);

    return [
      {
        input: `"${safeText.slice(0, 96)}${safeText.length > 96 ? '…' : ''}"`,
        output: `Validated UTF-8 String (${safeText.length} chars)`,
      },
      {
        input: `"${safeText.slice(0, 96)}${safeText.length > 96 ? '…' : ''}"`,
        output: `"${normalizedText || '(empty)'}"`,
      },
      {
        input: `"${normalizedText || '(empty)'}"`,
        output: `[${allTokens.slice(0, 10).map((t) => `"${t}"`).join(', ')}${
          allTokens.length > 10 ? ', …' : ''
        }]`,
      },
      {
        input: `${allTokens.length} raw tokens`,
        output: JSON.stringify(
          Object.fromEntries(Object.entries(freqMap).slice(0, 6))
        ),
      },
      {
        input: `${extractedFeatures.length} features + Log Priors`,
        output: `log P(SPAM|x) = ${result.trace.logPosteriorSpam.toFixed(
          2
        )} | log P(HAM|x) = ${result.trace.logPosteriorHam.toFixed(2)}`,
      },
      {
        input: `SpamService stub → ${result.nodeId}`,
        output: `Remote Verdict: ${result.label} (${result.latencyMs} ms demo)`,
      },
      {
        input: `Log-sum-exp posterior synthesis`,
        output: `SPAM: ${result.spamProbability}% | HAM: ${result.hamProbability}%`,
      },
      {
        input: `${result.label} (${result.confidence.toFixed(1)}% confidence)`,
        output: `Final Decision: ${result.label} — ${
          result.suspiciousKeywords.length > 0
            ? `Flagged [${result.suspiciousKeywords.slice(0, 4).join(', ')}]`
            : 'Legitimate contextual signals'
        }`,
      },
    ];
  }, [effectiveMessage]);

  const activeStage = PIPELINE_STAGES[activeIndex];
  const liveIO = liveStageData[activeIndex];

  return (
    <section id="pipeline" className="relative bg-[#ECFDF5]/65 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Inference Workflow"
          title="End-to-End Classification Pipeline"
          description="Step through all eight stages using live input. Edit the message below or sync directly with your Spam Detector input to watch each stage transform the payload in real time."
        />

        <div className="studio-card rounded-3xl p-5 sm:p-6">
          {/* Live Pipeline Test String Bar */}
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center">
            <input
              type="text"
              value={effectiveMessage}
              onChange={(e) => {
                setUseSynced(false);
                setCustomInput(e.target.value);
              }}
              aria-label="Live pipeline test message"
              placeholder="Type any sample text to trace through the 8 pipeline stages…"
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
            {syncedMessage && (
              <button
                type="button"
                onClick={() => setUseSynced((prev) => !prev)}
                aria-pressed={useSynced}
                className={`pressable cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold ${
                  useSynced
                    ? 'bg-[#0F172A] text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {useSynced ? 'Synced with Detector' : 'Sync Detector Text'}
              </button>
            )}
          </div>

          {/* 8-Stage Horizontal Selector */}
          <div className="flex items-stretch gap-2 overflow-x-auto pb-3">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`pressable relative flex min-w-[138px] flex-1 cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left ${
                      isActive
                        ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-md'
                        : 'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className={`tabular text-[11px] font-bold ${
                          isActive ? 'text-emerald-300' : 'text-slate-500'
                        }`}
                      >
                        0{stage.index}
                      </span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-emerald-400" />}
                    </div>
                    <div className="text-xs font-bold">{stage.shortTitle}</div>
                  </button>

                  {idx < PIPELINE_STAGES.length - 1 && (
                    <div className="flex shrink-0 items-center justify-center text-slate-400">
                      {reduceMotion ? (
                        <ChevronRight className="h-4 w-4" />
                      ) : (
                        <motion.div
                          animate={{ x: [0, 3, 0], opacity: [0.45, 1, 0.45] }}
                          transition={{
                            duration: 1.4,
                            repeat: Infinity,
                            delay: idx * 0.15,
                          }}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </motion.div>
                      )}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Live Stage Detail Panel */}
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mt-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <span className="tabular text-xs font-bold text-emerald-700 uppercase">
                  Stage 0{activeStage.index} / 08
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {activeStage.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === 0 ? PIPELINE_STAGES.length - 1 : prev - 1
                    )
                  }
                  className="pressable cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % PIPELINE_STAGES.length)
                  }
                  className="btn-dark cursor-pointer rounded-lg px-3 py-1 text-xs font-bold"
                >
                  Next Stage
                </button>
              </div>
            </div>

            <p className="mt-3 text-sm text-slate-700">{activeStage.summary}</p>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Live Stage Input
                </div>
                <div className="font-mono text-xs text-slate-800 break-words">
                  {liveIO.input}
                </div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-4">
                <div className="mb-1.5 text-[11px] font-bold tracking-wider text-emerald-800 uppercase">
                  Live Stage Output
                </div>
                <div className="font-mono text-xs font-semibold text-emerald-950 break-words">
                  {liveIO.output}
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-600">
              <strong className="text-slate-900">Engineering Detail: </strong>
              {activeStage.technicalNote}
            </p>
          </motion.div>
        </div>

        {/* Interactive Numerical Safety Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="studio-card-hover rounded-2xl border border-indigo-200 bg-[#EEF2FF] p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Sigma className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Log Probabilities</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Converting products into sums of logarithms prevents floating-point underflow
              across long token sequences:
            </p>
            <div className="mt-3 rounded-xl bg-white px-3.5 py-2.5 font-mono text-[11px] font-semibold text-indigo-900 ring-1 ring-indigo-200">
              log P(c) + Σ count(wᵢ) · log P(wᵢ | c)
            </div>
          </div>

          <div className="studio-card-hover rounded-2xl border border-emerald-200 bg-white p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Laplace Smoothing</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Adds pseudocount α to every token frequency in vocabulary |V|, regularizing
              unseen or rare tokens:
            </p>
            <div className="mt-3 rounded-xl bg-[#ECFDF5] px-3.5 py-2.5 font-mono text-[11px] font-semibold text-emerald-950 ring-1 ring-emerald-200">
              P(wᵢ | c) = (count(wᵢ, c) + α) / (N_c + α · |V|)
            </div>
          </div>

          {/* Interactive Zero-Probability Toggle Card */}
          <div className="studio-card-hover rounded-2xl border border-amber-200 bg-[#FFFBEB] p-6">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white">
                <Ban className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => setSmoothingEnabled((prev) => !prev)}
                className="btn-dark cursor-pointer rounded-lg px-3 py-1 text-[11px] font-bold"
              >
                {smoothingEnabled ? 'Test α = 0 (Unsafe)' : 'Restore α = 1.0'}
              </button>
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Zero-Probability Prevention
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Unseen word <code className="font-mono font-bold">&quot;cryptovault&quot;</code>{' '}
              (count = 0):
            </p>
            <div
              className={`mt-3 rounded-xl px-3.5 py-2.5 font-mono text-[11px] font-bold ${
                smoothingEnabled
                  ? 'bg-emerald-100 text-emerald-950 ring-1 ring-emerald-300'
                  : 'bg-rose-100 text-rose-950 ring-1 ring-rose-300'
              }`}
            >
              {smoothingEnabled
                ? 'α = 1.0 ⇒ P = 0.0041 (log = -5.49, Safe)'
                : 'α = 0.0 ⇒ P = 0.0000 (log(0) = -Infinity!)'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
