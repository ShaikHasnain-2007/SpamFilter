import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  ShieldCheck,
  ScanSearch,
  Trash2,
  Sparkles,
  Plug,
  Cpu,
  AlertCircle,
  CheckCircle2,
  Terminal,
  SlidersHorizontal,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { DEMO_SAMPLE_MESSAGES } from '../engine/naiveBayesDemo';
import { spamClassifierService } from '../services/spamClassifierService';
import type { ClassificationResult, ProviderMode } from '../types/spam';

interface SpamDetectorDashboardProps {
  onNewClassification?: (result: ClassificationResult) => void;
}

const UI_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Renders message text with suspicious or legitimate tokens highlighted inline.
 */
const HighlightedMessagePreview: React.FC<{
  message: string;
  keywords: string[];
  variant: 'spam' | 'ham';
}> = ({ message, keywords, variant }) => {
  const keywordSet = useMemo(
    () => new Set(keywords.map((k) => k.toLowerCase())),
    [keywords]
  );

  const parts = message.split(/(\b[a-zA-Z0-9_]+\b|https?:\/\/\S+|www\.\S+)/g);

  return (
    <p className="font-mono text-xs leading-relaxed text-slate-300 sm:text-[13px]">
      {parts.map((part, idx) => {
        const lower = part.toLowerCase();
        const isUrl = /^https?:\/\/|^www\./i.test(part);
        const isMatch = keywordSet.has(lower) || (variant === 'spam' && isUrl);

        if (!isMatch) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }

        return (
          <mark
            key={idx}
            className={
              variant === 'spam'
                ? 'mx-0.5 rounded bg-rose-500/25 px-1.5 py-0.5 font-semibold text-rose-200 ring-1 ring-rose-500/40'
                : 'mx-0.5 rounded bg-emerald-500/20 px-1.5 py-0.5 font-semibold text-emerald-200 ring-1 ring-emerald-500/35'
            }
          >
            {part}
          </mark>
        );
      })}
    </p>
  );
};

