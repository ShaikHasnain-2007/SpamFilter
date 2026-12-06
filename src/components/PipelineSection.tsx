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
    <section id="pipeline" className="relative border-t border-slate-900/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Inference Workflow"
          title="End-to-End Classification Pipeline"
          description="Every message passes through eight deterministic stages from raw input to final verdict. Select any stage below to inspect its data transformation and numerical safeguards."
        />

        {/* Horizontal Animated 8-Stage Pipeline */}
        <div className="glass-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-stretch gap-2 overflow-x-auto pb-3">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`pressable relative flex min-w-[140px] flex-1 cursor-pointer flex-col justify-between rounded-xl border p-3.5 text-left ${
                      isActive
                        ? 'border-cyan-400/65 bg-cyan-500/16 shadow-[0_8px_22px_-8px_rgba(34,211,238,0.4)]'
                        : 'border-slate-800/90 bg-[#070B16]/85 hover:border-slate-700 hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className={`tabular font-mono text-[11px] font-semibold ${
                          isActive ? 'text-cyan-300' : 'text-slate-400'
                        }`}
                      >
                        0{stage.index}
                      </span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                      )}
                    </div>
                    <div className="text-xs font-semibold text-white">
                      {stage.shortTitle}
                    </div>
                  </button>

                  {idx < PIPELINE_STAGES.length - 1 && (
                    <div className="flex shrink-0 items-center justify-center text-cyan-400/70">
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
            className="mt-5 rounded-xl border border-slate-800/90 bg-[#060912] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div>
                <span className="tabular font-mono text-xs text-cyan-400">
                  STAGE 0{activeStage.index} / 08
                </span>
                <h3 className="text-lg font-bold text-white">{activeStage.title}</h3>
              </div>
              <span className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-[11px] text-slate-300">
                Click stages above to step through
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-300">{activeStage.summary}</p>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
                <div className="mb-1 font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  Stage Input
                </div>
                <div className="font-mono text-xs text-slate-200 break-words">
                  {activeStage.inputSample}
                </div>
              </div>
              <div className="rounded-xl border border-cyan-500/25 bg-cyan-950/20 p-3.5">
                <div className="mb-1 font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                  Stage Output
                </div>
                <div className="font-mono text-xs text-cyan-100 break-words">
                  {activeStage.outputSample}
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              <span className="font-semibold text-white">Engineering Detail: </span>
              {activeStage.technicalNote}
            </p>
          </motion.div>
        </div>

        {/* Numerical Safety Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="glass-card glass-card-hover rounded-2xl p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/15 text-blue-300">
              <Sigma className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Log Probabilities</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Multiplying dozens of small token probabilities collapses IEEE-754 doubles toward
              zero. Converting products into sums of logarithms preserves precision across
              arbitrarily long emails:
            </p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-[#050811] px-3 py-2 font-mono text-[11px] text-cyan-300">
              log P(c) + Σ count(wᵢ) · log P(wᵢ | c)
            </div>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/15 text-cyan-300">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Laplace Smoothing</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Adds a pseudocount α (typically α = 1.0) to every token frequency in the
              vocabulary |V|, regularizing rare words and ensuring smooth likelihood estimates:
            </p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-[#050811] px-3 py-2 font-mono text-[11px] text-cyan-300">
              P(wᵢ | c) = (count(wᵢ, c) + α) / (N_c + α · |V|)
            </div>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
              <Ban className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white">
              Zero-Probability Prevention
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Without smoothing, a single unseen token yields P(w | c) = 0, wiping out the
              entire posterior score regardless of other evidence. Smoothing + log-sum-exp
              eliminates undefined log(0) faults.
            </p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-[#050811] px-3 py-2 font-mono text-[11px] text-violet-300">
              unseen token ⇒ α / (N_c + α · |V|) &gt; 0
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
