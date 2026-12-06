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
  FileText,
  SlidersHorizontal,
  PlusCircle,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import {
  DEMO_SAMPLE_MESSAGES,
  MODEL_METADATA,
  runDemoNaiveBayesClassification,
} from '../engine/naiveBayesDemo';
import { spamClassifierService } from '../services/spamClassifierService';
import type {
  ClassificationResult,
  ProviderMode,
  TokenContribution,
} from '../types/spam';

interface SpamDetectorDashboardProps {
  message: string;
  onMessageChange: (msg: string) => void;
  onNewClassification?: (result: ClassificationResult) => void;
}

const UI_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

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
          stroke={isSpam ? 'rgba(225, 29, 72, 0.16)' : 'rgba(5, 150, 105, 0.18)'}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M 14 56 A 42 42 0 0 1 98 56"
          fill="none"
          stroke={isSpam ? '#E11D48' : '#059669'}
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
          className={`tabular text-lg font-extrabold ${
            isSpam ? 'text-rose-700' : 'text-emerald-800'
          }`}
        >
          {clamped.toFixed(1)}%
        </span>
      </div>
    </div>
  );
};

const HighlightedMessagePreview: React.FC<{
  message: string;
  keywords: string[];
  focusedToken?: string | null;
  variant: 'spam' | 'ham';
}> = ({ message, keywords, focusedToken, variant }) => {
  const keywordSet = useMemo(
    () => new Set(keywords.map((k) => k.toLowerCase())),
    [keywords]
  );

  const parts = message.split(/(\b[a-zA-Z0-9_]+\b|https?:\/\/\S+|www\.\S+)/g);

  return (
    <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
      {parts.map((part, idx) => {
        const lower = part.toLowerCase();
        const isUrl = /^https?:\/\/|^www\./i.test(part);
        const isFocused = focusedToken && lower === focusedToken.toLowerCase();
        const isMatch = keywordSet.has(lower) || (variant === 'spam' && isUrl) || isFocused;

        if (!isMatch) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }

        return (
          <mark
            key={idx}
            className={
              isFocused
                ? 'mx-0.5 rounded-md bg-[#0F172A] px-1.5 py-0.5 font-bold text-white ring-2 ring-indigo-500'
                : variant === 'spam'
                ? 'mx-0.5 rounded-md bg-rose-200 px-1.5 py-0.5 font-bold text-rose-950'
                : 'mx-0.5 rounded-md bg-emerald-200 px-1.5 py-0.5 font-bold text-emerald-950'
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
  message,
  onMessageChange,
  onNewClassification,
}) => {
  const [providerMode, setProviderMode] = useState<ProviderMode>('demo-local');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [gatewayResult, setGatewayResult] = useState<ClassificationResult | null>(null);
  const [resultTab, setResultTab] = useState<'evidence' | 'trace'>('evidence');

  // Interactive model tuning controls
  const [alpha, setAlpha] = useState<number>(1.0);
  const [liveMode, setLiveMode] = useState<boolean>(false);
  const [focusedTokenKey, setFocusedTokenKey] = useState<string | null>(null);
  const [showTrainer, setShowTrainer] = useState<boolean>(false);
  const [customPhrase, setCustomPhrase] = useState<string>('');
  const [customSpamSamples, setCustomSpamSamples] = useState<string[]>([]);
  const [customHamSamples, setCustomHamSamples] = useState<string[]>([]);

  const charCount = message.length;
  const wordCount = message.trim() ? message.trim().split(/\s+/).length : 0;

  // Derived result for Demo Mode so alpha slider, custom training, and Live Auto-Classify
  // update instantaneously without cascading effect state writes.
  const result = useMemo<ClassificationResult | null>(() => {
    if (providerMode === 'java-rmi-gateway') return gatewayResult;
    const trimmed = message.trim();
    if (!trimmed) return null;
    if (!liveMode && !hasAnalyzed) return null;
    return runDemoNaiveBayesClassification(trimmed, {
      alpha,
      extraSpamSamples: customSpamSamples,
      extraHamSamples: customHamSamples,
      simulatedLatencyMs: 12 + (trimmed.length % 7),
    });
  }, [
    providerMode,
    gatewayResult,
    message,
    liveMode,
    hasAnalyzed,
    alpha,
    customSpamSamples,
    customHamSamples,
  ]);

  const focusedToken = useMemo<TokenContribution | null>(() => {
    if (!result || !focusedTokenKey) return null;
    return result.tokenContributions.find((t) => t.token === focusedTokenKey) ?? null;
  }, [result, focusedTokenKey]);

  const handleAnalyze = async () => {
    const trimmed = message.trim();
    if (!trimmed) {
      setErrorMsg('Enter or paste a message before running classification.');
      return;
    }

    setErrorMsg(null);
    setIsAnalyzing(true);
    setFocusedTokenKey(null);
    try {
      if (providerMode === 'demo-local') {
        const res = await spamClassifierService.demo.classify(trimmed, {
          alpha,
          extraSpamSamples: customSpamSamples,
          extraHamSamples: customHamSamples,
        });
        setHasAnalyzed(true);
        onNewClassification?.(res);
      } else {
        const res = await spamClassifierService.rmiGateway.classify(trimmed);
        setGatewayResult(res);
        onNewClassification?.(res);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Classification failed.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    onMessageChange('');
    setHasAnalyzed(false);
    setGatewayResult(null);
    setFocusedTokenKey(null);
    setErrorMsg(null);
  };

  const handleSelectSample = (text: string) => {
    onMessageChange(text);
    setErrorMsg(null);
    setFocusedTokenKey(null);
    if (providerMode === 'demo-local') {
      setHasAnalyzed(true);
      const res = runDemoNaiveBayesClassification(text, {
        alpha,
        extraSpamSamples: customSpamSamples,
        extraHamSamples: customHamSamples,
      });
      onNewClassification?.(res);
    }
  };

  const handleTeachModel = (label: 'SPAM' | 'HAM') => {
    const clean = customPhrase.trim();
    if (!clean) return;
    if (label === 'SPAM') {
      setCustomSpamSamples((prev) => [...prev, clean]);
    } else {
      setCustomHamSamples((prev) => [...prev, clean]);
    }
    setCustomPhrase('');
  };

  const isSpam = result?.label === 'SPAM';
  const customCount = customSpamSamples.length + customHamSamples.length;

  return (
    <section id="detector" className="relative bg-[#EFF4FF] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive Classifier"
          title="Live Spam Detector Console"
          badge={`${MODEL_METADATA.modelName} · Interactive Workbench`}
          description="Test messages, tune Laplace smoothing (α) live, teach the session model custom SPAM/HAM examples, click any token chip to inspect its conditional probabilities, or toggle Live Auto-Classify."
        />

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)]">
          {/* Top Mode & Live Controls Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Plug className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {MODEL_METADATA.modelName}
                  </span>
                  <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800">
                    Demo Classifier
                  </span>
                  {customCount > 0 && (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      +{customCount} Custom Samples
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-600">
                  {providerMode === 'demo-local'
                    ? 'In-browser model by Shaik Hasnain (not connected to live Java RMI)'
                    : `JavaRmiGatewayProvider → ${spamClassifierService.rmiGateway.getEndpointUrl()}`}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Live Auto-Classify Toggle */}
              <button
                type="button"
                onClick={() => setLiveMode((prev) => !prev)}
                aria-pressed={liveMode}
                className={`pressable inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  liveMode
                    ? 'border-emerald-300 bg-emerald-100 text-emerald-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                <span>Live Auto-Classify: {liveMode ? 'ON' : 'OFF'}</span>
              </button>

              <div
                role="group"
                aria-label="Classifier provider mode"
                className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
              >
                <button
                  type="button"
                  onClick={() => {
                    setProviderMode('demo-local');
                    setErrorMsg(null);
                  }}
                  aria-pressed={providerMode === 'demo-local'}
                  className={`pressable min-h-[34px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                    providerMode === 'demo-local'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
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
                  className={`pressable min-h-[34px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                    providerMode === 'java-rmi-gateway'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  Java RMI Stub
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Laplace Alpha + Teach Model Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-3">
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-3 text-xs font-bold text-slate-700">
                <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
                <span>Laplace α:</span>
                <input
                  type="range"
                  min="0.1"
                  max="5.0"
                  step="0.1"
                  value={alpha}
                  onChange={(e) => setAlpha(parseFloat(e.target.value))}
                  aria-label="Laplace smoothing alpha"
                  className="h-1.5 w-28 cursor-pointer accent-[#0F172A]"
                />
                <span className="tabular rounded-lg bg-[#EEF2FF] px-2.5 py-1 font-mono text-xs font-bold text-indigo-800">
                  {alpha.toFixed(1)}
                </span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowTrainer((prev) => !prev)}
                aria-expanded={showTrainer}
                className="pressable inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-slate-300 hover:bg-slate-100"
              >
                <PlusCircle className="h-3.5 w-3.5 text-indigo-600" />
                <span>{showTrainer ? 'Close Teach Model' : 'Teach Demo Model'}</span>
              </button>

              {customCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomSpamSamples([]);
                    setCustomHamSamples([]);
                  }}
                  className="pressable inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Training</span>
                </button>
              )}
            </div>
          </div>

          {showTrainer && (
            <div className="border-b border-slate-200 bg-[#EEF2FF]/70 px-6 py-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={customPhrase}
                  onChange={(e) => setCustomPhrase(e.target.value)}
                  placeholder="Enter a custom phrase to train the session demo model (e.g., 'urgent promo invoice link')..."
                  className="flex-1 rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleTeachModel('SPAM')}
                    className="pressable cursor-pointer rounded-xl bg-[#E11D48] px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                  >
                    + Train as SPAM
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTeachModel('HAM')}
                    className="pressable cursor-pointer rounded-xl bg-[#059669] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    + Train as HAM
                  </button>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-600">
                Session-only demo training: updates Hasnain-NB v2.0 vocabulary counts in
                your browser and immediately re-scores the current message.
              </p>
            </div>
          )}

          {/* Dual-Pane Body */}
          <div className="grid divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Pane: Message Editor */}
            <div className="flex flex-col p-6 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="spam-message-input"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-slate-800 uppercase"
                >
                  <FileText className="h-4 w-4 text-indigo-600" />
                  <span>Message Input</span>
                </label>
                <span className="tabular text-xs font-semibold text-slate-500">
                  {charCount} chars · {wordCount} words
                </span>
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                {DEMO_SAMPLE_MESSAGES.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSelectSample(sample.text)}
                    className={`pressable min-h-[34px] cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                      message === sample.text
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              <textarea
                id="spam-message-input"
                value={message}
                onChange={(e) => onMessageChange(e.target.value)}
                placeholder="Paste your email or message here…"
                rows={10}
                className="w-full flex-1 resize-y rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors duration-150 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              />

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="btn-dark inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <ScanSearch className="h-4 w-4" />
                    <span>{isAnalyzing ? 'Analyzing…' : 'Analyze Message'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleClear}
                    className="pressable inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Clear</span>
                  </button>
                </div>

                <span className="tabular text-xs font-semibold text-slate-500">
                  α = {alpha.toFixed(1)} · {liveMode ? 'Instant Live' : 'On Demand'}
                </span>
              </div>
            </div>

            {/* Right Pane: Vivid Color-Blocked Result Panel */}
            <div className="bg-[#F8FAFC] p-6 lg:col-span-6">
              <AnimatePresence mode="wait">
                {!result ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: UI_EASE }}
                    className="flex h-full min-h-[430px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"
                  >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {MODEL_METADATA.modelName} Ready
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Click <span className="font-bold text-slate-900">Analyze Message</span>{' '}
                      (or turn on <span className="font-bold text-emerald-700">Live Auto-Classify</span>)
                      to normalize text, extract features, and inspect token probabilities.
                    </p>
                    <div className="mt-6 grid w-full max-w-sm grid-cols-2 gap-3 text-left text-xs">
                      <div className="rounded-xl bg-[#EEF2FF] p-3.5">
                        <span className="block font-semibold text-indigo-700">Author Model</span>
                        <span className="mt-0.5 block font-bold text-slate-900">
                          {MODEL_METADATA.modelName}
                        </span>
                      </div>
                      <div className="rounded-xl bg-[#ECFDF5] p-3.5">
                        <span className="block font-semibold text-emerald-700">Smoothing</span>
                        <span className="mt-0.5 block font-bold text-slate-900">
                          Laplace α = {alpha.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={result.label + result.spamProbability}
                    initial={{ opacity: 0.85, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: UI_EASE }}
                    className={`rounded-2xl border p-5 sm:p-6 ${
                      isSpam
                        ? 'border-rose-300 bg-[#FFF1F2]'
                        : 'border-emerald-300 bg-[#ECFDF5]'
                    }`}
                  >
                    {/* Verdict Header */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900/10 pb-5">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white ${
                            isSpam ? 'bg-[#E11D48]' : 'bg-[#059669]'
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
                                isSpam ? 'bg-[#E11D48]' : 'bg-[#059669]'
                              }`}
                            />
                            <span className="text-[11px] font-bold tracking-wide text-slate-700 uppercase">
                              {MODEL_METADATA.modelName} Verdict (Demo)
                            </span>
                          </div>
                          <div
                            className={`mt-0.5 text-4xl font-extrabold tracking-tight ${
                              isSpam ? 'text-rose-900' : 'text-emerald-950'
                            }`}
                          >
                            {result.label}
                          </div>
                          <div className="tabular mt-0.5 text-xs font-medium text-slate-600">
                            {result.nodeId} · {result.latencyMs} ms · α={result.trace.laplaceAlpha.toFixed(1)}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="mb-1 text-[10px] font-bold tracking-wider text-slate-600 uppercase">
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
                        <div className="tabular mb-1.5 flex justify-between text-xs font-bold text-slate-700">
                          <span>SPAM SCORE</span>
                          <span className="text-rose-700">{result.spamProbability}%</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-white/80 ring-1 ring-slate-900/5">
                          <div
                            className="h-full w-full origin-left rounded-full bg-[#E11D48] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                            style={{ transform: `scaleX(${result.spamProbability / 100})` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="tabular mb-1.5 flex justify-between text-xs font-bold text-slate-700">
                          <span>HAM SCORE</span>
                          <span className="text-emerald-800">{result.hamProbability}%</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-white/80 ring-1 ring-slate-900/5">
                          <div
                            className="h-full w-full origin-left rounded-full bg-[#059669] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                            style={{ transform: `scaleX(${result.hamProbability / 100})` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Sub-tabs */}
                    <div className="mt-5 flex items-center justify-between border-b border-slate-900/10 pb-3">
                      <div className="flex gap-1.5" role="tablist" aria-label="Classification details">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={resultTab === 'evidence'}
                          onClick={() => setResultTab('evidence')}
                          className={`pressable min-h-[34px] cursor-pointer rounded-xl px-3.5 py-1 text-xs font-bold ${
                            resultTab === 'evidence'
                              ? 'bg-[#0F172A] text-white'
                              : 'bg-white/75 text-slate-700 hover:bg-white'
                          }`}
                        >
                          Evidence & Keywords
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={resultTab === 'trace'}
                          onClick={() => setResultTab('trace')}
                          className={`pressable min-h-[34px] cursor-pointer rounded-xl px-3.5 py-1 text-xs font-bold ${
                            resultTab === 'trace'
                              ? 'bg-[#0F172A] text-white'
                              : 'bg-white/75 text-slate-700 hover:bg-white'
                          }`}
                        >
                          5-Step NB Trace
                        </button>
                      </div>
                    </div>

                    {resultTab === 'evidence' ? (
                      <div className="mt-4 space-y-4">
                        <div className="rounded-xl border border-slate-900/10 bg-white p-4">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                              {isSpam
                                ? 'Suspicious Keyword Highlights'
                                : 'Legitimate Context Highlights'}
                            </span>
                            <span className="tabular text-xs font-semibold text-slate-500">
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
                            focusedToken={focusedToken?.token}
                            variant={isSpam ? 'spam' : 'ham'}
                          />
                        </div>

                        <div className="space-y-2">
                          <div className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                            {isSpam ? 'Detected Risk Features' : 'Legitimacy Rationale'}
                          </div>
                          {result.explanation.map((line, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isSpam ? 'text-rose-600' : 'text-emerald-700'
                                }`}
                              />
                              <span>{line}</span>
                            </div>
                          ))}
                        </div>

                        {/* Clickable Token Log-Odds Chips */}
                        <div>
                          <div className="mb-2 text-[11px] font-bold tracking-wide text-slate-600 uppercase">
                            Click any token to inspect probability weights
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {result.tokenContributions.slice(0, 8).map((tok) => {
                              const selected = focusedToken?.token === tok.token;
                              return (
                                <button
                                  key={tok.token}
                                  type="button"
                                  onClick={() =>
                                    setFocusedTokenKey(selected ? null : tok.token)
                                  }
                                  aria-pressed={selected}
                                  className={`pressable tabular cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold ${
                                    selected
                                      ? 'bg-[#0F172A] text-white ring-2 ring-indigo-500'
                                      : tok.impact === 'spam'
                                      ? 'bg-rose-200/75 text-rose-950 hover:bg-rose-200'
                                      : tok.impact === 'ham'
                                      ? 'bg-emerald-200/75 text-emerald-950 hover:bg-emerald-200'
                                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  {tok.token.replace('__signal_', 'sig:')}{' '}
                                  {tok.logOdds >= 0 ? '+' : ''}
                                  {tok.logOdds.toFixed(2)}
                                </button>
                              );
                            })}
                          </div>

                          {focusedToken && (
                            <div className="mt-3 rounded-xl bg-[#0F172A] p-3.5 text-xs text-white">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono font-bold text-sky-300">
                                  Token: &quot;{focusedToken.token}&quot; (count: {focusedToken.count})
                                </span>
                                <span className="tabular font-mono font-bold">
                                  Log-Odds: {focusedToken.logOdds >= 0 ? '+' : ''}
                                  {focusedToken.logOdds.toFixed(3)}
                                </span>
                              </div>
                              <div className="tabular mt-2 grid grid-cols-2 gap-2 font-mono text-[11px] text-slate-300">
                                <span>
                                  P(w|SPAM): {(focusedToken.spamProb * 100).toFixed(3)}%
                                </span>
                                <span>
                                  P(w|HAM): {(focusedToken.hamProb * 100).toFixed(3)}%
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 space-y-2.5 rounded-xl bg-[#0F172A] p-4 font-mono text-xs text-slate-200">
                        <div className="font-sans text-xs font-bold text-sky-300 uppercase">
                          5-Step {MODEL_METADATA.modelName} Execution Trace
                        </div>
                        <div>
                          <span className="text-slate-400">1. Normalized:</span>{' '}
                          <span>{result.trace.normalizedText || '(empty)'}</span>
                        </div>
                        <div>
                          <span className="text-slate-400">
                            2. Tokens ({result.trace.allTokens.length}):
                          </span>{' '}
                          <span>
                            [{result.trace.allTokens.slice(0, 16).join(', ')}
                            {result.trace.allTokens.length > 16 ? ', …' : ''}]
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400">
                            3. Features ({result.trace.extractedFeatures.length}):
                          </span>{' '}
                          <span className="text-sky-300">
                            [{result.trace.extractedFeatures.slice(0, 14).join(', ')}
                            {result.trace.extractedFeatures.length > 14 ? ', …' : ''}]
                          </span>
                        </div>
                        <div className="tabular grid gap-2 pt-1 sm:grid-cols-2">
                          <div className="rounded-lg bg-slate-800/80 p-2.5">
                            <span className="text-slate-400">log P(SPAM|x):</span>{' '}
                            <span className="text-rose-300">
                              {result.trace.logPosteriorSpam.toFixed(3)}
                            </span>
                          </div>
                          <div className="rounded-lg bg-slate-800/80 p-2.5">
                            <span className="text-slate-400">log P(HAM|x):</span>{' '}
                            <span className="text-emerald-300">
                              {result.trace.logPosteriorHam.toFixed(3)}
                            </span>
                          </div>
                        </div>
                        <div className="tabular flex items-center gap-2 text-slate-300">
                          <Cpu className="h-3.5 w-3.5 text-sky-300" />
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
