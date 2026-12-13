import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  BadgeCheck,
  FileText,
  Layers,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Lang } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { AnimatedCounter } from './AnimatedCounter';
import { TechMarquee } from './TechMarquee';

interface HeroProps {
  lang: Lang;
  onOpenResume: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const Hero: React.FC<HeroProps> = ({ lang, onOpenResume }) => {
  return (
    <section id="top" className="relative">
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left column: kinetic staggered entrance */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-black/10 bg-white/80 px-3 py-1.5 text-xs text-[#525866] backdrop-blur-md dark:border-white/15 dark:bg-[#111216]/80 dark:text-[#9ca3af]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10b981]" />
              </span>
              <span>{PROFILE.availability[lang]}</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-3">
              <p className="font-mono text-xs font-medium text-[#2563eb] dark:text-[#3b82f6]">
                {PROFILE.role[lang]}
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6] sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
                {lang === 'en'
                  ? 'Architecting multi-tenant SaaS, telecom automation, and full-stack business systems'
                  : 'মাল্টি-টেন্যান্ট SaaS, টেলিকম অটোমেশন ও পূর্ণাঙ্গ বিজনেস সিস্টেম আর্কিটেক্ট'}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#525866] dark:text-[#9ca3af]">
                {PROFILE.bio[lang]}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <motion.a
                href="#projects"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563eb] px-5 text-sm font-medium text-white shadow-lg shadow-[#2563eb]/20 transition-colors hover:bg-[#1d4ed8]"
              >
                <span>{lang === 'en' ? 'Explore Systems' : 'প্রজেক্ট দেখুন'}</span>
                <ArrowDownRight size={16} strokeWidth={1.5} />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenResume}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-black/15 bg-white/85 px-4 text-sm font-medium text-[#111216] backdrop-blur-md transition-colors hover:border-[#2563eb]/50 hover:bg-white dark:border-white/15 dark:bg-[#111216]/85 dark:text-[#f3f4f6] dark:hover:bg-[#1c1f26]"
              >
                <FileText size={16} strokeWidth={1.5} className="text-[#2563eb] dark:text-[#3b82f6]" />
                <span>{lang === 'en' ? 'View Printable CV' : 'প্রিন্টেবল CV দেখুন'}</span>
              </motion.button>

              <motion.a
                href="#contact"
                whileHover={{ x: 3 }}
                className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#525866] transition-colors hover:text-[#111216] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
              >
                <Send size={15} strokeWidth={1.5} />
                <span>{lang === 'en' ? 'Get in touch' : 'যোগাযোগ করুন'}</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column: 3D Floating Transparent Portrait Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard maxTilt={11} className="group rounded-3xl">
              <div
                style={{ transformStyle: 'preserve-3d' }}
                className="relative overflow-hidden rounded-3xl border border-black/10 bg-white/70 shadow-2xl backdrop-blur-md dark:border-white/15 dark:bg-[#111216]/75"
              >
                {/* Stage area with transparent portrait cutout & 3D orbital rings behind */}
                <div className="relative flex h-[390px] items-end justify-center overflow-hidden sm:h-[430px]">
                  {/* Studio backlight radial glow behind transparent portrait */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(37,99,235,0.34),rgba(16,185,129,0.12)_48%,transparent_75%)]"
                  />

                  {/* Subtle architectural grid inside portrait stage */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-35"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(59,130,246,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.16) 1px, transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />

                  {/* Layer 2: Counter-rotating 3D orbital rings BEHIND portrait */}
                  <motion.svg
                    aria-hidden="true"
                    viewBox="0 0 400 400"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    style={{ transform: 'translateZ(12px)' }}
                    className="pointer-events-none absolute top-6 h-[320px] w-[320px] text-[#2563eb]/35 dark:text-[#3b82f6]/35"
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="165"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeDasharray="8 8"
                    />
                    <circle
                      cx="200"
                      cy="35"
                      r="4"
                      fill="currentColor"
                    />
                  </motion.svg>

                  <motion.svg
                    aria-hidden="true"
                    viewBox="0 0 400 400"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    style={{ transform: 'translateZ(18px)' }}
                    className="pointer-events-none absolute top-14 h-[250px] w-[250px] text-[#10b981]/35"
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="125"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="4 10"
                    />
                    <circle
                      cx="325"
                      cy="200"
                      r="3.5"
                      fill="currentColor"
                    />
                  </motion.svg>

                  {/* Layer 3: Transparent PNG Cutout standing in 3D space */}
                  <img
                    src={PROFILE.portrait}
                    alt="Shamim Ahommad portrait"
                    style={{ transform: 'translateZ(34px)' }}
                    className="relative z-10 h-[92%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_20px_40px_rgba(37,99,235,0.35)] transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />

                  {/* Bottom soft vignette blending cutout edge smoothly */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-white/95 via-white/40 to-transparent dark:from-[#111216] dark:via-[#111216]/50"
                  />

                  {/* Layer 4: Floating 3D badges in Z-space */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transform: 'translateZ(52px)' }}
                    className="absolute left-3.5 top-3.5 z-30 inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white/85 px-3 py-1.5 font-mono text-[11px] font-medium text-[#111216] shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0a0b0d]/85 dark:text-[#f3f4f6]"
                  >
                    <ShieldCheck size={14} strokeWidth={1.5} className="text-[#10b981]" />
                    <span>{PROFILE.domain}</span>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                    style={{ transform: 'translateZ(56px)' }}
                    className="absolute right-3.5 top-14 z-30 hidden items-center gap-1.5 rounded-xl border border-black/10 bg-white/85 px-3 py-1.5 font-mono text-[11px] font-medium text-[#111216] shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0a0b0d]/85 dark:text-[#f3f4f6] sm:inline-flex"
                  >
                    <Layers size={13} strokeWidth={1.5} className="text-[#2563eb] dark:text-[#3b82f6]" />
                    <span>8+ Live Systems</span>
                  </motion.div>
                </div>

                {/* Bottom info bar */}
                <div className="relative z-30 flex items-center justify-between gap-2 border-t border-black/10 bg-white/90 px-4 py-3.5 backdrop-blur-md dark:border-white/10 dark:bg-[#111216]/90">
                  <div className="flex items-center gap-2 text-xs text-[#525866] dark:text-[#9ca3af]">
                    <MapPin size={15} strokeWidth={1.5} />
                    <span>{PROFILE.location[lang]}</span>
                  </div>
                  <a
                    href="https://g.co/kgs/QatoKN"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#fafafa] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111216] transition-colors hover:border-[#2563eb]/50 dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6]"
                  >
                    <BadgeCheck size={14} strokeWidth={1.5} className="text-[#2563eb] dark:text-[#3b82f6]" />
                    <span>{lang === 'en' ? 'Google Verified' : 'Google ভেরিফায়েড'}</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* 3D Bento stat strip with AnimatedCounter */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.value + idx}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard maxTilt={8} className="group rounded-xl">
                <div className="flex h-full flex-col justify-between gap-2 rounded-xl border border-black/10 bg-white/80 p-4 backdrop-blur-md transition-colors group-hover:border-[#2563eb]/45 dark:border-white/10 dark:bg-[#111216]/80 sm:p-5">
                  <span className="font-mono text-xs text-[#525866] dark:text-[#9ca3af]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="text-2xl font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6] sm:text-3xl">
                      <AnimatedCounter value={stat.value} />
                    </span>
                    <span className="text-xs text-[#525866] dark:text-[#9ca3af]">
                      {stat.label[lang]}
                    </span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Continuous kinetic tech stack marquee */}
      <TechMarquee />
    </section>
  );
};
