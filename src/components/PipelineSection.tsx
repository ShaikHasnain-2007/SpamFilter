import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, Shield, Sigma, Ban } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PIPELINE_STAGES } from '../data/architectureData';

export const PipelineSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = PIPELINE_STAGES[activeIndex];
  const reduceMotion = useReducedMotion();

  return (
    <section id="pipeline" className="relative bg-[#ECFDF5]/65 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Inference Workflow"
          title="End-to-End Classification Pipeline"
          description="Every message passes through eight deterministic stages from raw input to final verdict. Select any stage below to inspect its data transformation and numerical safeguards."
        />

        {/* Horizontal 8-Stage Pipeline */}
        <div className="studio-card rounded-3xl p-5 sm:p-6">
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

          {/* Selected Stage Detail Panel */}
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
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
                Interactive Stage Debugger
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-700">{activeStage.summary}</p>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Stage Input
                </div>
                <div className="font-mono text-xs text-slate-800 break-words">
                  {activeStage.inputSample}
                </div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-4">
                <div className="mb-1.5 text-[11px] font-bold tracking-wider text-emerald-800 uppercase">
                  Stage Output
                </div>
                <div className="font-mono text-xs font-semibold text-emerald-950 break-words">
                  {activeStage.outputSample}
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-600">
              <strong className="text-slate-900">Engineering Detail: </strong>
              {activeStage.technicalNote}
            </p>
          </motion.div>
        </div>

        {/* Colorful Numerical Safety Blocks */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="studio-card-hover rounded-2xl border border-indigo-200 bg-[#EEF2FF] p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Sigma className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Log Probabilities</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Multiplying dozens of small token probabilities collapses IEEE-754 doubles toward
              zero. Converting products into sums of logarithms preserves precision across
              arbitrarily long emails:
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
              Adds a pseudocount α (typically α = 1.0) to every token frequency in the
              vocabulary |V|, regularizing rare words and ensuring smooth likelihood estimates:
            </p>
            <div className="mt-3 rounded-xl bg-[#ECFDF5] px-3.5 py-2.5 font-mono text-[11px] font-semibold text-emerald-950 ring-1 ring-emerald-200">
              P(wᵢ | c) = (count(wᵢ, c) + α) / (N_c + α · |V|)
            </div>
          </div>

          <div className="studio-card-hover rounded-2xl border border-amber-200 bg-[#FFFBEB] p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white">
              <Ban className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Zero-Probability Prevention
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Without smoothing, a single unseen token yields P(w | c) = 0, wiping out the
              entire posterior score regardless of other evidence. Smoothing + log-sum-exp
              eliminates undefined log(0) faults.
            </p>
            <div className="mt-3 rounded-xl bg-white px-3.5 py-2.5 font-mono text-[11px] font-semibold text-amber-950 ring-1 ring-amber-200">
              unseen token ⇒ α / (N_c + α · |V|) &gt; 0
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
