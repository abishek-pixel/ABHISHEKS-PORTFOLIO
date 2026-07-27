'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Box, Network, ChevronDown, ChevronUp } from 'lucide-react';

// Inline SVG brand icon (lucide-react v1 removed brand icons)
const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

interface Project {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  institution: string;
  liveUrl: string;
  githubUrl?: string;
  color: 'cyan' | 'magenta';
  icon: React.ReactNode;
  description: string;
  bullets: string[];
  techBadges: string[];
}

const projects: Project[] = [
  {
    id: 'scene-forge',
    title: 'Scene-Forge',
    subtitle: 'AI-Powered 3D Scene Generation from Images & Video',
    period: 'Oct 2025 – Present',
    institution: 'MIT ADT University',
    liveUrl: 'https://aether-kappa-one.vercel.app',
    color: 'cyan',
    icon: <Box size={28} />,
    description:
      'An end-to-end AI pipeline that transforms 2D images and video frames into full 3D scene reconstructions using state-of-the-art generative models.',
    bullets: [
      'Architected a multi-stage AI pipeline combining depth estimation, point cloud generation, and neural radiance field (NeRF) synthesis for photorealistic 3D scene reconstruction from single images and video.',
      'Integrated Stable Diffusion and ControlNet for guided scene generation, enabling users to control scene style, lighting, and object placement through natural language prompts.',
      'Built a FastAPI backend with Celery task queues for asynchronous processing of large video inputs, achieving sub-60s scene generation for 30-frame video clips.',
      'Deployed on Vercel (frontend) and cloud GPU instances (backend), implementing auto-scaling and model caching to handle concurrent user sessions.',
      'Developed an interactive React-based 3D viewer with Three.js for real-time scene exploration, zoom, pan, and export functionality.',
      'Implemented RAG-based scene description enhancement using LangChain and vector embeddings to enrich generated scenes with contextual metadata.',
    ],
    techBadges: ['Python', 'FastAPI', 'Celery', 'React', 'Three.js', 'PyTorch', 'NeRF', 'Stable Diffusion', 'LangChain', 'Docker', 'Vercel'],
  },
  {
    id: 'aether',
    title: 'Aether',
    subtitle: 'Multi-Agent AI Research & Knowledge Intelligence Platform',
    period: 'Jan 2026 – Present',
    institution: 'MIT ADT University',
    liveUrl: 'https://aether-kappa-one.vercel.app',
    color: 'magenta',
    icon: <Network size={28} />,
    description:
      'A production-grade multi-agent AI platform for deep research and knowledge synthesis, powered by LangGraph orchestration, graph databases, and hybrid vector search.',
    bullets: [
      'Designed a LangGraph-based multi-agent orchestration system with specialized agents for web research, document analysis, knowledge synthesis, and citation management — coordinated through a supervisor agent.',
      'Integrated Neo4j graph database for storing and querying interconnected knowledge entities, enabling complex multi-hop reasoning across research domains.',
      'Implemented hybrid semantic search using Qdrant vector store with BM25 + dense embedding re-ranking for high-precision document retrieval across large corpora.',
      'Connected Tavily Search API for real-time web intelligence, allowing agents to cross-reference live data with stored knowledge graphs during research sessions.',
      'Built a streaming FastAPI backend with Server-Sent Events (SSE) for real-time agent thought-chain visualization in the frontend, providing full transparency into multi-agent decision processes.',
      'Architected a multi-tenant SaaS model with JWT authentication, rate limiting, and isolated knowledge workspaces per user, deployed on cloud infrastructure with CI/CD pipelines.',
    ],
    techBadges: ['Python', 'LangGraph', 'LangChain', 'Neo4j', 'Qdrant', 'Tavily', 'FastAPI', 'React', 'SSE', 'JWT', 'Docker', 'Vercel'],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const isEven = index % 2 === 0;
  const isCyan = project.color === 'cyan';

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className={`glass-card rounded-3xl overflow-hidden relative group transition-all duration-500 ${
        isCyan ? 'hover:glow-cyan' : 'hover:glow-magenta'
      }`}
      style={{
        borderColor: isCyan ? 'rgba(0,243,255,0.2)' : 'rgba(255,0,170,0.2)',
      }}
    >
      {/* Top accent bar */}
      <div
        className="h-1 w-full"
        style={{
          background: isCyan
            ? 'linear-gradient(90deg, var(--primary), var(--secondary))'
            : 'linear-gradient(90deg, var(--accent), var(--secondary))',
        }}
      />

      {/* Holographic shimmer overlay */}
      <div className="absolute inset-0 holographic opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" aria-hidden="true" />

      <div className="p-8 md:p-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                isCyan ? 'text-primary glow-cyan' : 'text-accent glow-magenta'
              }`}
              style={{
                background: isCyan
                  ? 'rgba(0,243,255,0.1)'
                  : 'rgba(255,0,170,0.1)',
                border: `1px solid ${isCyan ? 'rgba(0,243,255,0.3)' : 'rgba(255,0,170,0.3)'}`,
              }}
            >
              {project.icon}
            </div>
            <div>
              <h3 className={`font-display font-black text-2xl md:text-3xl mb-1 ${isCyan ? 'text-neon-cyan' : 'text-neon-magenta'}`}>
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm font-medium">{project.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 text-xs text-muted-foreground font-display tracking-widest flex-shrink-0">
            <span>{project.period}</span>
            <span>{project.institution}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-base leading-relaxed mb-6">{project.description}</p>

        {/* Bullets */}
        <div className={`space-y-3 mb-6 overflow-hidden transition-all duration-500 ${expanded ? 'max-h-[2000px]' : 'max-h-40'}`}>
          {project.bullets.map((bullet, i) => (
            <div key={i} className="flex items-start gap-3">
              <span
                className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isCyan ? 'bg-primary' : 'bg-accent'}`}
                style={{ boxShadow: isCyan ? '0 0 6px var(--primary)' : '0 0 6px var(--accent)' }}
              />
              <p className="text-sm text-muted-foreground leading-relaxed">{bullet}</p>
            </div>
          ))}
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className={`flex items-center gap-2 text-xs font-display font-semibold tracking-widest mb-6 transition-colors duration-300 ${
            isCyan ? 'text-primary hover:text-foreground' : 'text-accent hover:text-foreground'
          }`}
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {expanded ? 'SHOW LESS' : 'SHOW MORE'}
        </button>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.techBadges.map((badge) => (
            <span
              key={badge}
              className={`px-3 py-1 rounded-full text-xs font-display font-medium tracking-wide ${
                isCyan ? 'neon-pill-cyan' : 'neon-pill-magenta'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-display font-semibold text-sm tracking-widest transition-all duration-300 ${
              isCyan ? 'btn-solid-cyan' : 'btn-neon-magenta'
            }`}
          >
            <ExternalLink size={16} />
            LIVE DEMO
          </a>
          <button
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-display font-semibold text-sm tracking-widest glass-card transition-all duration-300 text-muted-foreground hover:text-foreground`}
          >
            <GithubIcon size={16} />
            SOURCE
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-5 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,243,255,0.8) 0%, rgba(255,0,170,0.4) 50%, transparent 70%)',
          filter: 'blur(100px)',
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
          <span className="text-xs font-display tracking-[0.4em] text-secondary uppercase">03 /</span>
          <h2 className="section-heading font-display font-bold text-neon-violet">
            PROJECTS
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(157,0,255,0.3), transparent)' }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}