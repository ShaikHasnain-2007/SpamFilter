import React from 'react';
import { Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                <Shield className="h-4 w-4" />
              </div>
              <h2 className="text-base font-extrabold tracking-tight text-slate-900">
                Decentralized Spam Filter Engine
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Exploring intelligent, distributed and modular spam detection through Java RMI
              and Naive Bayes.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <span className="rounded-full bg-[#0F172A] px-4 py-1.5 text-xs font-bold text-white">
              Advanced Java Project | AI/ML Application
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Engineered by Shaik Hasnain · Hasnain-NB v2.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
