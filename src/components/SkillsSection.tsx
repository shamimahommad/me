import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Network } from 'lucide-react';
import { Lang } from '../types/portfolio';
import { SKILL_GROUPS } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

interface SkillsSectionProps {
  lang: Lang;
}

const ICONS = [Code2, Database, Network, Cpu];

export const SkillsSection: React.FC<SkillsSectionProps> = ({ lang }) => {
  return (
    <section id="skills" className="border-b border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-2"
        >
          <span className="font-mono text-xs text-[#2563eb] dark:text-[#3b82f6]">
            {lang === 'en' ? '02 / Engineering Stack Matrix' : '০২ / টেকনিক্যাল দক্ষতা ম্যাট্রিক্স'}
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6] sm:text-3xl">
            {lang === 'en'
              ? 'From browser interfaces to bare-metal router sockets'
              : 'ব্রাউজার ইন্টারফেস থেকে রাউটার সকেট পর্যন্ত পূর্ণাঙ্গ দক্ষতা'}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#525866] dark:text-[#9ca3af]">
            {lang === 'en'
              ? 'Technologies actively shipped in production across SaaS, ERP, streaming, and mobile platforms.'
              : 'SaaS, ERP, স্ট্রিমিং ও মোবাইল প্ল্যাটফর্মগুলোতে সরাসরি প্রোডাকশনে ব্যবহৃত প্রযুক্তিসমূহ।'}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 28, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard maxTilt={8} className="group rounded-2xl">
                  <div className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-black/10 bg-white/80 p-5 backdrop-blur-md transition-colors group-hover:border-[#2563eb]/45 dark:border-white/10 dark:bg-[#111216]/80 sm:p-6">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] text-[#525866] transition-colors group-hover:border-[#2563eb]/40 group-hover:text-[#2563eb] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af] dark:group-hover:text-[#3b82f6]">
                            <Icon size={16} strokeWidth={1.5} />
                          </span>
                          <h3 className="text-base font-semibold text-[#111216] dark:text-[#f3f4f6]">
                            {group.title[lang]}
                          </h3>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-[#525866] dark:text-[#9ca3af]">
                          {group.index}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9ca3af]">
                        {group.description[lang]}
                      </p>
                    </div>

                    <div className="relative z-20 flex flex-wrap gap-1.5 border-t border-black/10 pt-4 dark:border-white/10">
                      {group.items.map((item, itemIdx) => (
                        <motion.span
                          key={item}
                          initial={{ opacity: 0, scale: 0.88 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.05 + itemIdx * 0.025 }}
                          whileHover={{ y: -2, scale: 1.04 }}
                          className="rounded-md border border-black/10 bg-[#fafafa]/90 px-2.5 py-1 font-mono text-xs text-[#111216] transition-colors hover:border-[#2563eb]/50 dark:border-white/10 dark:bg-[#16181d]/90 dark:text-[#e5e7eb]"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
