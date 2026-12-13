import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CheckCircle2, Lock, Server, X } from 'lucide-react';
import { Lang, ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-black/10 bg-[#fafafa] p-5 dark:border-white/15 dark:bg-[#111216] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#525866] dark:text-[#9ca3af]">
                  <span>{project.index}</span>
                  <span>•</span>
                  <span>{project.categoryLabel[lang]}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5 text-[#10b981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                    {project.status[lang]}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6] sm:text-2xl"
                >
                  {project.name}
                </h3>
                <p className="text-sm text-[#2563eb] dark:text-[#3b82f6]">
                  {project.subtitle[lang]}
                </p>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white text-[#525866] transition-colors hover:text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
              >
                <X size={16} strokeWidth={1.5} />
              </motion.button>
            </div>

            {/* Body */}
            <div className="mt-6 flex flex-col gap-6">
              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((m, idx) => (
                  <motion.div
                    key={m.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="rounded-xl border border-black/10 bg-white p-3.5 dark:border-white/10 dark:bg-[#16181d]"
                  >
                    <div className="font-mono text-sm font-semibold tabular-nums text-[#111216] dark:text-[#f3f4f6]">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-xs text-[#525866] dark:text-[#9ca3af]">
                      {m.label[lang]}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#16181d]">
                  <h4 className="font-mono text-xs font-medium text-[#525866] dark:text-[#9ca3af]">
                    {lang === 'en' ? 'Problem Space' : 'সমস্যার প্রেক্ষাপট'}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#111216] dark:text-[#e5e7eb]">
                    {project.problem[lang]}
                  </p>
                </div>
                <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#16181d]">
                  <h4 className="font-mono text-xs font-medium text-[#2563eb] dark:text-[#3b82f6]">
                    {lang === 'en' ? 'Engineered Solution' : 'বাস্তবায়িত সমাধান'}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#111216] dark:text-[#e5e7eb]">
                    {project.solution[lang]}
                  </p>
                </div>
              </div>

              {/* System Architecture Flow */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#525866] dark:text-[#9ca3af]">
                  <Server size={14} strokeWidth={1.5} />
                  <span>
                    {lang === 'en' ? 'System Architecture Blueprint' : 'সিস্টেম আর্কিটেকচার লেয়ার'}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  {project.architecture.map((node, index) => (
                    <React.Fragment key={node.layer}>
                      <motion.div
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + index * 0.06 }}
                        className="flex flex-col gap-1.5 rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#16181d]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#111216] dark:text-[#f3f4f6]">
                            {node.layer}
                          </span>
                          <span className="rounded-md border border-black/10 bg-[#fafafa] px-2 py-0.5 font-mono text-[11px] text-[#2563eb] dark:border-white/10 dark:bg-[#111216] dark:text-[#3b82f6]">
                            {node.tech}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#525866] dark:text-[#9ca3af]">
                          {node.detail[lang]}
                        </p>
                      </motion.div>
                      {index < project.architecture.length - 1 && (
                        <div className="flex justify-center text-[#525866] dark:text-[#9ca3af]">
                          <ArrowDown size={14} strokeWidth={1.5} />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Key Highlights */}
              <div className="flex flex-col gap-2.5">
                <h4 className="font-mono text-xs font-medium text-[#525866] dark:text-[#9ca3af]">
                  {lang === 'en' ? 'Key Capabilities' : 'মূল বৈশিষ্ট্যসমূহ'}
                </h4>
                <ul className="flex flex-col gap-2">
                  {project.highlights[lang].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#111216] dark:text-[#e5e7eb]"
                    >
                      <CheckCircle2
                        size={16}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0 text-[#10b981]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Tech Stack */}
              <div className="flex flex-col gap-2">
                <h4 className="font-mono text-xs font-medium text-[#525866] dark:text-[#9ca3af]">
                  {lang === 'en' ? 'Technology Stack' : 'ব্যবহৃত প্রযুক্তি'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-black/10 bg-white px-2.5 py-1 font-mono text-xs text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5 dark:border-white/10">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#525866] dark:text-[#9ca3af]">
                <Lock size={14} strokeWidth={1.5} />
                <span>{project.repoType[lang]}</span>
              </div>

              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563eb] px-4 text-xs font-medium text-white transition-colors hover:bg-[#1d4ed8]"
                  >
                    <span>{lang === 'en' ? 'Open Live Production' : 'লাইভ সাইট দেখুন'}</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-9 items-center rounded-lg border border-black/10 bg-white px-4 text-xs font-medium text-[#111216] transition-colors hover:bg-black/5 dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6] dark:hover:bg-white/5"
                >
                  {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
