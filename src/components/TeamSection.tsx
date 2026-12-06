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
    ringColor: 'border-cyan-500/35',
    badge: 'PROJECT LEAD',
  },
  {
    name: 'MD Anish',
    role: 'Technical Content Contributor & Co-Author',
    focus: 'Naive Bayes Formulation, Numerical Safety & Security Analysis',
    initials: 'MA',
    ringColor: 'border-blue-500/35',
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
      className="absolute inset-0 h-full w-full opacity-80"
      aria-hidden="true"
    >
      <rect
        width="80"
        height="80"
        fill={variant === 0 ? 'rgba(34, 211, 238, 0.14)' : 'rgba(59, 130, 246, 0.16)'}
      />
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
        stroke="rgba(56,189,248,0.38)"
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
    <section id="team" className="relative border-t border-slate-900/80 py-20 sm:py-24">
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
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.26,
                delay: index * 0.06,
                ease: [0.23, 1, 0.32, 1],
              }}
              className={`glass-card glass-card-hover relative overflow-hidden rounded-2xl border p-6 sm:p-7 ${member.ringColor}`}
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <AbstractAvatar initials={member.initials} variant={index} />

                <div className="flex-1">
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300">
                    {index === 0 ? (
                      <Layers className="h-3 w-3" />
                    ) : (
                      <Code2 className="h-3 w-3" />
                    )}
                    <span>{member.badge}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white">{member.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-cyan-300">
                    {member.role}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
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
