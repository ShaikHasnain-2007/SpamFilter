import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  badge,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      className="mb-10 max-w-[65ch]"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          {eyebrow}
        </span>
        {badge && (
          <span className="rounded-full border border-slate-700/80 bg-slate-900/85 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
            {badge}
          </span>
        )}
      </div>
      <h2 className="text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
        {description}
      </p>
    </motion.div>
  );
};
