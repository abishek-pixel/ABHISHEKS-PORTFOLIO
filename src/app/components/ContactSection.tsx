'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Copy, MessageCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import emailjs from 'emailjs-com';

// Inline SVG brand icons (lucide-react v1 removed brand icons)
const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormData = { name: '', email: '', subject: '', message: '' };

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setSending(true);

    try {
      /* EmailJS integration — replace with your Service ID, Template ID, and Public Key */
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || 'Portfolio Contact',
          message: form.message,
          to_email: 'abhishek47kamthe@gmail.com',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setSent(true);
      setForm(initialForm);
      toast.success('Message sent! I\'ll get back to you soon.');
    } catch {
      toast.error('Failed to send. Please email directly: abhishek47kamthe@gmail.com');
    } finally {
      setSending(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('abhishek47kamthe@gmail.com');
    toast.success('Email copied to clipboard!');
  };

  const contactInfo = [
    {
      icon: <Mail size={18} />,
      label: 'Email',
      value: 'abhishek47kamthe@gmail.com',
      action: copyEmail,
      actionLabel: 'Copy',
      color: 'cyan' as const,
    },
    {
      icon: <Phone size={18} />,
      label: 'Phone / WhatsApp',
      value: '+91-9657459759',
      action: () => window.open('https://wa.me/919657459759', '_blank'),
      actionLabel: 'WhatsApp',
      color: 'green' as const,
    },
    {
      icon: <MapPin size={18} />,
      label: 'Location',
      value: 'Pune, Maharashtra, India',
      color: 'violet' as const,
    },
  ];

  const socials = [
    { icon: <GithubIcon size={20} />, label: 'GitHub', url: 'https://github.com/abishek-pixel', color: 'cyan' as const },
    { icon: <LinkedinIcon size={20} />, label: 'LinkedIn', url: 'https://www.linkedin.com/in/abhishek-kamthe-579728307', color: 'magenta' as const },
    { icon: <MessageCircle size={20} />, label: 'WhatsApp', url: 'https://wa.me/919657459759', color: 'green' as const },
  ];

  const colorBorderMap = {
    cyan: 'rgba(0,243,255,0.2)',
    magenta: 'rgba(255,0,170,0.2)',
    violet: 'rgba(157,0,255,0.2)',
    green: 'rgba(57,255,20,0.2)',
  };
  const colorTextMap = {
    cyan: 'text-neon-cyan',
    magenta: 'text-neon-magenta',
    violet: 'text-neon-violet',
    green: 'text-neon-green',
  };
  const colorBgMap = {
    cyan: 'rgba(0,243,255,0.1)',
    magenta: 'rgba(255,0,170,0.1)',
    violet: 'rgba(157,0,255,0.1)',
    green: 'rgba(57,255,20,0.1)',
  };
  const hoverMap = {
    cyan: 'hover:glow-cyan',
    magenta: 'hover:glow-magenta',
    violet: 'hover:glow-violet',
    green: 'hover:glow-green',
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/4 w-96 h-96 opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,243,255,0.5) 0%, transparent 70%)',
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
          <span className="text-xs font-display tracking-[0.4em] text-primary uppercase">06 /</span>
          <h2 className="section-heading font-display font-bold text-neon-cyan">
            CONTACT
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(0,243,255,0.3), transparent)' }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                Let&apos;s Build Something{' '}
                <span className="text-neon-cyan">Intelligent</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Whether you want to collaborate on AI research, discuss product ideas, or explore
                opportunities — I&apos;m always open to connecting. Drop me a message and I&apos;ll
                respond within 24 hours.
              </p>
            </div>

            {/* Contact info cards */}
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4"
                  style={{ borderColor: colorBorderMap[item.color] }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorTextMap[item.color]}`}
                      style={{ background: colorBgMap[item.color], border: `1px solid ${colorBorderMap[item.color]}` }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-display tracking-widest mb-0.5">{item.label}</div>
                      <div className={`text-sm font-semibold ${colorTextMap[item.color]}`}>{item.value}</div>
                    </div>
                  </div>
                  {item.action && (
                    <button
                      onClick={item.action}
                      className={`flex items-center gap-1 text-xs font-display tracking-widest px-3 py-1.5 rounded-full transition-all duration-300 ${colorTextMap[item.color]}`}
                      style={{ background: colorBgMap[item.color], border: `1px solid ${colorBorderMap[item.color]}` }}
                    >
                      {item.actionLabel === 'Copy' ? <Copy size={12} /> : <MessageCircle size={12} />}
                      {item.actionLabel}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center glass-card ${colorTextMap[s.color]} ${hoverMap[s.color]} transition-all duration-300`}
                  style={{ borderColor: colorBorderMap[s.color] }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
              <div
                className="h-1 w-full absolute top-0 left-0"
                style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary), var(--accent))' }}
              />

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center gap-4"
                >
                  <CheckCircle size={56} className="text-neon-green" style={{ filter: 'drop-shadow(0 0 20px var(--neon-green))' }} />
                  <h4 className="font-display font-bold text-xl text-foreground">Message Sent!</h4>
                  <p className="text-muted-foreground text-sm">I&apos;ll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-neon-cyan px-6 py-2 rounded-full font-display text-sm tracking-widest mt-4"
                  >
                    SEND ANOTHER
                  </button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 pt-4">
                  <h3 className="font-display font-bold text-lg text-foreground mb-6 tracking-wide">
                    Send a Message
                  </h3>

                  {/* Name + Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-display text-muted-foreground tracking-widest mb-2">
                        NAME <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300"
                        style={{
                          border: '1px solid rgba(0,243,255,0.2)',
                        }}
                        onFocus={(e) => { e.target.style.borderColor = 'rgba(0,243,255,0.6)'; e.target.style.boxShadow = '0 0 15px rgba(0,243,255,0.15)'; }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(0,243,255,0.2)'; e.target.style.boxShadow = 'none'; }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-display text-muted-foreground tracking-widest mb-2">
                        EMAIL <span className="text-accent">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300"
                        style={{ border: '1px solid rgba(0,243,255,0.2)' }}
                        onFocus={(e) => { e.target.style.borderColor = 'rgba(0,243,255,0.6)'; e.target.style.boxShadow = '0 0 15px rgba(0,243,255,0.15)'; }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(0,243,255,0.2)'; e.target.style.boxShadow = 'none'; }}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-display text-muted-foreground tracking-widest mb-2">
                      SUBJECT
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300"
                      style={{ border: '1px solid rgba(0,243,255,0.2)' }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(0,243,255,0.6)'; e.target.style.boxShadow = '0 0 15px rgba(0,243,255,0.15)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(0,243,255,0.2)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-display text-muted-foreground tracking-widest mb-2">
                      MESSAGE <span className="text-accent">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project, idea, or opportunity..."
                      className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300 resize-none"
                      style={{ border: '1px solid rgba(0,243,255,0.2)' }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(0,243,255,0.6)'; e.target.style.boxShadow = '0 0 15px rgba(0,243,255,0.15)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(0,243,255,0.2)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  {/* Note */}
                  <p className="text-xs text-muted-foreground font-display tracking-wide">
                    Your message will be sent to{' '}
                    <span className="text-primary">abhishek47kamthe@gmail.com</span>
                    {' '}and a WhatsApp notification to{' '}
                    <span className="text-neon-green">+91-9657459759</span>
                  </p>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full btn-solid-cyan py-4 rounded-xl font-display font-bold text-sm tracking-widest flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        SENDING...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        SEND MESSAGE
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}