'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Cpu, Layers } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const stats = [
  { value: '2+', label: 'Years Building AI', color: 'text-primary' },
  { value: '10+', label: 'Certifications', color: 'text-accent' },
  { value: '2', label: 'Live AI Products', color: 'text-secondary' },
  { value: '2027', label: 'Expected Graduation', color: 'text-neon-green' },
];

const floatingIcons = [
  { Icon: Brain, color: 'text-primary', glow: 'glow-cyan', delay: 0 },
  { Icon: Code2, color: 'text-accent', glow: 'glow-magenta', delay: 0.5 },
  { Icon: Cpu, color: 'text-secondary', glow: 'glow-violet', delay: 1 },
  { Icon: Layers, color: 'text-neon-green', glow: 'glow-green', delay: 1.5 },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,243,255,0.5) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-xs font-display tracking-[0.4em] text-primary uppercase">01 /</span>
          <h2 className="section-heading font-display font-bold text-neon-cyan">
            ABOUT
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(0,243,255,0.3), transparent)' }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
              {/* Scan line effect */}
              <div className="scan-line absolute inset-0 pointer-events-none" aria-hidden="true" />

              <p className="text-foreground text-base md:text-lg leading-relaxed mb-6">
                I&apos;m <span className="text-neon-cyan font-semibold">Abhishek Kamthe</span>, a passionate
                AI/ML engineer and B.Tech student in Artificial Intelligence at{' '}
                <span className="text-accent font-semibold">MIT ADT University, Pune</span> (Expected 2027).
              </p>
              <p className="text-muted-foreground text-base leading-relaxed mb-6">
                I specialize in building production-grade AI systems — from{' '}
                <span className="text-secondary font-semibold">Generative AI pipelines</span> and{' '}
                <span className="text-primary font-semibold">multi-agent architectures</span> to{' '}
                full-stack SaaS products. My work combines deep ML expertise with engineering
                discipline to ship intelligent products that run reliably at scale.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                With hands-on experience in frameworks like{' '}
                <span className="text-neon-green font-semibold">LangGraph, FastAPI, TensorFlow, PyTorch</span>,
                and cloud deployment pipelines, I thrive at the intersection of research and
                real-world product engineering. I&apos;ve interned as a{' '}
                <span className="text-accent font-semibold">Business Data Analyst</span> at iSTUDIO,
                where I delivered data-driven insights through Power BI dashboards and ML models.
              </p>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats?.map((stat, i) => (
                  <motion.div
                    key={stat?.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="glass-card p-4 rounded-xl text-center"
                  >
                    <div className={`font-display font-black text-2xl ${stat?.color} mb-1`}>
                      {stat?.value}
                    </div>
                    <div className="text-xs text-muted-foreground tracking-wide">{stat?.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Floating visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Central orb visualization */}
            <div className="relative flex items-center justify-center h-72">
              {/* Outer rings */}
              {[1, 2, 3]?.map((ring) => (
                <div
                  key={ring}
                  className="absolute rounded-full border opacity-20"
                  style={{
                    width: `${ring * 80}px`,
                    height: `${ring * 80}px`,
                    borderColor: ring % 2 === 0 ? 'var(--accent)' : 'var(--primary)',
                    animation: `orbit ${ring * 4}s linear infinite ${ring % 2 === 0 ? 'reverse' : ''}`,
                    animationDelay: `${ring * 0.3}s`,
                  }}
                  aria-hidden="true"
                />
              ))}

              {/* Center orb */}
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center relative z-10 animate-neon-pulse-cyan"
                style={{
                  background: 'radial-gradient(circle, rgba(0,243,255,0.2) 0%, rgba(0,243,255,0.05) 100%)',
                  border: '1px solid rgba(0,243,255,0.4)',
                }}
              >
                <Brain size={40} className="text-primary" />
              </div>

              {/* Floating icons */}
              {floatingIcons?.map(({ Icon, color, glow, delay }, i) => {
                const angle = (i * 90 * Math.PI) / 180;
                const r = 110;
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                return (
                  <motion.div
                    key={i}
                    className={`absolute w-12 h-12 rounded-full glass-card flex items-center justify-center ${glow} animate-float`}
                    style={{
                      left: `calc(50% + ${x}px - 24px)`,
                      top: `calc(50% + ${y}px - 24px)`,
                      animationDelay: `${delay}s`,
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={20} className={color} />
                  </motion.div>
                );
              })}
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4 rounded-xl border-l-2" style={{ borderLeftColor: 'var(--primary)' }}>
                <div className="text-xs text-muted-foreground mb-1 font-display tracking-widest">INSTITUTION</div>
                <div className="text-sm text-foreground font-semibold">MIT ADT University</div>
                <div className="text-xs text-primary">B.Tech — AI</div>
              </div>
              <div className="glass-card p-4 rounded-xl border-l-2" style={{ borderLeftColor: 'var(--accent)' }}>
                <div className="text-xs text-muted-foreground mb-1 font-display tracking-widest">LOCATION</div>
                <div className="text-sm text-foreground font-semibold">Pune, India</div>
                <div className="text-xs text-accent">Open to Remote</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}