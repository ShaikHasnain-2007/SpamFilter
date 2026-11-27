import React from 'react';
import { Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#05070E] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                <Shield className="h-4 w-4" />
              </div>
              <h2 className="text-base font-bold tracking-tight text-white">
                Decentralized Spam Filter Engine
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Exploring intelligent, distributed and modular spam detection through Java RMI
              and Naive Bayes.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium text-cyan-300">
              Advanced Java Project | AI/ML Application
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              Frontend Demo Engine · Java RMI Integration-Ready Architecture
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
