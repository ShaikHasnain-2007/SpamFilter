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
  FileText,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { DEMO_SAMPLE_MESSAGES, MODEL_METADATA } from '../engine/naiveBayesDemo';
import { spamClassifierService } from '../services/spamClassifierService';
import type { ClassificationResult, ProviderMode } from '../types/spam';

interface SpamDetectorDashboardProps {
  onNewClassification?: (result: ClassificationResult) => void;
}

const UI_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Semi-circular confidence arc gauge rendered cleanly in SVG.
 */
const ConfidenceArcGauge: React.FC<{
  percentage: number;
  isSpam: boolean;
}> = ({ percentage, isSpam }) => {
  const radius = 42;
  const circumference = Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center">
      <svg width="112" height="66" viewBox="0 0 112 66" aria-hidden="true">
        <path
          d="M 14 56 A 42 42 0 0 1 98 56"
          fill="none"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M 14 56 A 42 42 0 0 1 98 56"
          fill="none"
          stroke={isSpam ? '#F43F5E' : '#22D3EE'}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{
            transition: 'stroke-dashoffset 320ms cubic-bezier(0.23, 1, 0.32, 1)',
          }}
        />
      </svg>
      <div className="-mt-6 text-center">
        <span
          className={`tabular font-mono text-lg font-bold ${
            isSpam ? 'text-rose-300' : 'text-cyan-300'
          }`}
        >
          {clamped.toFixed(1)}%
        </span>
      </div>
    </div>
  );
};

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
                ? 'mx-0.5 rounded bg-rose-500/25 px-1.5 py-0.5 font-semibold text-rose-200 ring-1 ring-rose-500/45'
                : 'mx-0.5 rounded bg-emerald-500/20 px-1.5 py-0.5 font-semibold text-emerald-200 ring-1 ring-emerald-500/40'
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
  const [resultTab, setResultTab] = useState<'evidence' | 'trace'>('evidence');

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
    <section id="detector" className="relative border-t border-slate-900/90 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive Workbench"
          title="Live Spam Detector Console"
          badge={`${MODEL_METADATA.modelName.toUpperCase()} · API-READY LAYER`}
          description="Analyze messages in real time using Shaik Hasnain's illustrative Multinomial Naive Bayes model. Inspect keyword log-odds, probability gauges, and the 5-step preprocessing trace, or toggle the Java RMI gateway stub."
        />

        {/* Unified Workbench Shell */}
        <div className="cyber-panel-elevated overflow-hidden rounded-3xl">
          {/* Workbench Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/90 bg-[#060913]/95 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/12 text-cyan-300">
                <Plug className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-white">
                    {MODEL_METADATA.modelName}
                  </span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                    Demo Classifier
                  </span>
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  {providerMode === 'demo-local'
                    ? 'In-browser illustrative model by Shaik Hasnain (not connected to live Java RMI)'
                    : `JavaRmiGatewayProvider → ${spamClassifierService.rmiGateway.getEndpointUrl()}`}
                </div>
              </div>
            </div>

            <div
              role="group"
              aria-label="Classifier provider mode"
              className="flex items-center gap-1 rounded-xl border border-slate-800 bg-[#05070E] p-1"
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
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/45'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Hasnain-NB Demo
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
                    ? 'bg-blue-500/20 text-blue-200 ring-1 ring-blue-400/45'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Java RMI Stub
              </button>
            </div>
          </div>

          {/* Dual-Pane Body */}
          <div className="grid divide-y divide-slate-800/80 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Pane: Payload Editor */}
            <div className="flex flex-col p-6 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="spam-message-input"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase"
                >
                  <FileText className="h-3.5 w-3.5 text-cyan-400" />
                  <span>payload.eml</span>
                </label>
                <span className="tabular font-mono text-xs text-slate-400">
                  {charCount} chars · {wordCount} words
                </span>
              </div>

              {/* Sample Presets */}
              <div className="mb-4 flex flex-wrap gap-2">
                {DEMO_SAMPLE_MESSAGES.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSelectSample(sample.text)}
                    className={`pressable min-h-[34px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      message === sample.text
                        ? 'border-cyan-400/55 bg-cyan-500/15 text-cyan-200'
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
                rows={10}
                className="w-full flex-1 resize-y rounded-2xl border border-slate-800 bg-[#05070E] p-4 font-mono text-sm leading-relaxed text-slate-100 placeholder:text-slate-400 transition-colors duration-150 focus:border-cyan-400/65 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
              />

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/12 p-3 text-xs text-rose-200"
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
                    className="pressable inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_8px_24px_-6px_rgba(34,211,238,0.6)] hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <ScanSearch className="h-4 w-4" />
                    <span>{isAnalyzing ? 'Analyzing…' : 'Analyze Message'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleClear}
                    className="pressable inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800 hover:text-white"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Clear</span>
                  </button>
                </div>

                <span className="font-mono text-[11px] text-slate-400">
                  {MODEL_METADATA.smoothing}
                </span>
              </div>
            </div>

            {/* Right Pane: Verdict HUD */}
            <div className="bg-[#070B16]/75 p-6 lg:col-span-6">
              <AnimatePresence mode="wait">
                {!result ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: UI_EASE }}
                    className="flex h-full min-h-[430px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-[#050811]/70 p-8 text-center"
                  >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/12 text-cyan-300">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {MODEL_METADATA.modelName} Ready
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                      Click <span className="font-semibold text-cyan-300">Analyze Message</span>{' '}
                      to normalize text, extract token features, compute Laplace-smoothed
                      log-posteriors, and inspect token attribution.
                    </p>
                    <div className="mt-6 grid w-full max-w-sm grid-cols-2 gap-3 text-left font-mono text-[11px]">
                      <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                        <span className="block text-slate-400">AUTHOR MODEL</span>
                        <span className="text-cyan-300">{MODEL_METADATA.modelName}</span>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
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
                    className={`rounded-2xl border p-5 sm:p-6 ${
                      isSpam
                        ? 'border-rose-500/45 bg-rose-950/20 shadow-[0_18px_46px_-18px_rgba(244,63,94,0.45)]'
                        : 'border-emerald-500/40 bg-emerald-950/15 shadow-[0_18px_46px_-18px_rgba(16,185,129,0.4)]'
                    }`}
                  >
                    {/* HUD Verdict Top Row */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border ${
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
                            <span className="font-mono text-[11px] tracking-wider text-slate-300 uppercase">
                              {MODEL_METADATA.modelName} Verdict (Demo)
                            </span>
                          </div>
                          <div
                            className={`mt-0.5 font-display text-4xl font-bold tracking-tight ${
                              isSpam ? 'text-rose-400' : 'text-emerald-300'
                            }`}
                          >
                            {result.label}
                          </div>
                          <div className="tabular mt-0.5 font-mono text-[11px] text-slate-400">
                            {result.nodeId} · {result.latencyMs} ms
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="mb-1 font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                          {isSpam ? 'Spam Probability' : 'Ham Probability'}
                        </span>
                        <ConfidenceArcGauge
                          percentage={isSpam ? result.spamProbability : result.hamProbability}
                          isSpam={isSpam}
                        />
                      </div>
                    </div>

                    {/* GPU-Accelerated Score Bars */}
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div>
                        <div className="tabular mb-1.5 flex justify-between font-mono text-[11px] text-slate-300">
                          <span>SPAM SCORE</span>
                          <span className="text-rose-300">{result.spamProbability}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-800/90">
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
                        <div className="h-2 overflow-hidden rounded-full bg-slate-800/90">
                          <div
                            className="h-full w-full origin-left rounded-full bg-emerald-400 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                            style={{ transform: `scaleX(${result.hamProbability / 100})` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Diagnostic Sub-tabs: Evidence vs NB Trace */}
                    <div className="mt-5 flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex gap-1.5" role="tablist" aria-label="Classification details">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={resultTab === 'evidence'}
                          onClick={() => setResultTab('evidence')}
                          className={`pressable min-h-[32px] cursor-pointer rounded-lg px-3 py-1 font-mono text-xs font-medium ${
                            resultTab === 'evidence'
                              ? 'bg-white/10 text-white'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          Evidence & Keywords
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={resultTab === 'trace'}
                          onClick={() => setResultTab('trace')}
                          className={`pressable min-h-[32px] cursor-pointer rounded-lg px-3 py-1 font-mono text-xs font-medium ${
                            resultTab === 'trace'
                              ? 'bg-white/10 text-white'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          5-Step NB Trace
                        </button>
                      </div>
                    </div>

                    {resultTab === 'evidence' ? (
                      <div className="mt-4 space-y-4">
                        <div className="rounded-xl border border-white/10 bg-[#050811]/90 p-3.5">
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

                        <div className="space-y-2">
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

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {result.tokenContributions.slice(0, 6).map((tok) => (
                            <span
                              key={tok.token}
                              className={`tabular rounded-md px-2 py-0.5 font-mono text-[11px] ${
                                tok.impact === 'spam'
                                  ? 'border border-rose-500/35 bg-rose-500/15 text-rose-200'
                                  : tok.impact === 'ham'
                                  ? 'border border-emerald-500/35 bg-emerald-500/15 text-emerald-200'
                                  : 'border border-slate-700 bg-slate-800/75 text-slate-300'
                              }`}
                            >
                              {tok.token.replace('__signal_', 'sig:')}{' '}
                              {tok.logOdds >= 0 ? '+' : ''}
                              {tok.logOdds.toFixed(2)}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 space-y-2.5 rounded-xl border border-slate-800 bg-[#05070E] p-4 font-mono text-[11px] text-slate-300">
                        <div className="flex items-center gap-2 text-cyan-300">
                          <Terminal className="h-3.5 w-3.5" />
                          <span>5-STEP {MODEL_METADATA.modelName.toUpperCase()} EXECUTION TRACE</span>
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
                          <div className="rounded-lg bg-slate-900/90 p-2.5">
                            <span className="text-slate-400">log P(SPAM|x):</span>{' '}
                            <span className="text-rose-300">
                              {result.trace.logPosteriorSpam.toFixed(3)}
                            </span>
                          </div>
                          <div className="rounded-lg bg-slate-900/90 p-2.5">
                            <span className="text-slate-400">log P(HAM|x):</span>{' '}
                            <span className="text-emerald-300">
                              {result.trace.logPosteriorHam.toFixed(3)}
                            </span>
                          </div>
                        </div>
                        <div className="tabular flex items-center gap-2 text-slate-400">
                          <Cpu className="h-3.5 w-3.5 text-cyan-400" />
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
      </div>
    </section>
  );
};
