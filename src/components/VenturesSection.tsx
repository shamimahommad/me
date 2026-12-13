import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, Briefcase, Check, Music } from 'lucide-react';
import { Lang } from '../types/portfolio';
import { VENTURES } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

interface VenturesSectionProps {
  lang: Lang;
}

export const VenturesSection: React.FC<VenturesSectionProps> = ({ lang }) => {
  return (
    <section id="ventures" className="border-b border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-2"
        >
          <span className="font-mono text-xs text-[#2563eb] dark:text-[#3b82f6]">
            {lang === 'en' ? '03 / Experience & Business Ventures' : '০৩ / অভিজ্ঞতা ও ব্যবসায়িক উদ্যোগ'}
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6] sm:text-3xl">
            {lang === 'en'
              ? 'Engineering leadership & live ventures'
              : 'ইঞ্জিনিয়ারিং নেতৃত্ব ও চলমান উদ্যোগসমূহ'}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#525866] dark:text-[#9ca3af]">
            {lang === 'en'
              ? 'Combining hands-on full-stack software engineering with founder-level ownership of ISP infrastructure and retail ERP operations.'
              : 'ISP অবকাঠামো ও রিটেইল ERP অপারেশনের নেতৃত্বের পাশাপাশি সরাসরি ফুল-স্ট্যাক সফটওয়্যার নির্মাণের অভিজ্ঞতা।'}
          </p>
        </motion.div>

        {/* Experience Grid with 3D tilt */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {VENTURES.map((venture, idx) => (
            <motion.div
              key={venture.id}
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard maxTilt={8} className="group rounded-2xl">
                <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-black/10 bg-white/80 p-5 backdrop-blur-md transition-colors group-hover:border-[#2563eb]/45 dark:border-white/10 dark:bg-[#111216]/80 sm:p-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] text-[#525866] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af]">
                          <Briefcase size={15} strokeWidth={1.5} />
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-[#111216] dark:text-[#f3f4f6]">
                            {venture.organization}
                          </h3>
                          <p className="text-xs font-medium text-[#2563eb] dark:text-[#3b82f6]">
                            {venture.role[lang]}
                          </p>
                        </div>
                      </div>

                      {venture.url && (
                        <a
                          href={venture.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${venture.organization}`}
                          className="relative z-20 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] text-[#525866] transition-colors hover:border-[#2563eb] hover:text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
                        >
                          <ArrowUpRight size={15} strokeWidth={1.5} />
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#525866] dark:text-[#9ca3af]">
                      <span>{venture.period[lang]}</span>
                      <span>•</span>
                      <span>{venture.location[lang]}</span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9ca3af]">
                      {venture.summary[lang]}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2 border-t border-black/10 pt-4 dark:border-white/10">
                    {venture.deliverables[lang].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#111216] dark:text-[#e5e7eb]"
                      >
                        <Check
                          size={14}
                          strokeWidth={1.5}
                          className="mt-0.5 shrink-0 text-[#10b981]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Secondary Creator & Google Verification Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          <TiltCard maxTilt={5} className="group rounded-2xl">
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-black/10 bg-white/80 p-5 backdrop-blur-md transition-colors group-hover:border-[#2563eb]/45 dark:border-white/10 dark:bg-[#111216]/80 sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#fafafa] text-[#2563eb] dark:border-white/10 dark:bg-[#16181d] dark:text-[#3b82f6]">
                  <Music size={18} strokeWidth={1.5} />
                </span>
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#111216] dark:text-[#f3f4f6]">
                      {lang === 'en'
                        ? 'Google-Verified Musical Artist, Author & Trainer'
                        : 'Google-ভেরিফায়েড মিউজিক্যাল আর্টিস্ট, লেখক ও প্রশিক্ষক'}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-md border border-black/10 bg-[#fafafa] px-2 py-0.5 font-mono text-[11px] text-[#525866] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af]">
                      <BadgeCheck size={13} strokeWidth={1.5} className="text-[#2563eb] dark:text-[#3b82f6]" />
                      <span>75K+ Social Reach</span>
                    </span>
                  </div>
                  <p className="max-w-2xl text-xs leading-relaxed text-[#525866] dark:text-[#9ca3af]">
                    {lang === 'en'
                      ? 'Beyond software engineering, indexed on Google Knowledge Graph as a Bangladeshi musical artist and digital creator with instrumental releases across Spotify, YouTube, and Deezer, plus 61K+ Facebook and 16.4K+ Instagram followers.'
                      : 'সফটওয়্যার ইঞ্জিনিয়ারিংয়ের পাশাপাশি Google Knowledge Panel-এ ভেরিফায়েড মিউজিক্যাল আর্টিস্ট ও ক্রিয়েটর—Spotify, YouTube ও Deezer-এ প্রকাশিত মিউজিক এবং Facebook (৬১K+) ও Instagram (১৬.৪K+)-এ সক্রিয় উপস্থিতি।'}
                  </p>
                </div>
              </div>

              <div className="relative z-20 flex shrink-0 flex-wrap items-center gap-2">
                <a
                  href="https://g.co/kgs/QatoKN"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/10 bg-[#fafafa] px-3 text-xs font-medium text-[#111216] transition-colors hover:border-[#2563eb] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6]"
                >
                  <span>Google Panel</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>
                <a
                  href="https://open.spotify.com/artist/4XXCiqE4WSpZlfTqfXEB7r"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/10 bg-[#fafafa] px-3 text-xs font-medium text-[#111216] transition-colors hover:border-[#2563eb] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6]"
                >
                  <span>Spotify</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};
