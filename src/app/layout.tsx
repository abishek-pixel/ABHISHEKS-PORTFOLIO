import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Sans, Orbitron } from 'next/font/google';
import { Toaster } from 'sonner';
import '../styles/tailwind.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Abhishek Kamthe — AI/ML Engineer & Full-Stack Developer',
  description: 'Portfolio of Abhishek Kamthe, an AI/ML engineer specializing in Generative AI, multi-agent systems, and SaaS product engineering at MIT ADT University.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
  openGraph: {
    title: 'Abhishek Kamthe — AI/ML Engineer',
    description: 'Generative AI, multi-agent systems, and SaaS product engineering.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${orbitron.variable}`}>
      <body className={`${dmSans.className} bg-background text-foreground antialiased`}>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'rgba(10,10,20,0.95)',
              border: '1px solid rgba(0,243,255,0.3)',
              color: '#00f3ff',
              backdropFilter: 'blur(20px)',
              fontFamily: 'var(--font-sans)',
            },
          }}
        />

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fakportfoli4020back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.19" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /></body>
    </html>
  );
}