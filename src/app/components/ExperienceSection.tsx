'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

const experience = {
  role: 'Business Data Analyst',
  company: 'iSTUDIO (Internship Studio)',
  period: '15 Jun 2025 – 20 Jul 2025',
  type: 'Internship',
  location: 'Remote / India',
  color: 'cyan' as const,
  bullets: [
    'Analyzed large-scale business datasets using Python (Pandas, NumPy) to extract actionable insights, identifying key revenue drivers and operational bottlenecks for client businesses.',
    'Designed and delivered interactive Power BI dashboards for 3+ client projects, translating complex data into visual narratives that informed C-suite decision-making.',
    'Built automated data preprocessing pipelines using Pandas that reduced data cleaning time by 60%, enabling faster turnaround on analytics deliverables.',
    'Developed predictive ML models (Linear Regression, Random Forest) to forecast business KPIs, achieving 85%+ accuracy on validation datasets.',
    'Collaborated cross-functionally with product and operations teams to define data requirements, design reporting schemas, and establish KPI tracking frameworks.',
    'Presented data findings and model outputs to stakeholders through structured reports and live dashboard walkthroughs, improving data literacy across teams.',
  ],
  techBadges: ['Python', 'Pandas', 'NumPy', 'Power BI', 'Scikit-learn', 'SQL', 'Data Visualization', 'ML Modeling'],
};

const education = {
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Artificial Intelligence',
  institution: 'MIT ADT University',
  location: 'Pune, Maharashtra',
  period: '2023 – 2027 (Expected)',
  highlights: [
    'Specialization in AI, Machine Learning, and Data Science',
    'Active researcher in Generative AI and Multi-Agent Systems',
    'Built 2 production-deployed AI products during undergrad',
    'Completed 10+ professional certifications (Coursera, IBM, Deloitte)',
  ],
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-80 h-80 opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(57,255,20,0.4) 0%, transparent 70%)',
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
          <span className="text-xs font-display tracking-[0.4em] text-neon-green uppercase">04 /</span>
          <h2 className="section-heading font-display font-bold text-neon-green">
            EXPERIENCE
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(57,255,20,0.3), transparent)' }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="glass-card rounded-3xl overflow-hidden relative group hover:glow-cyan transition-all duration-500"
            style={{ borderColor: 'rgba(0,243,255,0.2)' }}
          >
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }} />
            <div className="p-8">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-primary"
                  style={{ background: 'rgba(0,243,255,0.1)', border: '1px solid rgba(0,243,255,0.3)' }}
                >
                  <Briefcase size={22} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-neon-cyan mb-0.5">{experience.role}</h3>
                  <p className="text-foreground font-semibold">{experience.company}</p>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar size={12} /> {experience.period}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin size={12} /> {experience.location}
                    </span>
                    <span className="neon-pill-cyan px-2 py-0.5 rounded-full text-xs font-display">{experience.type}</span>
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-3 mb-6">
                {experience.bullets.map((bullet, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-primary"
                      style={{ boxShadow: '0 0 6px var(--primary)' }}
                    />
                    <p className="text-sm text-muted-foreground leading-relaxed">{bullet}</p>
                  </motion.div>
                ))}
              </div>

              {/* Tech badges */}
              <div className="flex flex-wrap gap-2">
                {experience.techBadges.map((badge) => (
                  <span key={badge} className="neon-pill-cyan px-3 py-1 rounded-full text-xs font-display">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="glass-card rounded-3xl overflow-hidden relative group hover:glow-violet transition-all duration-500"
            style={{ borderColor: 'rgba(157,0,255,0.2)' }}
          >
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--secondary), var(--accent))' }} />
            <div className="p-8">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-secondary"
                  style={{ background: 'rgba(157,0,255,0.1)', border: '1px solid rgba(157,0,255,0.3)' }}
                >
                  <GraduationCap size={22} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-neon-violet mb-0.5">{education.degree}</h3>
                  <p className="text-foreground font-semibold">{education.field}</p>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="text-xs text-muted-foreground font-display">{education.institution}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin size={12} /> {education.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <Calendar size={12} /> {education.period}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-3 mb-6">
                {education.highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-secondary"
                      style={{ boxShadow: '0 0 6px var(--secondary)' }}
                    />
                    <p className="text-sm text-muted-foreground leading-relaxed">{h}</p>
                  </motion.div>
                ))}
              </div>

              {/* Status badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
                style={{ background: 'rgba(57,255,20,0.08)', border: '1px solid rgba(57,255,20,0.3)' }}
              >
                <span
                  className="w-2 h-2 rounded-full bg-neon-green animate-pulse"
                  style={{ boxShadow: '0 0 8px var(--neon-green)' }}
                />
                <span className="text-xs font-display text-neon-green tracking-widest">CURRENTLY ENROLLED</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}