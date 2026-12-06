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
  { label: 'Team', href: '#team' },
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#070A12]/88 backdrop-blur-xl shadow-[0_12px_36px_-14px_rgba(0,0,0,0.85)]'
          : 'border-b border-transparent bg-[#070A12]/45 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('#home');
          }}
          className="pressable group flex items-center gap-2.5 rounded-lg"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/12 shadow-[0_4px_18px_-4px_rgba(6,182,212,0.4)] transition-colors duration-150 group-hover:border-cyan-400/55">
            <Shield className="h-4.5 w-4.5 text-cyan-300" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-white">
              SpamFilter<span className="text-cyan-400">.RMI</span>
            </span>
            <span className="hidden font-mono text-[10px] tracking-wider text-slate-400 sm:block">
              DECENTRALIZED ENGINE
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(item.href);
              }}
              className="pressable rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#detector"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('#detector');
            }}
            className="pressable hidden items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_22px_-4px_rgba(37,99,235,0.6)] hover:bg-blue-500 sm:inline-flex"
          >
            <span>Launch Detector</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-900/75 text-slate-300 hover:border-slate-700 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            className="border-b border-slate-800/80 bg-[#070A12]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className="pressable block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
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
                className="pressable mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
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
