import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { Lang } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenResume,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    { href: '#projects', label: lang === 'en' ? 'Systems' : 'প্রজেক্টসমূহ' },
    { href: '#skills', label: lang === 'en' ? 'Stack' : 'দক্ষতা' },
    { href: '#ventures', label: lang === 'en' ? 'Experience' : 'অভিজ্ঞতা' },
    { href: '#contact', label: lang === 'en' ? 'Contact' : 'যোগাযোগ' },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-black/10 bg-[#fafafa]/85 backdrop-blur-md dark:border-white/10 dark:bg-[#0a0b0d]/85">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#2563eb] dark:bg-[#3b82f6]"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <motion.a
          href="#top"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3 text-sm font-medium text-[#111216] transition-colors hover:text-[#2563eb] dark:text-[#f3f4f6] dark:hover:text-[#3b82f6]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-white font-mono text-xs font-semibold text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6]">
            SA
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-semibold tracking-tight">{PROFILE.name}</span>
            <span className="font-mono text-[11px] text-[#525866] dark:text-[#9ca3af]">
              {PROFILE.domain}
            </span>
          </span>
        </motion.a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              whileHover={{ y: -1 }}
              className="text-sm text-[#525866] transition-colors hover:text-[#111216] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenResume}
            className="hidden items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[#111216] transition-colors hover:border-[#2563eb]/40 hover:bg-black/5 dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6] dark:hover:bg-white/5 sm:inline-flex"
          >
            <FileText size={16} strokeWidth={1.5} className="text-[#525866] dark:text-[#9ca3af]" />
            <span>{lang === 'en' ? 'Resume / CV' : 'সিভি / রেজুমে'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/10 bg-white px-2.5 font-mono text-xs font-medium text-[#111216] transition-colors hover:bg-black/5 dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6] dark:hover:bg-white/5"
          >
            <Globe size={15} strokeWidth={1.5} className="text-[#525866] dark:text-[#9ca3af]" />
            <span>{lang === 'en' ? 'BN' : 'EN'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92, rotate: 15 }}
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-white text-[#525866] transition-colors hover:bg-black/5 hover:text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af] dark:hover:bg-white/5 dark:hover:text-[#f3f4f6]"
          >
            {theme === 'dark' ? (
              <Sun size={16} strokeWidth={1.5} />
            ) : (
              <Moon size={16} strokeWidth={1.5} />
            )}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-white text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6] md:hidden"
          >
            {mobileOpen ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-black/10 bg-[#fafafa] px-4 py-4 dark:border-white/10 dark:bg-[#0a0b0d] md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-[#111216] transition-colors hover:bg-black/5 dark:text-[#f3f4f6] dark:hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-1 inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-left text-sm font-medium text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6]"
              >
                <FileText size={16} strokeWidth={1.5} />
                <span>{lang === 'en' ? 'Open Resume / CV' : 'সিভি / রেজুমে দেখুন'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
