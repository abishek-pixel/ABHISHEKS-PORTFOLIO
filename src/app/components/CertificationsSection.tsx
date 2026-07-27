'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

interface Cert {
  title: string;
  issuer: string;
  url: string;
  color: 'cyan' | 'magenta' | 'violet' | 'green';
  colSpan?: number;
}

/* BENTO GRID AUDIT
 * Array has 8 cards: [PowerBI, DataVizR, GettingStartedR, GenAI, MLCapstone, Tableau, PythonDS, Cybersecurity]
 * 3-col grid:
 * Row 1: [col-1: PowerBI cs-1] [col-2: DataVizR cs-1] [col-3: GettingStartedR cs-1]
 * Row 2: [col-1: GenAI cs-1] [col-2: MLCapstone cs-1] [col-3: Tableau cs-1]
 * Row 3: [col-1: PythonDS cs-1] [col-2: Cybersecurity cs-2]
 * Placed 8/8 cards ✓
 */
const certifications: Cert[] = [
  {
    title: 'Data Modeling in Power BI',
    issuer: 'Microsoft / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/0OKLJSCF5H8K?utm_product=course',
    color: 'cyan',
  },
  {
    title: 'Data Visualization in R with ggplot2',
    issuer: 'Johns Hopkins / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/records/MGGQGXW7ZM4C',
    color: 'magenta',
  },
  {
    title: 'Getting Started with Data Visualization in R',
    issuer: 'Johns Hopkins University',
    url: 'https://www.coursera.org/account/accomplishments/records/TY0JDWZ5LEAJ',
    color: 'violet',
  },
  {
    title: 'Generative AI: Introduction and Applications',
    issuer: 'IBM / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/records/J46G4KN5JRFX',
    color: 'cyan',
  },
  {
    title: 'Machine Learning Capstone',
    issuer: 'IBM / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/records/OE9T0A75G540',
    color: 'green',
  },
  {
    title: 'Introduction to Tableau',
    issuer: 'Tableau / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/records/TEPBH0L1KZ9Q',
    color: 'magenta',
  },
  {
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/records/YEYKJFMDDYYI',
    color: 'violet',
  },
  {
    title: 'Foundations of Cybersecurity',
    issuer: 'Google / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/records/71P8E6YEJHZN',
    color: 'cyan',
    colSpan: 2,
  },
];

const additionalCerts = [
  { title: 'Data Analytics Job Simulation', issuer: 'Deloitte Australia', color: 'magenta' as const },
  { title: 'Machine Learning Specialization', issuer: 'IBM', color: 'cyan' as const },
];

const colorBorderMap = {
  cyan: 'rgba(0,243,255,0.2)',
  magenta: 'rgba(255,0,170,0.2)',
  violet: 'rgba(157,0,255,0.2)',
  green: 'rgba(57,255,20,0.2)',
};

const colorHoverMap = {
  cyan: 'hover:glow-cyan',
  magenta: 'hover:glow-magenta',
  violet: 'hover:glow-violet',
  green: 'hover:glow-green',
};

const colorTextMap = {
  cyan: 'text-neon-cyan',
  magenta: 'text-neon-magenta',
  violet: 'text-neon-violet',
  green: 'text-neon-green',
};

const colorIconBgMap = {
  cyan: 'rgba(0,243,255,0.1)',
  magenta: 'rgba(255,0,170,0.1)',
  violet: 'rgba(157,0,255,0.1)',
  green: 'rgba(57,255,20,0.1)',
};

const pillMap = {
  cyan: 'neon-pill-cyan',
  magenta: 'neon-pill-magenta',
  violet: 'neon-pill-violet',
  green: 'neon-pill-green',
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 px-6 relative overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,0,170,0.5) 0%, transparent 70%)',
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
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-xs font-display tracking-[0.4em] text-accent uppercase">05 /</span>
          <h2 className="section-heading font-display font-bold text-neon-magenta">
            CERTIFICATIONS
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(255,0,170,0.3), transparent)' }} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-muted-foreground text-sm mb-12 font-display tracking-wide"
        >
          Click any card to verify on Coursera
        </motion.p>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {certifications.map((cert, i) => (
            /* BENTO MAP: cards 0-5 are cs-1, card 6 is cs-1, card 7 is cs-2 */
            <motion.a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className={`cert-card glass-card rounded-2xl p-6 flex flex-col gap-4 ${colorHoverMap[cert.color]} ${
                cert.colSpan === 2 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
              style={{ borderColor: colorBorderMap[cert.color] }}
              aria-label={`View certificate: ${cert.title}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorTextMap[cert.color]}`}
                  style={{ background: colorIconBgMap[cert.color], border: `1px solid ${colorBorderMap[cert.color]}` }}
                >
                  <Award size={18} />
                </div>
                <ExternalLink size={14} className="text-muted-foreground flex-shrink-0 mt-1 opacity-60" />
              </div>
              <div>
                <h4 className={`font-display font-bold text-sm leading-snug mb-2 ${colorTextMap[cert.color]}`}>
                  {cert.title}
                </h4>
                <span className={`${pillMap[cert.color]} px-3 py-1 rounded-full text-xs font-display`}>
                  {cert.issuer}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Additional Certs (no link) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {additionalCerts.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`cert-card glass-card rounded-2xl p-6 flex items-center gap-4 ${colorHoverMap[cert.color]}`}
              style={{ borderColor: colorBorderMap[cert.color] }}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorTextMap[cert.color]}`}
                style={{ background: colorIconBgMap[cert.color], border: `1px solid ${colorBorderMap[cert.color]}` }}
              >
                <Award size={18} />
              </div>
              <div>
                <h4 className={`font-display font-bold text-sm ${colorTextMap[cert.color]}`}>{cert.title}</h4>
                <span className="text-xs text-muted-foreground">{cert.issuer}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}