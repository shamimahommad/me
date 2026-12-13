import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone, Send } from 'lucide-react';
import { Lang } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Lang;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderContext, setSenderContext] = useState('');
  const [messageBody, setMessageBody] = useState('');

  const copyValue = async (type: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(type);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const buildComposedText = () => {
    const header = senderName ? `Hi Shamim, I am ${senderName}` : 'Hi Shamim';
    const rolePart = senderContext ? ` (${senderContext})` : '';
    const body = messageBody || 'I reviewed your portfolio and would like to discuss an opportunity.';
    return `${header}${rolePart}.\n\n${body}`;
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderContext
        ? `Portfolio Inquiry — ${senderContext}`
        : 'Portfolio Inquiry via shamimahommad.com'
    );
    const body = encodeURIComponent(buildComposedText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(buildComposedText());
    window.open(`https://wa.me/${PROFILE.phoneRaw}?text=${text}`, '_blank', 'noreferrer');
  };

  return (
    <section id="contact" className="bg-[#fafafa] dark:bg-[#0a0b0d]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Direct Channels & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs text-[#2563eb] dark:text-[#3b82f6]">
                {lang === 'en' ? '04 / Direct Contact' : '০৪ / সরাসরি যোগাযোগ'}
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-[#111216] dark:text-[#f3f4f6] sm:text-3xl">
                {lang === 'en'
                  ? 'Discuss a role, system architecture, or build'
                  : 'জব রোল, সিস্টেম আর্কিটেকচার বা প্রজেক্ট নিয়ে কথা বলুন'}
              </h2>
              <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9ca3af]">
                {lang === 'en'
                  ? 'Available for full-time senior engineering opportunities, technical leadership, and custom SaaS/ERP architecture consulting.'
                  : 'ফুল-টাইম সিনিয়র ইঞ্জিনিয়ারিং রোল, টেকনিক্যাল লিডারশিপ এবং কাস্টম SaaS/ERP আর্কিটেকচার কনসাল্টিংয়ের জন্য সরাসরি যোগাযোগ করুন।'}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {/* Email card */}
              <motion.div
                whileHover={{ y: -2 }}
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-4 transition-colors hover:border-[#2563eb]/40 dark:border-white/10 dark:bg-[#111216]"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] text-[#525866] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af]">
                    <Mail size={16} strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-[#525866] dark:text-[#9ca3af]">Email</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate font-mono text-xs font-medium text-[#111216] hover:text-[#2563eb] dark:text-[#f3f4f6] dark:hover:text-[#3b82f6]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => copyValue('email', PROFILE.email)}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] text-[#525866] transition-colors hover:text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
                >
                  {copiedField === 'email' ? (
                    <Check size={14} strokeWidth={1.5} className="text-[#10b981]" />
                  ) : (
                    <Copy size={14} strokeWidth={1.5} />
                  )}
                </motion.button>
              </motion.div>

              {/* Phone / WhatsApp card */}
              <motion.div
                whileHover={{ y: -2 }}
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-4 transition-colors hover:border-[#2563eb]/40 dark:border-white/10 dark:bg-[#111216]"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] text-[#525866] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af]">
                    <Phone size={16} strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-[#525866] dark:text-[#9ca3af]">
                      Phone / WhatsApp
                    </div>
                    <a
                      href={`https://wa.me/${PROFILE.phoneRaw}`}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate font-mono text-xs font-medium tabular-nums text-[#111216] hover:text-[#2563eb] dark:text-[#f3f4f6] dark:hover:text-[#3b82f6]"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => copyValue('phone', PROFILE.phoneDisplay)}
                  aria-label="Copy phone number"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] text-[#525866] transition-colors hover:text-[#111216] dark:border-white/10 dark:bg-[#16181d] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
                >
                  {copiedField === 'phone' ? (
                    <Check size={14} strokeWidth={1.5} className="text-[#10b981]" />
                  ) : (
                    <Copy size={14} strokeWidth={1.5} />
                  )}
                </motion.button>
              </motion.div>
            </div>

            {/* Social profiles */}
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-xs text-[#525866] dark:text-[#9ca3af]">
                {lang === 'en' ? 'Verified Profiles' : 'ভেরিফায়েড প্রোফাইলসমূহ'}
              </span>
              <div className="flex flex-wrap gap-2">
                {PROFILE.socials.map((soc) => (
                  <motion.a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2 }}
                    className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs text-[#111216] transition-colors hover:border-[#2563eb] dark:border-white/10 dark:bg-[#111216] dark:text-[#e5e7eb] dark:hover:border-[#3b82f6]"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} className="text-[#525866] dark:text-[#9ca3af]" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column: Instant Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleEmailSubmit}
              className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#111216] sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
                <h3 className="text-sm font-semibold text-[#111216] dark:text-[#f3f4f6]">
                  {lang === 'en' ? 'Direct Inquiry Composer' : 'দ্রুত বার্তা পাঠান'}
                </h3>
                <span className="font-mono text-[11px] text-[#525866] dark:text-[#9ca3af]">
                  Email / WhatsApp
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-medium text-[#525866] dark:text-[#9ca3af]"
                  >
                    {lang === 'en' ? 'Your Name' : 'আপনার নাম'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. Tariq Rahman' : 'যেমন: তারিক রহমান'}
                    className="h-10 rounded-lg border border-black/10 bg-[#fafafa] px-3 text-sm text-[#111216] outline-none transition-colors focus:border-[#2563eb] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6] dark:focus:border-[#3b82f6]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-context"
                    className="text-xs font-medium text-[#525866] dark:text-[#9ca3af]"
                  >
                    {lang === 'en' ? 'Company / Role or Project Topic' : 'প্রতিষ্ঠান / রোল বা প্রজেক্টের বিষয়'}
                  </label>
                  <input
                    id="contact-context"
                    type="text"
                    value={senderContext}
                    onChange={(e) => setSenderContext(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g. Senior Full-Stack Role / ISP SaaS'
                        : 'যেমন: সিনিয়র ডেভেলপার রোল / SaaS প্রজেক্ট'
                    }
                    className="h-10 rounded-lg border border-black/10 bg-[#fafafa] px-3 text-sm text-[#111216] outline-none transition-colors focus:border-[#2563eb] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6] dark:focus:border-[#3b82f6]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-medium text-[#525866] dark:text-[#9ca3af]"
                >
                  {lang === 'en' ? 'Message' : 'বিস্তারিত বার্তা'}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Share role details, architecture goals, or timeline...'
                      : 'চাকরির রোল, প্রজেক্টের বিবরণ বা সময়সীমা লিখুন...'
                  }
                  className="rounded-lg border border-black/10 bg-[#fafafa] p-3 text-sm text-[#111216] outline-none transition-colors focus:border-[#2563eb] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6] dark:focus:border-[#3b82f6]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#111216] px-4 text-xs font-medium text-white transition-colors hover:bg-[#272b34] dark:bg-[#f3f4f6] dark:text-[#0a0b0d] dark:hover:bg-white"
                >
                  <Send size={15} strokeWidth={1.5} />
                  <span>{lang === 'en' ? 'Send via Email' : 'ইমেইলে পাঠান'}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleWhatsAppSend}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-black/10 bg-[#fafafa] px-4 text-xs font-medium text-[#111216] transition-colors hover:border-[#10b981] hover:text-[#10b981] dark:border-white/10 dark:bg-[#16181d] dark:text-[#f3f4f6]"
                >
                  <MessageSquare size={15} strokeWidth={1.5} />
                  <span>{lang === 'en' ? 'Send via WhatsApp' : 'WhatsApp-এ পাঠান'}</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-[#525866] dark:text-[#9ca3af] sm:flex-row sm:items-center sm:px-6">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.domain})
          </span>
          <span className="font-mono text-[11px]">
            {lang === 'en'
              ? 'Built with React, TypeScript & Tailwind CSS'
              : 'React, TypeScript ও Tailwind CSS দিয়ে নির্মিত'}
          </span>
        </div>
      </footer>
    </section>
  );
};
