import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-background circuit-bg">
      {/* Fixed nav */}
      <Header />

      {/* Page sections */}
      <HeroSection />

      {/* Neon divider */}
      <hr className="neon-divider max-w-7xl mx-auto" />

      <AboutSection />

      <hr className="neon-divider max-w-7xl mx-auto" />

      <SkillsSection />

      <hr className="neon-divider max-w-7xl mx-auto" />

      <ProjectsSection />

      <hr className="neon-divider max-w-7xl mx-auto" />

      <ExperienceSection />

      <hr className="neon-divider max-w-7xl mx-auto" />

      <CertificationsSection />

      <hr className="neon-divider max-w-7xl mx-auto" />

      <ContactSection />

      <Footer />
    </main>
  );
}