export const SpamDetectorDashboard: React.FC<SpamDetectorDashboardProps> = ({
  onNewClassification,
}) => {
  const [message, setMessage] = useState<string>(DEMO_SAMPLE_MESSAGES[0].text);
  const [providerMode, setProviderMode] = useState<ProviderMode>('demo-local');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [showTrace, setShowTrace] = useState(false);

  const charCount = message.length;
  const wordCount = message.trim() ? message.trim().split(/\s+/).length : 0;

  const handleAnalyze = async () => {
    const trimmed = message.trim();
    if (!trimmed) {
      setErrorMsg('Enter or paste a message before running classification.');
      return;
    }

    setErrorMsg(null);
    setIsAnalyzing(true);
    try {
      const provider =
        providerMode === 'demo-local'
          ? spamClassifierService.demo
          : spamClassifierService.rmiGateway;
      const res = await provider.classify(trimmed);
      setResult(res);
      onNewClassification?.(res);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Classification failed.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setMessage('');
    setResult(null);
    setErrorMsg(null);
  };

  const handleSelectSample = (text: string) => {
    setMessage(text);
    setErrorMsg(null);
  };

  const isSpam = result?.label === 'SPAM';

  return (
    <section id="detector" className="relative border-t border-slate-900/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive Classifier"
          title="Live Spam Detector Console"
          badge="ILLUSTRATIVE DEMO MODEL · API-READY LAYER"
          description="Test messages against an illustrative frontend Multinomial Naive Bayes engine with text normalization, tokenization, feature extraction, and log-probability scoring. Switch to the Java RMI gateway stub to inspect backend integration readiness."
        />

        {/* Service Layer Mode Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/55 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
              <Plug className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">
                Inference Service Adapter
              </div>
              <div className="font-mono text-[11px] text-slate-400">
                {providerMode === 'demo-local'
                  ? 'Active: LocalDemoNaiveBayesProvider (simulated in-browser model, not connected to Java RMI)'
                  : `Active: JavaRmiGatewayProvider → ${spamClassifierService.rmiGateway.getEndpointUrl()}`}
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label="Classifier provider mode"
            className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#070A12] p-1"
          >
            <button
              type="button"
              onClick={() => {
                setProviderMode('demo-local');
                setErrorMsg(null);
              }}
              aria-pressed={providerMode === 'demo-local'}
              className={`pressable min-h-[34px] cursor-pointer rounded-lg px-3 py-1.5 font-mono text-xs font-medium ${
                providerMode === 'demo-local'
                  ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Demo Classifier
            </button>
            <button
              type="button"
              onClick={() => {
                setProviderMode('java-rmi-gateway');
                setErrorMsg(null);
              }}
              aria-pressed={providerMode === 'java-rmi-gateway'}
              className={`pressable min-h-[34px] cursor-pointer rounded-lg px-3 py-1.5 font-mono text-xs font-medium ${
                providerMode === 'java-rmi-gateway'
                  ? 'bg-violet-500/20 text-violet-200 ring-1 ring-violet-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Java RMI Stub
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Input Workspace */}
          <div className="glass-card flex flex-col rounded-2xl p-6 lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="spam-message-input"
                className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase"
              >
                Message Payload Input
              </label>
              <span className="tabular font-mono text-xs text-slate-400">
                {charCount} chars · {wordCount} words
              </span>
            </div>

            {/* Quick Sample Presets */}
            <div className="mb-4 flex flex-wrap gap-2">
              {DEMO_SAMPLE_MESSAGES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSelectSample(sample.text)}
                  className={`pressable min-h-[34px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    message === sample.text
                      ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                      : 'border-slate-800 bg-slate-900/75 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <textarea
              id="spam-message-input"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Paste your email or message here…"
              rows={9}
              className="w-full flex-1 resize-y rounded-xl border border-slate-800 bg-[#060810] p-4 font-mono text-sm leading-relaxed text-slate-100 placeholder:text-slate-400 transition-colors duration-150 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none"
            />

            {errorMsg && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/12 p-3 text-xs text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="pressable inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_22px_-4px_rgba(37,99,235,0.6)] hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <ScanSearch className="h-4 w-4" />
                  <span>{isAnalyzing ? 'Classifying…' : 'Analyze Message'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  className="pressable inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800 hover:text-white"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Clear</span>
                </button>
              </div>

              <span className="font-mono text-[11px] text-slate-400">
                Demo Mode · Browser Naive Bayes
              </span>
            </div>
          </div>

          {/* Right: Verdict & Feature Diagnostics */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: UI_EASE }}
                  className="glass-card flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl p-8 text-center"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Ready for Classification
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                    Click <span className="font-medium text-cyan-300">Analyze Message</span>{' '}
                    to normalize the text, tokenize features, compute Laplace-smoothed
                    Naive Bayes log-posteriors, and inspect token-level evidence.
                  </p>
                  <div className="mt-6 grid w-full max-w-sm grid-cols-2 gap-3 text-left font-mono text-[11px] text-slate-300">
                    <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3">
                      <span className="block text-slate-400">SMOOTHING</span>
                      <span className="text-cyan-300">Laplace (α = 1.0)</span>
                    </div>
                    <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3">
                      <span className="block text-slate-400">NUMERIC MODE</span>
                      <span className="text-blue-300">Log-Space Safe</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, y: 6, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: UI_EASE }}
                  className={`relative overflow-hidden rounded-2xl border p-6 backdrop-blur-xl ${
                    isSpam
                      ? 'border-rose-500/45 bg-gradient-to-b from-rose-950/35 via-[#0B1020]/92 to-[#070A12]/96 shadow-[0_18px_48px_-16px_rgba(244,63,94,0.4)]'
                      : 'border-emerald-500/40 bg-gradient-to-b from-emerald-950/30 via-[#0B1020]/92 to-[#070A12]/96 shadow-[0_18px_48px_-16px_rgba(16,185,129,0.35)]'
                  }`}
                >
                  {/* Verdict Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                          isSpam
                            ? 'border-rose-400/50 bg-rose-500/20 text-rose-300 shadow-[0_6px_22px_-4px_rgba(244,63,94,0.5)]'
                            : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300 shadow-[0_6px_22px_-4px_rgba(16,185,129,0.45)]'
                        }`}
                      >
                        {isSpam ? (
                          <ShieldAlert className="h-7 w-7" />
                        ) : (
                          <ShieldCheck className="h-7 w-7" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              isSpam
                                ? 'bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.95)]'
                                : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]'
                            }`}
                          />
                          <span className="font-mono text-xs tracking-wider text-slate-300 uppercase">
                            Predicted Classification (Demo)
                          </span>
                        </div>
                        <div
                          className={`mt-0.5 text-3xl font-extrabold tracking-tight sm:text-4xl ${
                            isSpam ? 'text-rose-400' : 'text-emerald-300'
                          }`}
                        >
                          {result.label}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono text-xs text-slate-400">
                        {isSpam ? 'SPAM PROBABILITY' : 'HAM PROBABILITY'}
                      </div>
                      <div
                        className={`tabular font-mono text-3xl font-bold ${
                          isSpam ? 'text-rose-300' : 'text-cyan-300'
                        }`}
                      >
                        {(isSpam ? result.spamProbability : result.hamProbability).toFixed(2)}%
                      </div>
                      <div className="tabular font-mono text-[11px] text-slate-400">
                        Node: {result.nodeId} · {result.latencyMs} ms
                      </div>
                    </div>
                  </div>

                  {/* GPU-Accelerated Probability Bars */}
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <div className="tabular mb-1.5 flex justify-between font-mono text-[11px] text-slate-300">
                        <span>SPAM SCORE</span>
                        <span className="text-rose-300">{result.spamProbability}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full w-full origin-left rounded-full bg-rose-500 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                          style={{ transform: `scaleX(${result.spamProbability / 100})` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="tabular mb-1.5 flex justify-between font-mono text-[11px] text-slate-300">
                        <span>HAM SCORE</span>
                        <span className="text-emerald-300">{result.hamProbability}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full w-full origin-left rounded-full bg-emerald-400 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                          style={{ transform: `scaleX(${result.hamProbability / 100})` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Highlighted Keywords / Message Preview */}
                  <div className="mt-5 rounded-xl border border-white/10 bg-[#060912]/85 p-3.5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-200 uppercase">
                        {isSpam
                          ? 'Suspicious Keyword Highlights'
                          : 'Legitimate Context Highlights'}
                      </span>
                      <span className="tabular font-mono text-[11px] text-slate-400">
                        {isSpam
                          ? `${result.suspiciousKeywords.length} flagged terms`
                          : `${result.legitimateSignals.length} benign terms`}
                      </span>
                    </div>
                    <HighlightedMessagePreview
                      message={result.message}
                      keywords={
                        isSpam ? result.suspiciousKeywords : result.legitimateSignals
                      }
                      variant={isSpam ? 'spam' : 'ham'}
                    />
                  </div>

                  {/* Explanation */}
                  <div className="mt-4 space-y-2">
                    <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-200 uppercase">
                      {isSpam ? 'Detected Risk Features' : 'Legitimacy Rationale'}
                    </div>
                    {result.explanation.map((line, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isSpam ? 'text-rose-400' : 'text-cyan-400'
                          }`}
                        />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>

                  {/* Token Log-Odds Chips + Pipeline Trace Toggle */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {result.tokenContributions.slice(0, 6).map((tok) => (
                        <span
                          key={tok.token}
                          className={`tabular rounded-md px-2 py-0.5 font-mono text-[11px] ${
                            tok.impact === 'spam'
                              ? 'border border-rose-500/30 bg-rose-500/15 text-rose-200'
                              : tok.impact === 'ham'
                              ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-200'
                              : 'border border-slate-700 bg-slate-800/75 text-slate-300'
                          }`}
                        >
                          {tok.token.replace('__signal_', 'sig:')}{' '}
                          {tok.logOdds >= 0 ? '+' : ''}
                          {tok.logOdds.toFixed(2)}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowTrace((prev) => !prev)}
                      aria-expanded={showTrace}
                      className="pressable inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/85 px-3 py-1.5 font-mono text-[11px] text-cyan-300 hover:border-cyan-500/45 hover:text-cyan-200"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      <span>{showTrace ? 'Hide NB Trace' : 'Inspect NB Steps'}</span>
                    </button>
                  </div>

                  {showTrace && (
                    <div className="mt-4 space-y-2.5 rounded-xl border border-slate-800 bg-[#05070E] p-4 font-mono text-[11px] text-slate-300">
                      <div className="flex items-center gap-2 text-cyan-300">
                        <Terminal className="h-3.5 w-3.5" />
                        <span>5-STEP NAIVE BAYES EXECUTION TRACE</span>
                      </div>
                      <div>
                        <span className="text-slate-400">1. Normalized:</span>{' '}
                        <span className="text-slate-200">
                          {result.trace.normalizedText || '(empty)'}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400">
                          2. Tokens ({result.trace.allTokens.length}):
                        </span>{' '}
                        <span className="text-slate-300">
                          [{result.trace.allTokens.slice(0, 16).join(', ')}
                          {result.trace.allTokens.length > 16 ? ', …' : ''}]
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400">
                          3. Features ({result.trace.extractedFeatures.length}):
                        </span>{' '}
                        <span className="text-blue-300">
                          [{result.trace.extractedFeatures.slice(0, 14).join(', ')}
                          {result.trace.extractedFeatures.length > 14 ? ', …' : ''}]
                        </span>
                      </div>
                      <div className="tabular grid gap-2 pt-1 sm:grid-cols-2">
                        <div className="rounded bg-slate-900/90 p-2">
                          <span className="text-slate-400">log P(SPAM|x):</span>{' '}
                          <span className="text-rose-300">
                            {result.trace.logPosteriorSpam.toFixed(3)}
                          </span>
                        </div>
                        <div className="rounded bg-slate-900/90 p-2">
                          <span className="text-slate-400">log P(HAM|x):</span>{' '}
                          <span className="text-emerald-300">
                            {result.trace.logPosteriorHam.toFixed(3)}
                          </span>
                        </div>
                      </div>
                      <div className="tabular flex items-center gap-2 text-slate-400">
                        <Cpu className="h-3.5 w-3.5 text-violet-400" />
                        <span>
                          Laplace α = {result.trace.laplaceAlpha.toFixed(1)} · Vocab |V| ={' '}
                          {result.trace.vocabularySize}
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
