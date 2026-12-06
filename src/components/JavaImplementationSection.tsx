import React, { useState } from 'react';
import { Copy, Check, FileCode2, Terminal, Play } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { JAVA_IMPLEMENTATION_TABS } from '../data/architectureData';

const JAVA_KEYWORDS = new Set([
  'import',
  'public',
  'interface',
  'extends',
  'implements',
  'class',
  'private',
  'protected',
  'static',
  'final',
  'void',
  'return',
  'throws',
  'throw',
  'new',
  'try',
  'catch',
  'if',
  'for',
  'continue',
  'super',
]);

const JAVA_TYPES = new Set([
  'String',
  'Remote',
  'RemoteException',
  'NotBoundException',
  'IllegalArgumentException',
  'Exception',
  'Registry',
  'LocateRegistry',
  'UnicastRemoteObject',
  'SpamService',
  'SpamClassifierServer',
  'SpamClient',
  'NaiveBayesModel',
  'Path',
  'Map',
  'HashMap',
  'Set',
  'HashSet',
  'Integer',
  'System',
  'Math',
  'int',
  'double',
]);

const SIMULATED_TERMINAL_OUTPUT: Record<string, string[]> = {
  interface: [
    '$ javac SpamService.java',
    '[OK] Compiled remote interface SpamService (extends java.rmi.Remote)',
    'Method signature exported: String classify(String message) throws RemoteException',
  ],
  server: [
    '$ javac SpamClassifierServer.java && java SpamClassifierServer',
    '[Hasnain-NB] Loaded training corpus from data/spam_corpus.csv (1,420 docs demo)',
    '[Hasnain-RMI] SpamService bound and ready on port 1099',
  ],
  client: [
    '$ java SpamClient localhost',
    '[RMI] Connected to Registry at localhost:1099',
    '[RMI] Resolved remote stub: SpamService',
    'Classification Result: SPAM',
  ],
  model: [
    '$ javac NaiveBayesModel.java && java NaiveBayesModel --self-test',
    '[Hasnain-NB] Laplace alpha = 1.0 | Log-space enabled',
    '[Test] "URGENT claim free $1000 reward" -> SPAM (logSpam > logHam)',
  ],
};

function highlightJavaLine(line: string): React.ReactNode[] {
  const commentIndex = line.indexOf('//');
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : '';

  const tokens = codePart.split(
    /(@\w+|"(?:[^"\\]|\\.)*"|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b)/g
  );

  const nodes: React.ReactNode[] = tokens.map((tok, i) => {
    if (!tok) return null;
    if (tok.startsWith('@')) {
      return (
        <span key={i} className="text-amber-300">
          {tok}
        </span>
      );
    }
    if (tok.startsWith('"')) {
      return (
        <span key={i} className="text-emerald-300">
          {tok}
        </span>
      );
    }
    if (JAVA_KEYWORDS.has(tok)) {
      return (
        <span key={i} className="font-medium text-sky-300">
          {tok}
        </span>
      );
    }
    if (JAVA_TYPES.has(tok)) {
      return (
        <span key={i} className="text-indigo-300">
          {tok}
        </span>
      );
    }
    if (/^\d+(\.\d+)?$/.test(tok)) {
      return (
        <span key={i} className="text-amber-200">
          {tok}
        </span>
      );
    }
    return (
      <span key={i} className="text-slate-100">
        {tok}
      </span>
    );
  });

  if (commentPart) {
    nodes.push(
      <span key="comment" className="italic text-slate-400">
        {commentPart}
      </span>
    );
  }

  return nodes;
}

