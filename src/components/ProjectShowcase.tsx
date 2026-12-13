import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, Lock } from 'lucide-react';
import { Lang, ProjectCategory, ProjectItem } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

interface ProjectShowcaseProps {
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: { id: ProjectCategory; label: { en: string; bn: string } }[] = [
  { id: 'all', label: { en: 'All Systems', bn: 'সব সিস্টেম' } },
  { id: 'saas', label: { en: 'SaaS Platforms', bn: 'SaaS প্ল্যাটফর্ম' } },
  { id: 'erp', label: { en: 'E-Commerce & ERP', bn: 'ই-কমার্স ও ERP' } },
  { id: 'networking', label: { en: 'Networking & Streaming', bn: 'নেটওয়ার্কিং ও স্ট্রিমিং' } },
  { id: 'mobile', label: { en: 'Mobile & Hardware', bn: 'মোবাইল ও হার্ডওয়্যার' } },
];

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  lang,
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="border-b border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-[#2563eb] dark:text-[#3b82f6]">
              {lang === 'en' ? '01 / Selected Production Systems' : '০১ / প্রোডাকশন সিস্টেমসমূহ'}
            </span>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6] sm:text-3xl">
              {lang === 'en'
                ? 'Built for real operations and scale'
                : 'বাস্তব অপারেশন ও স্কেলের জন্য নির্মিত'}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#525866] dark:text-[#9ca3af]">
              {lang === 'en'
                ? 'Inspect system architecture, technical trade-offs, and infrastructure across 8 live platforms. Source repositories are private enterprise assets.'
                : 'লাইভ ৮টি প্রোডাকশন সিস্টেমের আর্কিটেকচার ও টেকনিক্যাল বিবরণ দেখুন। প্রতিটি প্রজেক্ট প্রাইভেট এন্টারপ্রাইজ রিপোজিটরির অন্তর্ভুক্ত।'}
            </p>
          </div>

          {/* Gliding active pill category tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-black/10 bg-white p-1 dark:border-white/10 dark:bg-[#111216]"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white dark:text-[#0a0b0d]'
                      : 'text-[#525866] hover:text-[#111216] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#2563eb] dark:bg-[#3b82f6]"
                    />
                  )}
                  <span className="relative z-10">{cat.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Animated 3D Bento project grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isHeroSpan = activeCategory === 'all' && idx < 2;
              const colSpanClass = isHeroSpan ? 'lg:col-span-3' : 'lg:col-span-2';

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={colSpanClass}
                >
                  <TiltCard maxTilt={7} className="group rounded-2xl">
                    <article className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-black/10 bg-white p-5 transition-colors group-hover:border-[#2563eb]/45 dark:border-white/10 dark:bg-[#111216] dark:group-hover:border-[#3b82f6]/45 sm:p-6">
                      <div className="flex flex-col gap-4">
                        {/* Top metadata row */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs tabular-nums text-[#525866] dark:text-[#9ca3af]">
                              {project.index}
                            </span>
                            <span className="text-xs text-[#525866] dark:text-[#9ca3af]">•</span>
                            <span className="text-xs font-medium text-[#525866] dark:text-[#9ca3af]">
                              {project.categoryLabel[lang]}
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#525866] dark:text-[#9ca3af]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                            {project.status[lang]}
                          </span>
                        </div>

                        {/* Title & subtitle */}
                        <div className="flex flex-col gap-1.5">
                          <h3 className="text-lg font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6]">
                            {project.name}
                          </h3>
                          <p className="text-xs font-medium text-[#2563eb] dark:text-[#3b82f6]">
                            {project.subtitle[lang]}
                          </p>
                        </div>

                        {/* Solution description */}
                        <p className="line-clamp-3 text-sm leading-relaxed text-[#525866] dark:text-[#9ca3af]">
                          {project.solution[lang]}
                        </p>

                        {/* Metrics strip for featured wide cards */}
                        {isHeroSpan && (
                          <div className="grid grid-cols-3 gap-2 rounded-xl border border-black/10 bg-[#fafafa] p-3 dark:border-white/10 dark:bg-[#16181d]">
                            {project.metrics.map((metric) => (
                              <div key={metric.value} className="flex flex-col gap-0.5">
                                <span className="font-mono text-xs font-semibold tabular-nums text-[#111216] dark:text-[#f3f4f6]">
                                  {metric.value}
                                </span>
                                <span className="text-[11px] text-[#525866] dark:text-[#9ca3af]">
                                  {metric.label[lang]}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Footer: stack & actions */}
                      <div className="relative z-20 flex flex-col gap-4 border-t border-black/10 pt-4 dark:border-white/10">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, isHeroSpan ? 6 : 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-black/10 bg-[#fafafa] px-2 py-0.5 font-mono text-[11px] text-[#525866] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > (isHeroSpan ? 6 : 4) && (
                            <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[#525866] dark:text-[#9ca3af]">
                              +{project.techStack.length - (isHeroSpan ? 6 : 4)}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <motion.button
                            type="button"
                            whileHover={{ x: 2 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#fafafa] px-3 py-1.5 text-xs font-medium text-[#111216] transition-colors hover:border-[#2563eb] hover:text-[#2563eb] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6] dark:hover:border-[#3b82f6] dark:hover:text-[#3b82f6]"
                          >
                            <Layers size={14} strokeWidth={1.5} />
                            <span>
                              {lang === 'en' ? 'Architecture & Specs' : 'আর্কিটেকচার ও বিবরণ'}
                            </span>
                          </motion.button>

                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#525866] transition-colors hover:text-[#111216] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
                            >
                              <span>{lang === 'en' ? 'Live' : 'লাইভ'}</span>
                              <ArrowUpRight size={14} strokeWidth={1.5} />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#525866] dark:text-[#9ca3af]">
                              <Lock size={12} strokeWidth={1.5} />
                              <span>{lang === 'en' ? 'Private' : 'প্রাইভেট'}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
