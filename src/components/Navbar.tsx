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
            ? 'border-slate-200/95 bg-white/94 backdrop-blur-xl shadow-[0_14px_34px_-16px_rgba(15,23,42,0.16)]'
            : 'border-slate-200/75 bg-white/82 backdrop-blur-lg'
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
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0F172A] text-white transition-colors duration-150 group-hover:bg-indigo-600">
            <Shield className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-slate-900">
              SpamFilter<span className="text-indigo-600">.RMI</span>
            </span>
            <span className="hidden text-[10px] font-semibold tracking-wide text-slate-500 uppercase sm:block">
              By Shaik Hasnain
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
              className="pressable rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-950"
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
            className="btn-dark hidden items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold sm:inline-flex"
          >
            <span>Launch Detector</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 lg:hidden"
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
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-slate-200 bg-white p-3 shadow-xl lg:hidden"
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
                  className="pressable block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950"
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
                className="btn-dark mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold"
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
