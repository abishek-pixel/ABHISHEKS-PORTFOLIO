'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, ExternalLink, Terminal } from 'lucide-react';
import ParticleField from './ParticleField';

const SUBTITLES = [
  'AI/ML Engineer',
  'Generative AI Developer',
  'Multi-Agent Systems Architect',
  'SaaS Product Engineer',
  'Full-Stack AI Builder',
];

export default function HeroSection() {
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  // Typewriter effect
  useEffect(() => {
    const current = SUBTITLES[subtitleIndex];
    if (!isDeleting) {
      if (displayed.length < current.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 80);
      } else {
        timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setSubtitleIndex((i) => (i + 1) % SUBTITLES.length);
      }
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, isDeleting, subtitleIndex]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden circuit-bg"
      aria-label="Hero section"
    >
      {/* Deep background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 animate-float-slow"
          style={{
            background: 'radial-gradient(circle, rgba(0,243,255,0.4) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-15 animate-float"
          style={{
            background: 'radial-gradient(circle, rgba(255,0,170,0.4) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animationDelay: '1s',
          }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(157,0,255,0.5) 0%, transparent 70%)',
            filter: 'blur(50px)',
            animation: 'float-slow 8s ease-in-out infinite',
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Particle Field */}
      <ParticleField />

      {/* Radial vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5,5,7,0.7) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto pt-24">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="glass-card px-4 py-2 rounded-full text-xs font-display tracking-widest flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full bg-neon-green animate-pulse"
              style={{ boxShadow: '0 0 8px var(--neon-green)' }}
            />
            <span className="text-neon-green">AVAILABLE FOR OPPORTUNITIES</span>
          </span>
        </motion.div>

        {/* Main Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="hero-name font-display font-black tracking-tight mb-2">
            <span className="block text-neon-cyan glitch" data-text="ABHISHEK">
              ABHISHEK
            </span>
            <span
              className="block gradient-text-cyan-magenta"
              style={{ WebkitTextStroke: '1px transparent' }}
            >
              KAMTHE
            </span>
          </h1>
        </motion.div>

        {/* Typewriter subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-6"
        >
          <div className="flex items-center justify-center gap-3">
            <Terminal size={16} className="text-primary opacity-60" />
            <span className="font-display text-base md:text-xl text-muted-foreground tracking-widest">
              {displayed}
              <span className="typing-cursor" />
            </span>
          </div>
        </motion.div>

        {/* Summary tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-4"
        >
          Building intelligent systems at the intersection of Generative AI, multi-agent architectures,
          and cloud-deployed ML pipelines. Currently at MIT ADT University, Pune.
        </motion.p>

        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          <span className="text-xs font-display text-muted-foreground tracking-widest">
            📞 +91-9657459759
          </span>
          <span className="text-border">·</span>
          <span className="text-xs font-display text-muted-foreground tracking-widest">
            📍 Pune, India
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={() => scrollToSection('projects')}
            className="btn-solid-cyan px-7 py-3 rounded-full font-display font-semibold text-sm tracking-widest flex items-center gap-2"
          >
            <ExternalLink size={16} />
            EXPLORE PROJECTS
          </button>
          <a
            href="https://aether-kappa-one.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-magenta px-7 py-3 rounded-full font-display font-semibold text-sm tracking-widest flex items-center gap-2"
          >
            <ExternalLink size={16} />
            VIEW LIVE WORK
          </a>
          <button
            className="btn-neon-cyan px-7 py-3 rounded-full font-display font-semibold text-sm tracking-widest flex items-center gap-2"
            onClick={() => {
              const link = document.createElement('a');
              link.href = '/assets/resume.pdf';
              link.download = 'Abhishek_Kamthe_Resume.pdf';
              link.click();
            }}
          >
            <Download size={16} />
            DOWNLOAD RESUME
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-xs font-display text-muted-foreground tracking-widest opacity-50">SCROLL</span>
          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center gap-1 group"
            aria-label="Scroll to about"
          >
            <div
              className="w-6 h-10 rounded-full border flex items-start justify-center pt-2"
              style={{ borderColor: 'rgba(0,243,255,0.3)' }}
            >
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-2 rounded-full bg-primary"
              />
            </div>
            <ChevronDown size={16} className="text-primary opacity-60 group-hover:opacity-100 transition-opacity" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}