import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { Lang } from '../types/portfolio';
import { PROFILE, PROJECTS, SKILL_GROUPS, VENTURES } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, lang, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm print:static print:block print:bg-white print:p-0"
          role="dialog"
          aria-modal="true"
          aria-label="Printable Resume"
          onClick={onClose}
        >
          <motion.div
            key="resume-modal-panel"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="print-only-resume max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-black/10 bg-white text-[#111216] shadow-2xl print:max-h-none print:rounded-none print:border-0 print:shadow-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Action bar (hidden when printing) */}
            <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-[#fafafa] px-6 py-3">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-[#111216]">
                  {lang === 'en' ? 'Curriculum Vitae — Print / Save as PDF' : 'কারিকুলাম ভিটা — প্রিন্ট / PDF সেভ'}
                </span>
                <span className="text-xs text-[#525866]">
                  {lang === 'en'
                    ? 'Formatted cleanly for job applications and technical hiring teams'
                    : 'জব অ্যাপ্লিকেশন ও টেকনিক্যাল হায়ারিং টিমের জন্য সাজানো'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => window.print()}
                  className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2563eb] px-4 text-xs font-medium text-white transition-colors hover:bg-[#1d4ed8]"
                >
                  <Printer size={15} strokeWidth={1.5} />
                  <span>{lang === 'en' ? 'Print / Save PDF' : 'প্রিন্ট / PDF সেভ'}</span>
                </motion.button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-[#525866] hover:text-[#111216]"
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Printable CV Sheet */}
            <div className="p-8 sm:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-6 sm:flex-row sm:items-end">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-[#111216]">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-[#2563eb]">
                    {PROFILE.role.en}
                  </p>
                  <p className="mt-1 text-xs text-[#525866]">{PROFILE.location.en}</p>
                </div>
                <div className="flex flex-col gap-1 font-mono text-xs text-[#525866] sm:text-right">
                  <span>{PROFILE.email}</span>
                  <span>{PROFILE.phoneDisplay}</span>
                  <span>https://{PROFILE.domain}</span>
                  <span>linkedin.com/in/shamimahommadboss</span>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="font-mono text-xs font-semibold text-[#111216]">
                  Executive Summary
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#374151]">
                  {PROFILE.bio.en}
                </p>
              </div>

              <div className="mt-6">
                <h2 className="border-b border-black/10 pb-1.5 font-mono text-xs font-semibold text-[#111216]">
                  Leadership &amp; Engineering Experience
                </h2>
                <div className="mt-3 flex flex-col gap-4">
                  {VENTURES.map((v) => (
                    <div key={v.id} className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#111216]">
                          {v.role.en} — {v.organization}
                        </span>
                        <span className="font-mono text-[11px] text-[#525866]">
                          {v.period.en}
                        </span>
                      </div>
                      <p className="text-xs text-[#374151]">{v.summary.en}</p>
                      <ul className="mt-1 list-disc pl-4 text-xs text-[#4b5563]">
                        {v.deliverables.en.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h2 className="border-b border-black/10 pb-1.5 font-mono text-xs font-semibold text-[#111216]">
                  Selected Production Systems
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PROJECTS.slice(0, 6).map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-lg border border-black/10 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#111216]">
                          {proj.name}
                        </span>
                        {proj.liveUrl && (
                          <span className="font-mono text-[10px] text-[#2563eb]">
                            {proj.liveUrl.replace('https://', '')}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-[#4b5563]">
                        {proj.subtitle.en}
                      </p>
                      <p className="mt-1.5 font-mono text-[10px] text-[#6b7280]">
                        {proj.techStack.slice(0, 5).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h2 className="border-b border-black/10 pb-1.5 font-mono text-xs font-semibold text-[#111216]">
                  Technical Skills
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.id} className="text-xs">
                      <span className="font-semibold text-[#111216]">
                        {group.title.en}:{' '}
                      </span>
                      <span className="text-[#4b5563]">{group.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-black/10 pt-4 sm:grid-cols-2">
                <div>
                  <h2 className="font-mono text-xs font-semibold text-[#111216]">
                    Education &amp; Languages
                  </h2>
                  <p className="mt-1 text-xs text-[#374151]">
                    Chandanbaisha Degree College — Class of 2016
                  </p>
                  <p className="mt-0.5 text-xs text-[#525866]">
                    Languages: English (Professional), Bengali (Native)
                  </p>
                </div>
                <div>
                  <h2 className="font-mono text-xs font-semibold text-[#111216]">
                    Public Verification
                  </h2>
                  <p className="mt-1 text-xs text-[#374151]">
                    Google Knowledge Panel: g.co/kgs/QatoKN
                  </p>
                  <p className="mt-0.5 text-xs text-[#525866]">
                    Google-verified Musical Artist, Author &amp; Trainer (75K+ social reach)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
