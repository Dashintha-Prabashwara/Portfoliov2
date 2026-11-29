'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SOCIAL_LINKS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      const combinedMessage = formData.subject
        ? `[Subject: ${formData.subject}]\n\n${formData.message}`
        : formData.message;

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: combinedMessage,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ loading: false, success: true, error: null });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          loading: false,
          success: false,
          error: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch {
      setStatus({
        loading: false,
        success: false,
        error: 'Network error occurred. Please try again.',
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden bg-surface-container-low/40">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Scroll Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-bright border border-[#111111]/8 font-mono text-xs text-primary font-bold tracking-wider uppercase mb-3">
            <span>[ 06 · INQUIRIES & COLLABORATION ]</span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
            Let&apos;s Build <span className="text-secondary italic">Something Resilient.</span>
          </h2>
          <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant max-w-lg mx-auto">
            Have an engineering challenge, an infrastructure project, or an opportunity? Reach out directly or drop a message below.
          </p>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 max-w-5xl mx-auto items-start">
          {/* Left Column: Direct Info Cards with Scroll Animation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card with Click-to-Copy */}
            <div className="bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-6 shadow-sm hover:border-primary/40 transition-all duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs text-primary font-bold uppercase tracking-wider">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="block font-headline font-bold text-sm sm:text-base text-on-surface hover:text-primary transition-colors mt-1"
                  >
                    {SOCIAL_LINKS.email}
                  </a>
                  <p className="font-body text-xs text-on-surface-variant/70 mt-1">
                    Direct channel for collaborations and inquiries
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface transition-colors"
                  title="Copy email to clipboard"
                >
                  <span className="material-symbols-outlined text-base">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                </button>
              </div>
              {copied && (
                <span className="text-[11px] font-mono text-emerald-600 mt-2 block font-semibold">
                  ✓ Copied to clipboard!
                </span>
              )}
            </div>

            {/* LinkedIn Card */}
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-6 shadow-sm hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs text-primary font-bold uppercase tracking-wider">
                    Professional Network
                  </span>
                  <div className="font-headline font-bold text-sm sm:text-base text-on-surface group-hover:text-primary transition-colors mt-1">
                    LinkedIn / Dashintha Jayawardana
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all">
                  arrow_outward
                </span>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-6 shadow-sm hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs text-primary font-bold uppercase tracking-wider">
                    Code & Repositories
                  </span>
                  <div className="font-headline font-bold text-sm sm:text-base text-on-surface group-hover:text-primary transition-colors mt-1">
                    GitHub / Dashintha-Prabashwara
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all">
                  arrow_outward
                </span>
              </div>
            </a>

            {/* Location Card */}
            <div className="bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-6 shadow-sm">
              <span className="font-mono text-xs text-primary font-bold uppercase tracking-wider">
                Base Location
              </span>
              <div className="font-headline font-bold text-sm sm:text-base text-on-surface mt-1">
                Colombo, Sri Lanka
              </div>
              <div className="font-body text-xs text-on-surface-variant mt-0.5">
                UTC +5:30 • Operating across global remote timezones
              </div>
            </div>
          </motion.div>

          {/* Right Column: Send a Message Form with Scroll Animation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-headline font-bold text-xl text-on-surface mb-1">
                Direct Message
              </h3>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant mb-6">
                Send a quick note and I will get back to your inbox promptly.
              </p>

              {status.success && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm font-body flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">check_circle</span>
                  <span>Thank you! Your message has been dispatched successfully.</span>
                </div>
              )}

              {status.error && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-300 text-red-800 text-sm font-body flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">error</span>
                  <span>{status.error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-on-surface mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-[#111111]/10 focus:border-primary focus:bg-surface-bright focus:outline-none text-sm text-on-surface transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-on-surface mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-[#111111]/10 focus:border-primary focus:bg-surface-bright focus:outline-none text-sm text-on-surface transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono font-bold uppercase tracking-wider text-on-surface mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Infrastructure Discussion"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-[#111111]/10 focus:border-primary focus:bg-surface-bright focus:outline-none text-sm text-on-surface transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono font-bold uppercase tracking-wider text-on-surface mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, question, or timeline..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-[#111111]/10 focus:border-primary focus:bg-surface-bright focus:outline-none text-sm text-on-surface transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full py-3.5 px-6 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-headline font-bold text-sm tracking-wide uppercase hover:shadow-[0_0_20px_rgba(217,84,30,0.4)] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {status.loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <span className="material-symbols-outlined text-base">send</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
