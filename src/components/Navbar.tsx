import React, { useEffect, useState } from 'react';
import { Shield, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Spam Detector', href: '#detector' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Java Implementation', href: '#java' },
  { label: 'Creator', href: '#team' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex h-14 max-w-7xl items-center justify-between rounded-2xl border px-4 transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] sm:px-5 ${
          scrolled
            ? 'border-slate-700/75 bg-[#080C18]/92 backdrop-blur-xl shadow-[0_16px_42px_-14px_rgba(0,0,0,0.9)]'
            : 'border-slate-800/70 bg-[#080C18]/72 backdrop-blur-lg'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('#home');
          }}
          className="pressable group flex items-center gap-2.5 rounded-lg"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/12 text-cyan-300 transition-colors duration-150 group-hover:bg-cyan-400/20">
            <Shield className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-bold tracking-tight text-white">
              SpamFilter<span className="text-cyan-300">.RMI</span>
            </span>
            <span className="hidden font-mono text-[10px] tracking-wider text-slate-400 sm:block">
              BY SHAIK HASNAIN
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(item.href);
              }}
              className="pressable rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/6 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#detector"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('#detector');
            }}
            className="pressable hidden items-center gap-1.5 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-[0_6px_22px_-6px_rgba(34,211,238,0.65)] hover:bg-cyan-300 sm:inline-flex"
          >
            <span>Launch Detector</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-slate-600 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-slate-800 bg-[#080C18]/96 p-3 backdrop-blur-xl shadow-2xl lg:hidden"
          >
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className="pressable block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/6 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#detector"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('#detector');
                }}
                className="pressable mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-300"
              >
                <span>Launch Detector</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
