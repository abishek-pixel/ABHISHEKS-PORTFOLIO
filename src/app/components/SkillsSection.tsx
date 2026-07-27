'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SkillGroup {
  category: string;
  color: 'cyan' | 'magenta' | 'violet' | 'green';
  skills: string[];
}

const hardSkillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    color: 'cyan',
    skills: ['Python', 'Java', 'C', 'MS SQL', 'R (ggplot2)'],
  },
  {
    category: 'Frameworks & Tools',
    color: 'magenta',
    skills: ['FastAPI', 'Celery', 'React', 'TensorFlow', 'PyTorch', 'Docker', 'Git', 'Power BI', 'RAG', 'LangGraph', 'LangChain'],
  },
  {
    category: 'Domains',
    color: 'violet',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'SaaS Product Engineering',
      'Data Analytics',
      'Data Visualization',
      'Cloud-Deployed AI Pipelines',
      'Multi-Agent Systems',
    ],
  },
];

const softSkills = [
  'Teamwork',
  'Time Management',
  'Adaptability',
  'Willingness to Learn',
  'Fast-Paced Problem Solving',
  'Communication',
  'Creative Thinking',
];

const pillVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.4, ease: [0.23, 1, 0.32, 1] },
  }),
};

const colorMap = {
  cyan: 'neon-pill-cyan',
  magenta: 'neon-pill-magenta',
  violet: 'neon-pill-violet',
  green: 'neon-pill-green',
};

const headingColorMap = {
  cyan: 'text-neon-cyan',
  magenta: 'text-neon-magenta',
  violet: 'text-neon-violet',
  green: 'text-neon-green',
};

export default function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div
        className="absolute bottom-0 left-0 w-80 h-80 opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(157,0,255,0.5) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-xs font-display tracking-[0.4em] text-accent uppercase">02 /</span>
          <h2 className="section-heading font-display font-bold text-neon-magenta">
            SKILLS
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(255,0,170,0.3), transparent)' }} />
        </motion.div>

        {/* Hard Skills */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-lg font-display font-bold tracking-widest text-muted-foreground uppercase mb-8 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-primary" />
            HARD SKILLS
          </motion.h3>

          <div className="space-y-8">
            {hardSkillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1, duration: 0.6 }}
                className="glass-card p-6 rounded-2xl cursor-pointer transition-all duration-300"
                style={{
                  borderColor: activeGroup === group.category
                    ? `rgba(${group.color === 'cyan' ? '0,243,255' : group.color === 'magenta' ? '255,0,170' : group.color === 'violet' ? '157,0,255' : '57,255,20'}, 0.4)`
                    : undefined,
                }}
                onClick={() => setActiveGroup(activeGroup === group.category ? null : group.category)}
              >
                <div className={`text-xs font-display font-bold tracking-[0.3em] uppercase mb-4 ${headingColorMap[group.color]}`}>
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      custom={si}
                      variants={pillVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className={`${colorMap[group.color]} px-4 py-2 rounded-full text-sm font-medium font-display tracking-wide`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-lg font-display font-bold tracking-widest text-muted-foreground uppercase mb-8 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-accent" />
            SOFT SKILLS
          </motion.h3>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            {softSkills.map((skill, i) => (
              <motion.span
                key={skill}
                custom={i}
                variants={pillVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="neon-pill-green px-5 py-2.5 rounded-full text-sm font-medium font-display tracking-wide"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}