export const JavaImplementationSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState(JAVA_IMPLEMENTATION_TABS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showConsole, setShowConsole] = useState(false);

  const activeTab =
    JAVA_IMPLEMENTATION_TABS.find((t) => t.id === activeTabId) ??
    JAVA_IMPLEMENTATION_TABS[0];

  const handleCopy = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const lines = activeTab.code.split('\n');
  const consoleLines =
    SIMULATED_TERMINAL_OUTPUT[activeTab.id] ?? SIMULATED_TERMINAL_OUTPUT.interface;

  return (
    <section id="java" className="relative bg-[#F0F9FF] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Java RMI Reference Code"
          title="Java Implementation Blueprint"
          description="Explore the SpamService remote contract, RMI Registry registration, client stub lookup with exception handling, and Hasnain-NB training-data bootstrap logic."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Core Contract & Lifecycle */}
          <div className="space-y-5 lg:col-span-4">
            <div className="studio-card rounded-2xl p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold tracking-wide text-indigo-700 uppercase">
                  Core Remote Interface
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(JAVA_IMPLEMENTATION_TABS[0].code, 'quick-interface')
                  }
                  className="btn-dark inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold"
                >
                  {copiedId === 'quick-interface' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl bg-[#0F172A] p-4 font-mono text-[11px] leading-relaxed">
                <code>
                  {JAVA_IMPLEMENTATION_TABS[0].code.split('\n').map((ln, idx) => (
                    <div key={idx}>{highlightJavaLine(ln)}</div>
                  ))}
                </code>
              </pre>
            </div>

            <div className="studio-card rounded-2xl p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wide text-slate-900 uppercase">
                <Terminal className="h-4 w-4 text-indigo-600" />
                <span>Distributed Lifecycle Steps</span>
              </div>
              <ul className="space-y-2.5 text-xs leading-relaxed text-slate-600">
                <li className="flex gap-2">
                  <span className="tabular font-bold text-indigo-700">1.</span>
                  <span>
                    <strong className="text-slate-900">Training-data loading:</strong> Server
                    JVMs load labeled spam/ham corpora at startup outside RMI calls.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="tabular font-bold text-indigo-700">2.</span>
                  <span>
                    <strong className="text-slate-900">Server registration:</strong>{' '}
                    <code className="rounded bg-indigo-50 px-1 font-mono text-indigo-800">
                      LocateRegistry.createRegistry(1099)
                    </code>{' '}
                    and{' '}
                    <code className="rounded bg-indigo-50 px-1 font-mono text-indigo-800">
                      registry.rebind("SpamService", stub)
                    </code>
                    .
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="tabular font-bold text-indigo-700">3.</span>
                  <span>
                    <strong className="text-slate-900">Registry lookup & invocation:</strong>{' '}
                    Client resolves{' '}
                    <code className="rounded bg-indigo-50 px-1 font-mono text-indigo-800">
                      SpamService
                    </code>{' '}
                    stub and invokes{' '}
                    <code className="rounded bg-indigo-50 px-1 font-mono text-indigo-800">
                      classify(msg)
                    </code>
                    .
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="tabular font-bold text-indigo-700">4.</span>
                  <span>
                    <strong className="text-slate-900">Exception handling:</strong> Explicit
                    catch blocks for{' '}
                    <code className="rounded bg-rose-50 px-1 font-mono text-rose-800">
                      RemoteException
                    </code>{' '}
                    and{' '}
                    <code className="rounded bg-rose-50 px-1 font-mono text-rose-800">
                      NotBoundException
                    </code>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Interactive Java Code Explorer */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_50px_-22px_rgba(15,23,42,0.16)] lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Java implementation files">
                {JAVA_IMPLEMENTATION_TABS.map((tab) => {
                  const active = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`pressable inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs font-semibold ${
                        active
                          ? 'bg-[#0F172A] text-white'
                          : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      <FileCode2 className="h-3.5 w-3.5" />
                      <span>{tab.filename}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowConsole((prev) => !prev)}
                  aria-expanded={showConsole}
                  className="pressable inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
                >
                  <Play className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{showConsole ? 'Hide Console' : 'Simulate Run'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(activeTab.code, activeTab.id)}
                  className="btn-dark inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold"
                >
                  {copiedId === activeTab.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-b border-slate-200 bg-white px-5 py-3.5">
              <div className="text-sm font-bold text-slate-900">{activeTab.title}</div>
              <div className="text-xs text-slate-600">{activeTab.subtitle}</div>
            </div>

            <div className="flex-1 overflow-x-auto bg-[#0F172A] p-5 font-mono text-xs leading-6 sm:text-[13px]">
              <table className="w-full border-collapse">
                <tbody>
                  {lines.map((line, index) => (
                    <tr key={index} className="hover:bg-white/[0.04]">
                      <td className="tabular w-10 select-none pr-4 text-right text-slate-500">
                        {index + 1}
                      </td>
                      <td className="whitespace-pre">{highlightJavaLine(line)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {showConsole && (
              <div className="border-t border-slate-800 bg-[#020617] px-5 py-4 font-mono text-xs">
                <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>SIMULATED JVM CONSOLE (DEMO OUTPUT)</span>
                  <span className="text-emerald-400">{activeTab.filename}</span>
                </div>
                <div className="space-y-1">
                  {consoleLines.map((ln, idx) => (
                    <div
                      key={idx}
                      className={idx === 0 ? 'text-sky-300' : 'text-emerald-300'}
                    >
                      {ln}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
