import React from 'react';
import { motion } from 'framer-motion';

const STACK_ITEMS = [
  'React 19',
  'Next.js 16',
  'TypeScript',
  'Core PHP 8.2',
  'PostgreSQL 16',
  'Prisma ORM',
  'MikroTik RouterOS API',
  'Kotlin Jetpack Compose',
  'Android TV Leanback',
  'Flutter & Dart',
  'Node.js & Express',
  'Docker & Coolify',
  'bKash / Nagad PGW',
  'HLS & Byte-Range Proxy',
];

export const TechMarquee: React.FC = () => {
  return (
    <div className="no-print relative overflow-hidden border-y border-black/10 bg-white/70 py-3 backdrop-blur-md dark:border-white/10 dark:bg-[#0d0f14]/80">
      <div className="flex w-max">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex shrink-0 items-center gap-6 pr-6"
        >
          {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-6">
              <span className="font-mono text-xs font-medium text-[#525866] dark:text-[#9ca3af]">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb] dark:bg-[#3b82f6]" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
