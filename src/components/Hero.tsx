import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, BadgeCheck, FileText, MapPin, Send, ShieldCheck } from 'lucide-react';
import { Lang } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';
import { HeroBackground3D } from './HeroBackground3D';
import { TiltCard } from './TiltCard';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroProps {
  lang: Lang;
  onOpenResume: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const Hero: React.FC<HeroProps> = ({ lang, onOpenResume }) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-black/10 dark:border-white/10"
    >
      {/* Interactive 3D Rotating Network Mesh Canvas */}
      <HeroBackground3D />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left column: staggered entrance */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-black/10 bg-white/90 px-3 py-1.5 text-xs text-[#525866] backdrop-blur-sm dark:border-white/10 dark:bg-[#111216]/90 dark:text-[#9ca3af]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10b981]" />
              </span>
              <span>{PROFILE.availability[lang]}</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-3">
              <p className="font-mono text-xs text-[#2563eb] dark:text-[#3b82f6]">
                {PROFILE.role[lang]}
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6] sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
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
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#111216] px-4 text-sm font-medium text-white transition-colors hover:bg-[#272b34] dark:bg-[#f3f4f6] dark:text-[#0a0b0d] dark:hover:bg-white"
              >
                <span>{lang === 'en' ? 'Explore Systems' : 'প্রজেক্ট দেখুন'}</span>
                <ArrowDownRight size={16} strokeWidth={1.5} />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenResume}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-black/10 bg-white/90 px-4 text-sm font-medium text-[#111216] backdrop-blur-sm transition-colors hover:border-[#2563eb]/50 hover:bg-black/5 dark:border-white/10 dark:bg-[#111216]/90 dark:text-[#f3f4f6] dark:hover:bg-[#1c1f26]"
              >
                <FileText size={16} strokeWidth={1.5} className="text-[#525866] dark:text-[#9ca3af]" />
                <span>{lang === 'en' ? 'View Printable CV' : 'প্রিন্টেবল CV দেখুন'}</span>
              </motion.button>

              <motion.a
                href="#contact"
                whileHover={{ x: 2 }}
                className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#525866] transition-colors hover:text-[#111216] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
              >
                <Send size={15} strokeWidth={1.5} />
                <span>{lang === 'en' ? 'Get in touch' : 'যোগাযোগ করুন'}</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column: 3D Tilt Studio Portrait with Z-depth floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard maxTilt={9} className="group rounded-2xl">
              <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl dark:border-white/15 dark:bg-[#111216]">
                {/* Floating 3D top-left status badge */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transform: 'translateZ(28px)' }}
                  className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0a0b0d]/80 px-2.5 py-1 font-mono text-[11px] text-[#f3f4f6] backdrop-blur-md"
                >
                  <ShieldCheck size={13} strokeWidth={1.5} className="text-[#10b981]" />
                  <span>{PROFILE.domain}</span>
                </motion.div>

                <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#16181d]">
                  <img
                    src={PROFILE.portrait}
                    alt="Shamim Ahommad portrait"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col gap-3 border-t border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#111216]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-[#525866] dark:text-[#9ca3af]">
                      <MapPin size={15} strokeWidth={1.5} />
                      <span>{PROFILE.location[lang]}</span>
                    </div>
                    <a
                      href="https://g.co/kgs/QatoKN"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-black/10 bg-[#fafafa] px-2 py-1 font-mono text-[11px] text-[#111216] transition-colors hover:border-[#2563eb]/50 dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6]"
                    >
                      <BadgeCheck size={14} strokeWidth={1.5} className="text-[#2563eb] dark:text-[#3b82f6]" />
                      <span>{lang === 'en' ? 'Google Verified' : 'Google ভেরিফায়েড'}</span>
                    </a>
                  </div>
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
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard maxTilt={6} className="group rounded-xl">
                <div className="flex h-full flex-col justify-between gap-2 rounded-xl border border-black/10 bg-white/95 p-4 backdrop-blur-sm transition-colors group-hover:border-[#2563eb]/40 dark:border-white/10 dark:bg-[#111216]/95 sm:p-5">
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
    </section>
  );
};
