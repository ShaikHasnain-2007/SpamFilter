import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Code2 } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const TEAM_MEMBERS = [
  {
    name: 'TVV Tejaswi',
    role: 'Project Lead & PPT Creator',
    focus: 'System Architecture, Java RMI Design & Presentation Direction',
    initials: 'TT',
    gradient: 'from-cyan-400 via-blue-500 to-violet-500',
    ringColor: 'border-cyan-500/35',
    badge: 'PROJECT LEAD',
  },
  {
    name: 'MD Anish',
    role: 'Technical Content Contributor & Co-Author',
    focus: 'Naive Bayes Formulation, Numerical Safety & Security Analysis',
    initials: 'MA',
    gradient: 'from-violet-400 via-blue-500 to-cyan-400',
    ringColor: 'border-violet-500/35',
    badge: 'CO-AUTHOR',
  },
];

/**
 * Bespoke abstract geometric SVG avatar (no fabricated photographs).
 */
const AbstractAvatar: React.FC<{ initials: string; variant: number }> = ({
  initials,
  variant,
}) => (
  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#080C18] shadow-inner">
    <svg
      viewBox="0 0 80 80"
      className="absolute inset-0 h-full w-full opacity-75"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={variant === 0 ? '#22D3EE' : '#8B5CF6'} stopOpacity="0.45" />
          <stop offset="100%" stopColor={variant === 0 ? '#3B82F6' : '#06B6D4'} stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <rect width="80" height="80" fill={`url(#grad-${variant})`} />
      <circle
        cx={variant === 0 ? 60 : 20}
        cy={20}
        r="24"
        fill="none"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1"
      />
      <polygon
        points={variant === 0 ? '12,68 40,18 68,68' : '16,22 64,22 40,66'}
        fill="none"
        stroke="rgba(56,189,248,0.35)"
        strokeWidth="1.2"
      />
    </svg>
    <span className="relative z-10 font-mono text-xl font-bold tracking-wider text-white">
      {initials}
    </span>
  </div>
);

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Contributors"
          title="Project Team"
          description="Designed and authored for the Advanced Java & AI/ML distributed systems curriculum."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`glass-card glass-card-hover relative overflow-hidden rounded-2xl border p-6 sm:p-7 ${member.ringColor}`}
            >
              <div
                className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${member.gradient} opacity-70`}
              />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <AbstractAvatar initials={member.initials} variant={index} />

                <div className="flex-1">
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300">
                    {index === 0 ? (
                      <Layers className="h-3 w-3" />
                    ) : (
                      <Code2 className="h-3 w-3" />
                    )}
                    {member.badge}
                  </div>

                  <h3 className="text-xl font-bold text-white">{member.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-cyan-300">
                    {member.role}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {member.focus}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
