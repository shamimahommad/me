import { ProjectItem, SkillGroup, VentureItem } from '../types/portfolio';

export const PROFILE = {
  name: 'Shamim Ahommad',
  handle: 'shamimahommad',
  domain: 'shamimahommad.com',
  email: 'shamimahommad@gmail.com',
  phoneDisplay: '+880 1774-581701',
  phoneRaw: '8801774581701',
  portrait: '/images/shamim-portrait.png',
  location: {
    en: 'Dhaka & Bogra, Bangladesh',
    bn: 'ঢাকা ও বগুড়া, বাংলাদেশ',
  },
  role: {
    en: 'Full-Stack Systems Architect & Tech Entrepreneur',
    bn: 'ফুল-স্ট্যাক সিস্টেম আর্কিটেক্ট ও টেক উদ্যোক্তা',
  },
  availability: {
    en: 'Open to Senior Engineering Roles & System Architecture Consulting',
    bn: 'সিনিয়র ইঞ্জিনিয়ারিং রোল ও সিস্টেম আর্কিটেকচার কনসাল্টিংয়ের জন্য উন্মুক্ত',
  },
  bio: {
    en: 'I design and ship production-grade multi-tenant SaaS platforms, MikroTik telecom automation, serialized POS & accounting ERPs, IPTV streaming infrastructure, and native Kotlin/Flutter apps. Founder behind Star Network and Shamim Traders, with a Google-verified creator footprint across 75K+ followers.',
    bn: 'আমি প্রোডাকশন-গ্রেড মাল্টি-টেন্যান্ট SaaS প্ল্যাটফর্ম, MikroTik টেলিকম অটোমেশন, সিরিয়াল-ভিত্তিক POS ও অ্যাকাউন্টিং ERP, IPTV স্ট্রিমিং এবং নেটিভ Kotlin/Flutter অ্যাপ ডিজাইন ও তৈরি করি। Star Network এবং Shamim Traders-এর উদ্যোক্তা, পাশাপাশি ৭৫K+ ফলোয়ারসহ Google-ভেরিফায়েড ক্রিয়েটর।',
  },
  stats: [
    {
      value: '8+',
      label: { en: 'Live Production Systems', bn: 'লাইভ প্রোডাকশন সিস্টেম' },
    },
    {
      value: '10+',
      label: { en: 'Years Building & Teaching', bn: 'বছরের বিল্ডিং ও প্রশিক্ষণ' },
    },
    {
      value: '4',
      label: { en: 'Platforms: Web, API, TV, Mobile', bn: 'প্ল্যাটফর্ম: ওয়েব, API, টিভি, মোবাইল' },
    },
    {
      value: '75K+',
      label: { en: 'Verified Creator Reach', bn: 'ভেরিফায়েড ক্রিয়েটর রিচ' },
    },
  ],
  socials: [
    {
      label: 'Google Profile',
      href: 'https://g.co/kgs/QatoKN',
      handle: 'g.co/kgs/QatoKN',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/shamimahommadboss',
      handle: 'in/shamimahommadboss',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/shamimahommadboss',
      handle: '@shamimahommadboss',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/shamimahommad',
      handle: '@shamimahommad',
    },
    {
      label: 'YouTube',
      href: 'https://youtube.com/@shamimahommad',
      handle: '@shamimahommad',
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com/shamimahommad',
      handle: '@shamimahommad',
    },
    {
      label: 'Spotify Artist',
      href: 'https://open.spotify.com/artist/4XXCiqE4WSpZlfTqfXEB7r',
      handle: 'Shamim Ahommad',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'netfix',
    index: '01',
    name: 'APEX·PULSE NOC (Netfix)',
    subtitle: {
      en: 'Multi-Tenant ISP Billing, MikroTik Socket & FTTH OSS/BSS Suite',
      bn: 'মাল্টি-টেন্যান্ট ISP বিলিং, MikroTik সকেট ও FTTH OSS/BSS স্যুইট',
    },
    category: 'saas',
    categoryLabel: { en: 'SaaS Platform', bn: 'SaaS প্ল্যাটফর্ম' },
    featured: true,
    status: { en: 'Live Production', bn: 'লাইভ প্রোডাকশন' },
    liveUrl: 'https://app.mugdho.net',
    repoType: { en: 'Private Enterprise Repo', bn: 'প্রাইভেট এন্টারপ্রাইজ রিপো' },
    problem: {
      en: 'Regional ISPs struggled with slow legacy panels, fragmented MikroTik router synchronization, manual due recovery, and lack of real-time optical network visibility across resellers and field technicians.',
      bn: 'আঞ্চলিক ISP-গুলো পুরোনো ধীরগতির প্যানেল, MikroTik রাউটার সিঙ্ক জটিলতা, ম্যানুয়াল বকেয়া আদায় এবং রিসেলার ও ফিল্ড টেকনিশিয়ানদের সমন্বয়হীনতার সমস্যায় ভুগছিল।',
    },
    solution: {
      en: 'Architected a single-container SPA + Core PHP 8.2 REST engine with native RouterOS v6/v7 binary socket control, 7-tier RBAC, OLT/PON/TJ-box core mapping, bKash/Nagad auto-reconnection within seconds, a multi-session Baileys WhatsApp daemon, and dedicated Kotlin Jetpack Compose Android apps for customers and merchants.',
      bn: 'React SPA ও Core PHP 8.2 REST ইঞ্জিনের মাধ্যমে RouterOS v6/v7 সকেট কন্ট্রোল, ৭-স্তরের RBAC, OLT/FTTH অপটিক্যাল বক্স ম্যাপিং, bKash/Nagad অটো-রিকানেক্ট, WhatsApp ডেমন এবং কাস্টমার ও মার্চেন্টদের জন্য ২টি নেটিভ Kotlin Jetpack Compose অ্যাপ তৈরি করা হয়েছে।',
    },
    highlights: {
      en: [
        '7-role RBAC covering Super Admin, ISP Owner, Manager, Collector, Technician, Reseller & Subscriber',
        'Native RouterOS API (Port 8728) for live PPPoE telemetry, active session kicks, and instant unblock',
        'FTTH infrastructure tracker for OLT ports, splitters, TJ boxes, and fiber core color mapping',
        'Dual native Android apps (Customer Self-Care & Merchant Field Collector) built with Jetpack Compose',
      ],
      bn: [
        'সুপার অ্যাডমিন থেকে সাবস্ক্রাইবার পর্যন্ত ৭-ধাপের সম্পূর্ণ RBAC অ্যাক্সেস কন্ট্রোল',
        'লাইভ PPPoE টেলিমেট্রি, সেশন কিক ও অটো-আনব্লকের জন্য নেটিভ RouterOS সকেট API (পোর্ট ৮৭২৮)',
        'OLT পোর্ট, স্প্লিটার, TJ বক্স ও ফাইবার কোর কালার ট্র্যাকিংসহ FTTH অপটিক্যাল ম্যাপ',
        'Jetpack Compose দিয়ে তৈরি কাস্টমার সেলফ-কেয়ার ও মার্চেন্ট ফিল্ড কালেক্টর অ্যান্ড্রয়েড অ্যাপ',
      ],
    },
    metrics: [
      { label: { en: 'Access Roles', bn: 'অ্যাক্সেস রোল' }, value: '7 Tiers' },
      { label: { en: 'API Controllers', bn: 'API কন্ট্রোলার' }, value: '45+' },
      { label: { en: 'Mobile Apps', bn: 'মোবাইল অ্যাপ' }, value: '2 Native' },
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Core PHP 8.2',
      'MySQL InnoDB',
      'MikroTik API',
      'Kotlin Compose',
      'Baileys WS',
      'Docker / Nginx',
    ],
    architecture: [
      {
        layer: 'Web NOC & Mobile Clients',
        tech: 'React 18, Vite, Leaflet, Three.js, Kotlin Jetpack Compose',
        detail: {
          en: 'Executive NOC dashboard, reseller portal, and dual Android apps communicating via stateless JWT APIs.',
          bn: 'এক্সিকিউটিভ NOC ড্যাশবোর্ড, রিসেলার পোর্টাল এবং JWT API যুক্ত দুটি নেটিভ অ্যান্ড্রয়েড অ্যাপ।',
        },
      },
      {
        layer: 'Core API & Socket Engine',
        tech: 'Pure PHP 8.2 OOP, PDO, RouterosAPI (Port 8728)',
        detail: {
          en: 'Low-overhead REST controllers orchestrating billing cycles, BTRC reports, and direct RouterOS sockets.',
          bn: 'বিলিং, BTRC রিপোর্ট ও সরাসরি RouterOS সকেট পরিচালনাকারী হালকা ও দ্রুতগতির PHP কন্ট্রোলার।',
        },
      },
      {
        layer: 'Messaging & Telemetry Daemons',
        tech: 'Node.js Baileys Daemon, Syslog Collector, OLT Cron',
        detail: {
          en: '256MB-capped multi-session WhatsApp daemon and automated cron workers for billing and router sync.',
          bn: 'মাল্টি-সেশন WhatsApp ডেমন ও অটোমেটেড বিলিং/OLT সিঙ্ক ব্যাকগ্রাউন্ড ওয়ার্কার।',
        },
      },
      {
        layer: 'Persistence & Edge',
        tech: 'MySQL / MariaDB InnoDB, Nginx, Supervisord, Coolify',
        detail: {
          en: 'Single-port Alpine container running Nginx reverse proxy, PHP-FPM, and Supervisor with zero CORS friction.',
          bn: 'Nginx প্রক্সি, PHP-FPM ও Supervisor সমৃদ্ধ সিঙ্গেল-কন্টেইনার Coolify ডিপ্লয়মেন্ট।',
        },
      },
    ],
  },
  {
    id: 'solar-erp',
    index: '02',
    name: 'Shamim Traders — Solar & Energy ERP',
    subtitle: {
      en: 'Public E-Commerce Storefront, Keyboard POS & Serialized Warranty ERP',
      bn: 'সোলার ই-কমার্স স্টোরফ্রন্ট, কিবোর্ড POS ও সিরিয়াল ওয়ারেন্টি ERP',
    },
    category: 'erp',
    categoryLabel: { en: 'E-Commerce & ERP', bn: 'ই-কমার্স ও ERP' },
    featured: true,
    status: { en: 'Live Production', bn: 'লাইভ প্রোডাকশন' },
    liveUrl: 'https://shamimtraders.net',
    repoType: { en: 'Private Enterprise Repo', bn: 'প্রাইভেট এন্টারপ্রাইজ রিপো' },
    problem: {
      en: 'Solar hardware retail involves high-value serialized inverters and LiFePO4 batteries alongside consumable cables, where stock mismatch, fake payment TrxIDs, and manual warranty tracking cause revenue loss.',
      bn: 'সোলার হার্ডওয়্যার ব্যবসায় হাই-ভ্যালু ইনভার্টার ও LiFePO4 ব্যাটারির সিরিয়াল ট্র্যাকিং, ওয়ারেন্টি ভেরিফিকেশন এবং POS ও অনলাইন স্টোরের স্টক সমন্বয় না থাকায় বড় ঝুঁকি তৈরি হয়।',
    },
    solution: {
      en: 'Built a unified Next.js 16 + PostgreSQL + Prisma platform combining a public storefront, customer warranty claim portal, F2/F4 keyboard-accelerated counter POS with 80mm thermal receipts, ACID serialized inventory, and a double-entry general ledger.',
      bn: 'Next.js 16, PostgreSQL এবং Prisma দিয়ে একটি সমন্বিত ই-কমার্স স্টোরফ্রন্ট, কাস্টমার ওয়ারেন্টি পোর্টাল, ৮০মিমি থার্মাল রিসিপ্টসহ দ্রুতগতির কাউন্টার POS এবং ডাবল-এন্ট্রি অ্যাকাউন্টিং লেজার তৈরি করা হয়েছে।',
    },
    highlights: {
      en: [
        'Dual-mode inventory tracking: unique IMEI/Serial units for inverters & batteries plus batch units for cables',
        'Counter POS with hardware shortcuts (F2 Search, F4 Checkout), till float reconciliation, and 80mm thermal print',
        'bKash/Nagad TrxID cross-order duplicate fraud prevention and automated SMS notifications',
        'General accounting ledger with Chart of Accounts, Accounts Payable, and daily P&L analytics',
      ],
      bn: [
        'ইনভার্টার/ব্যাটারির জন্য ইউনিক IMEI/সিরিয়াল এবং ক্যাবলের জন্য ব্যাচ ইনভেন্টরি ট্র্যাকিং',
        'F2/F4 কিবোর্ড শর্টকাট, ক্যাশ টিল অডিট এবং ৮০মিমি থার্মাল প্রিন্ট সাপোর্টসহ কাউন্টার POS',
        'bKash/Nagad TrxID ডুপ্লিকেট ফ্রড প্রতিরোধ ও অটোমেটেড SMS নোটিফিকেশন',
        'চার্ট অব অ্যাকাউন্টস, সাপ্লায়ার লেজার ও দৈনিক লাভ-ক্ষতি (P&L) বিশ্লেষণ',
      ],
    },
    metrics: [
      { label: { en: 'ACID Engine', bn: 'ACID ইঞ্জিন' }, value: 'Prisma + PG16' },
      { label: { en: 'Receipt Spec', bn: 'রিসিপ্ট ফরম্যাট' }, value: '80mm Thermal' },
      { label: { en: 'Accounting', bn: 'অ্যাকাউন্টিং' }, value: 'Double-Entry' },
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'PostgreSQL 16',
      'Prisma ORM',
      'Zustand',
      'TanStack Query',
      'Tailwind CSS',
      'Docker / Coolify',
    ],
    architecture: [
      {
        layer: 'Storefront & Customer Portal',
        tech: 'Next.js App Router, React 19 Server Actions, Zustand',
        detail: {
          en: 'Live stock badges, technical spec matrix (MPPT/Wattage), checkout, and digital warranty claim tokens.',
          bn: 'লাইভ স্টক স্ট্যাটাস, টেকনিক্যাল স্পেকস, এক্সপ্রেস চেকআউট ও ডিজিটাল ওয়ারেন্টি সার্টিফিকেট।',
        },
      },
      {
        layer: 'POS & Warehouse Operations',
        tech: 'Barcode/Serial Scanner UI, @media print 80mm CSS',
        detail: {
          en: 'Zero-latency counter billing terminal enforcing open cash register sessions and serial allocation.',
          bn: 'ক্যাশ রেজিস্টার ভেরিফিকেশন ও সিরিয়াল অ্যালোকেশনসহ দ্রুতগতির কাউন্টার POS টার্মিনাল।',
        },
      },
      {
        layer: 'Financial & Inventory Core',
        tech: 'PostgreSQL 16, Prisma Transactions, Decimal.js',
        detail: {
          en: 'Strict double-entry ledger, supplier payable tracking, and atomic stock movement logs.',
          bn: 'অ্যাটমিক স্টক ট্রানজ্যাকশন, ডাবল-এন্ট্রি জেনারেল লেজার ও নির্ভুল ডেসিমাল ক্যালকুলেশন।',
        },
      },
    ],
  },
  {
    id: 'dishbilling',
    index: '03',
    name: 'DishBilling — Cable TV SaaS',
    subtitle: {
      en: 'Multi-Operator Cable & Dish Network Billing Platform with Automated Crons',
      bn: 'মাল্টি-অপারেটর ক্যাবল টিভি ও ডিশ নেটওয়ার্ক বিলিং SaaS প্ল্যাটফর্ম',
    },
    category: 'saas',
    categoryLabel: { en: 'SaaS Platform', bn: 'SaaS প্ল্যাটফর্ম' },
    featured: true,
    status: { en: 'Live Production', bn: 'লাইভ প্রোডাকশন' },
    repoType: { en: 'Private Enterprise Repo', bn: 'প্রাইভেট এন্টারপ্রাইজ রিপো' },
    problem: {
      en: 'Cable TV operators needed an easy-to-deploy multi-tenant billing platform supporting automated monthly invoice generation, field collector accounting, and online bKash renewals without managing heavy VPS infrastructure.',
      bn: 'ক্যাবল টিভি অপারেটরদের জন্য স্বয়ংক্রিয় মাসিক বিলিং, ফিল্ড কালেক্টর হিসাব, SMS রিমাইন্ডার এবং bKash পেমেন্টসহ সার্ভারলেস-রেডি একটি পূর্ণাঙ্গ প্ল্যাটফর্ম প্রয়োজন ছিল।',
    },
    solution: {
      en: 'Engineered a full-stack Next.js + Express + MongoDB platform tailored for Vercel serverless deployment, complete with scheduled cron routes, operator SaaS plans, bKash PGW callbacks, and PDF/XLSX export tooling.',
      bn: 'Next.js, Express এবং MongoDB দিয়ে Vercel-রেডি ফুল-স্ট্যাক বিলিং SaaS তৈরি করা হয়েছে, যেখানে ক্রন জব, অপারেটর সাবস্ক্রিপশন, bKash PGW কলব্যাক ও PDF/Excel রিপোর্টিং রয়েছে।',
    },
    highlights: {
      en: [
        'Automated Vercel Cron jobs for monthly billing, daily reports, payment expiry, and SMS quota resets',
        'Dual Admin & Operator portals with subscription plan upgrades, branding controls, and technician CRM',
        'Integrated bKash Payment Gateway with dynamic callback verification and refund workflows',
        'One-click export to Excel (.xlsx) and print-ready PDF financial statements',
      ],
      bn: [
        'মাসিক বিল, ডেইলি রিপোর্ট ও মেয়াদোত্তীর্ণ অ্যালার্টের জন্য অটোমেটেড Vercel ক্রন জব',
        'সুপার অ্যাডমিন ও অপারেটর প্যানেল, সাবস্ক্রিপশন ম্যানেজমেন্ট ও টেকনিশিয়ান ট্র্যাকিং',
        'bKash পেমেন্ট গেটওয়ে কলব্যাক ভেরিফিকেশন ও রিফান্ড ম্যানেজমেন্ট',
        'এক ক্লিকেই Excel (.xlsx) ও প্রিন্ট-রেডি PDF রিপোর্ট এক্সপোর্ট',
      ],
    },
    metrics: [
      { label: { en: 'Deployment', bn: 'ডিপ্লয়মেন্ট' }, value: 'Vercel + Mongo' },
      { label: { en: 'Cron Jobs', bn: 'ক্রন অটোমেশন' }, value: '4 Schedules' },
      { label: { en: 'Payments', bn: 'পেমেন্ট গেটওয়ে' }, value: 'bKash PGW' },
    ],
    techStack: [
      'Next.js 16',
      'React 18',
      'TypeScript',
      'Express.js',
      'MongoDB',
      'Radix UI',
      'Tremor / Recharts',
      'Framer Motion',
      'Vercel Cron',
    ],
    architecture: [
      {
        layer: 'Operator & Admin UI',
        tech: 'Next.js, Radix UI, Tremor Charts, Tailwind CSS',
        detail: {
          en: 'Multi-role dashboards for subscriber billing, SMS automation templates, and annual revenue analytics.',
          bn: 'অপারেটর ও অ্যাডমিন ড্যাশবোর্ড, SMS টেমপ্লেট অটোমেশন ও বাৎসরিক রেভিনিউ চার্ট।',
        },
      },
      {
        layer: 'API & Cron Engine',
        tech: 'Express mounted in Next API, JWT, Vercel Cron',
        detail: {
          en: 'Unified Express API adapter with protected cron endpoints for scheduled Bangladesh-time billing tasks.',
          bn: 'Express API ও সুরক্ষিত Vercel ক্রন রাউটের মাধ্যমে নির্ধারিত সময়ে অটোমেটেড বিলিং।',
        },
      },
      {
        layer: 'Database & Payments',
        tech: 'MongoDB Atlas (Mongoose), bKash PGW, SheetJS / html2pdf',
        detail: {
          en: 'High-availability document storage with payment reconciliation and client-side PDF/Excel generation.',
          bn: 'MongoDB ডেটাবেজ, bKash লেনদেন রিকনসিলিয়েশন ও PDF/Excel এক্সপোর্ট।',
        },
      },
    ],
  },
  {
    id: 'startv',
    index: '04',
    name: 'Star TV — IPTV & Android TV Suite',
    subtitle: {
      en: 'IPTV Management Backend, Xtream Codes API, Web TV & Native Kotlin App',
      bn: 'IPTV ম্যানেজমেন্ট ব্যাকএন্ড, Xtream API, ওয়েব টিভি ও নেটিভ Kotlin অ্যাপ',
    },
    category: 'networking',
    categoryLabel: { en: 'Networking & Streaming', bn: 'নেটওয়ার্কিং ও স্ট্রিমিং' },
    featured: true,
    status: { en: 'Live Production', bn: 'লাইভ প্রোডাকশন' },
    repoType: { en: 'Private Enterprise Repo', bn: 'প্রাইভেট এন্টারপ্রাইজ রিপো' },
    problem: {
      en: 'Local ISPs needed a zero-bloat IPTV system that works across Android TV boxes, phones, Smart TV browsers, and third-party players like TiviMate without expensive commercial licensing.',
      bn: 'লোকাল ISP গ্রাহকদের Android TV বক্স, স্মার্ট টিভি ও মোবাইলে কম ল্যাটেন্সিতে লাইভ টিভি চালানোর জন্য নিজস্ব হালকা IPTV সিস্টেম প্রয়োজন ছিল।',
    },
    solution: {
      en: 'Built a zero-dependency PHP 8 + SQLite 3 IPTV core exposing M3U playlists and Xtream Codes API (`/player_api.php`), paired with a 10-foot HLS.js TV web interface and a native Kotlin Android TV/Mobile app powered by Media3/ExoPlayer.',
      bn: 'PHP 8 ও SQLite 3 দিয়ে Xtream Codes ও M3U API সমৃদ্ধ ব্যাকএন্ড, স্মার্ট টিভির জন্য HLS.js ওয়েব ক্লায়েন্ট এবং Media3/ExoPlayer যুক্ত নেটিভ Kotlin Android TV ও মোবাইল অ্যাপ তৈরি করা হয়েছে।',
    },
    highlights: {
      en: [
        'Dual-mode Native Android App (Kotlin): Leanback D-Pad remote TV UI + touch phone UI',
        'Hardware-accelerated Media3 / ExoPlayer HLS live playback tuned for BDIX / LAN networks',
        'Universal 10-foot Web TV client supporting 0-9 numeric channel zapping on Smart TV browsers',
        'Full Xtream Codes compatibility (/player_api.php) for TiviMate, OTT Navigator, and XCIPTV',
      ],
      bn: [
        'অ্যান্ড্রয়েড টিভি (D-Pad রিমোট) ও ফোনের (টাচ UI) জন্য ডুয়াল-মোড নেটিভ Kotlin অ্যাপ',
        'BDIX/LAN নেটওয়ার্কের জন্য Media3/ExoPlayer ভিত্তিক লো-ল্যাটেন্সি HLS স্ট্রিমিং',
        'স্মার্ট টিভি ব্রাউজারের জন্য ০-৯ ডিজিট চ্যানেল জ্যাপিংসহ ওয়েব টিভি ক্লায়েন্ট',
        'TiviMate ও XCIPTV-এর জন্য সম্পূর্ণ Xtream Codes (/player_api.php) এবং M3U সাপোর্ট',
      ],
    },
    metrics: [
      { label: { en: 'Android Build', bn: 'অ্যান্ড্রয়েড ভার্সন' }, value: 'v1.4.1 APK' },
      { label: { en: 'Player Engine', bn: 'প্লেয়ার ইঞ্জিন' }, value: 'Media3 HLS' },
      { label: { en: 'API Spec', bn: 'API স্ট্যান্ডার্ড' }, value: 'Xtream + M3U' },
    ],
    techStack: [
      'PHP 8.x',
      'SQLite 3',
      'Kotlin',
      'Android Leanback',
      'Media3 / ExoPlayer',
      'HLS.js',
      'Retrofit 2',
      'Tailwind CSS',
      'Docker / Coolify',
    ],
    architecture: [
      {
        layer: 'Native Android TV & Phone',
        tech: 'Kotlin, Media3/ExoPlayer, Leanback, Retrofit, Glide',
        detail: {
          en: 'Auto-detects TV Box vs Phone layout, supports D-Pad remote keys, and allows LAN cleartext HLS.',
          bn: 'TV বক্স ও ফোন অটো-ডিটেক্ট করে D-Pad রিমোট এবং লো-ল্যাটেন্সি HLS প্লেব্যাক দেয়।',
        },
      },
      {
        layer: 'Universal Web TV Client',
        tech: 'HTML5, HLS.js, Remote Keyboard Navigation',
        detail: {
          en: 'Zero-install browser client tailored for Samsung Tizen, LG WebOS, FireTV, and desktop browsers.',
          bn: 'Tizen, WebOS ও ডেস্কটপ ব্রাউজারের জন্য জিরো-ইনস্টল ১০-ফুট টিভি ইন্টারফেস।',
        },
      },
      {
        layer: 'IPTV Core & Restream Backend',
        tech: 'Vanilla PHP 8.x, SQLite 3 PDO, Channel Health Checker',
        detail: {
          en: 'Manages channels, M3U imports, live stream status probes, and Xtream Codes API endpoints.',
          bn: 'চ্যানেল ম্যানেজমেন্ট, M3U ইম্পোর্ট, হেলথ মনিটর ও Xtream API পরিবেশন করে।',
        },
      },
    ],
  },
  {
    id: 'star-network',
    index: '05',
    name: 'STAR Network — Official ISP Portal',
    subtitle: {
      en: 'Full-Stack Broadband Brand Portal, Interactive Speed Test & Admin CMS',
      bn: 'পূর্ণাঙ্গ ব্রডব্যান্ড ব্র্যান্ড পোর্টাল, স্পিড টেস্ট ও অ্যাডমিন CMS',
    },
    category: 'networking',
    categoryLabel: { en: 'Networking & Streaming', bn: 'নেটওয়ার্কিং ও স্ট্রিমিং' },
    featured: false,
    status: { en: 'Live Production', bn: 'লাইভ প্রোডাকশন' },
    liveUrl: 'https://starnetwork.xyz',
    repoType: { en: 'Private Enterprise Repo', bn: 'প্রাইভেট এন্টারপ্রাইজ রিপো' },
    problem: {
      en: 'STAR Network needed a fast, SEO-rich public web presence where prospects can verify coverage, test connection speed, browse BDIX/TV packages, and customers can manage billing and tickets.',
      bn: 'STAR Network-এর গ্রাহক ও নতুন ব্যবহারকারীদের জন্য প্যাকেজ যাচাই, কভারেজ চেক, স্পিড টেস্ট এবং সেলফ-কেয়ার টিকেট সুবিধাসহ একটি আধুনিক ওয়েব পোর্টাল প্রয়োজন ছিল।',
    },
    solution: {
      en: 'Developed a 15+ page React 19 + Vite frontend backed by an Express 5 + better-sqlite3 API featuring interactive speed testing, live server status indicators, customer dashboard, and full JWT CRUD CMS.',
      bn: 'React 19, Vite এবং Express 5 + SQLite দিয়ে ১৫+ পেজের দ্রুতগতির পোর্টাল, স্পিড টেস্ট উইজেট, লাইভ সার্ভার স্ট্যাটাস ও সম্পূর্ণ JWT অ্যাডমিন CMS তৈরি করা হয়েছে।',
    },
    highlights: {
      en: [
        '15+ public & customer routes including Packages, Coverage Checker, FTP/Streaming, and Speed Test',
        'Customer self-care portal for viewing billing history, profile details, and support tickets',
        'Full Admin CMS managing packages, pinned notices, FAQs, gallery, blog posts, and contact leads',
        'Schema.org, OpenGraph, and sitemap SEO optimization with Dark/Light theme support',
      ],
      bn: [
        'প্যাকেজ, কভারেজ এরিয়া, FTP/স্ট্রিমিং ও স্পিড টেস্টসহ ১৫+ রেসপন্সিভ পেজ',
        'বিলিং হিস্ট্রি ও সাপোর্ট টিকেটের জন্য কাস্টমার সেলফ-কেয়ার ড্যাশবোর্ড',
        'প্যাকেজ, নোটিশ, FAQ, ব্লগ ও কন্টাক্ট লিড ম্যানেজ করার সম্পূর্ণ JWT অ্যাডমিন প্যানেল',
        'SEO মেটা, OpenGraph ও Dark/Light থিম সাপোর্ট',
      ],
    },
    metrics: [
      { label: { en: 'Page Routes', bn: 'পেজ রাউট' }, value: '15+ Pages' },
      { label: { en: 'Frontend', bn: 'ফ্রন্টএন্ড' }, value: 'React 19' },
      { label: { en: 'Backend', bn: 'ব্যাকএন্ড' }, value: 'Express 5' },
    ],
    techStack: [
      'React 19',
      'Vite',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Express 5',
      'better-sqlite3',
      'React Query',
    ],
    architecture: [
      {
        layer: 'Client SPA',
        tech: 'React 19, React Router 7, TanStack Query, Framer Motion',
        detail: {
          en: 'Lazy-loaded route chunks for public storefront, speed test widget, and customer portal.',
          bn: 'পাবলিক সাইট, স্পিড টেস্ট ও কাস্টমার পোর্টালের জন্য অপটিমাইজড কোড-স্প্লিট SPA।',
        },
      },
      {
        layer: 'API & Data Store',
        tech: 'Node.js, Express 5, Zod, better-sqlite3, Helmet',
        detail: {
          en: 'Rate-limited REST endpoints with JWT authentication and high-speed embedded SQLite persistence.',
          bn: 'রেট-লিমিটেড REST API, JWT অথেনটিকেশন ও SQLite ডেটাবেজ।',
        },
      },
    ],
  },
  {
    id: 'starflix',
    index: '06',
    name: 'STARFL!X — Local Network OTT Portal',
    subtitle: {
      en: 'High-Speed BDIX Media Crawler, Byte-Range Proxy & HTML5 Player',
      bn: 'হাই-স্পিড BDIX মিডিয়া ক্রলার, বাইট-রেঞ্জ প্রক্সি ও HTML5 প্লেয়ার',
    },
    category: 'networking',
    categoryLabel: { en: 'Networking & Streaming', bn: 'নেটওয়ার্কিং ও স্ট্রিমিং' },
    featured: false,
    status: { en: 'Live Production', bn: 'লাইভ প্রোডাকশন' },
    repoType: { en: 'Private Enterprise Repo', bn: 'প্রাইভেট এন্টারপ্রাইজ রিপো' },
    problem: {
      en: 'ISP FTP/HTTP movie directories are raw folder listings with poor mobile UX, no unified search across multiple servers, and slow browser seeking.',
      bn: 'ISP-এর HTTP/FTP মিডিয়া সার্ভারগুলোর সাধারণ ডিরেক্টরি লিস্টিং থেকে মোবাইল/ব্রাউজারে মুভি খোঁজা ও দ্রুত স্ট্রিম করা কঠিন ছিল।',
    },
    solution: {
      en: 'Converted into a standalone PHP 8.1+ OTT portal with an asynchronous CLI background crawler indexing multiple media servers, instant search, and a native HTTP 206 Byte-Range streaming proxy.',
      bn: 'PHP 8.1+ দিয়ে মাল্টি-সার্ভার অ্যাসিঙ্ক CLI ক্রলার, ইনস্ট্যান্ট সার্চ, থিয়েটার/VLC ফলব্যাকসহ কাস্টম HTML5 প্লেয়ার এবং HTTP 206 বাইট-রেঞ্জ প্রক্সি তৈরি করা হয়েছে।',
    },
    highlights: {
      en: [
        'Asynchronous background CLI crawler (`SyncWorker.php`) with real-time crawl speedometer & console',
        'Multi-server HTTP/FTP media server aggregation with live latency ping checks',
        'Native PHP HTTP Byte-Range (`206 Partial Content`) proxy for instant timeline scrubbing',
        'Custom HTML5 player with keyboard shortcuts, Theater mode, and one-click VLC handoff',
      ],
      bn: [
        'রিয়েল-টাইম স্পিডোমিটার ও কনসোল লগসহ ব্যাকগ্রাউন্ড CLI ক্রলার (`SyncWorker.php`)',
        'লাইভ লেটেন্সি পিং চেকসহ একাধিক HTTP/FTP মিডিয়া সার্ভার একত্রীকরণ',
        'মসৃণ ভিডিও টেনে দেখার (Seeking) জন্য নেটিভ PHP HTTP 206 বাইট-রেঞ্জ প্রক্সি',
        'থিয়েটার মোড, কিবোর্ড শর্টকাট ও VLC হ্যান্ডঅফসহ কাস্টম HTML5 প্লেয়ার',
      ],
    },
    metrics: [
      { label: { en: 'Streaming', bn: 'স্ট্রিমিং প্রক্সি' }, value: 'HTTP 206' },
      { label: { en: 'Database', bn: 'ডেটাবেজ' }, value: 'SQLite / MySQL' },
      { label: { en: 'Crawler', bn: 'ক্রলার ইঞ্জিন' }, value: 'Async CLI' },
    ],
    techStack: [
      'PHP 8.1+',
      'SQLite PDO',
      'MySQL',
      'cURL',
      'Vanilla JS',
      'HTML5 Video',
      'Docker / Coolify',
    ],
    architecture: [
      {
        layer: 'Crawler & Indexing Worker',
        tech: 'PHP CLI SyncWorker, MovieUtils Parser',
        detail: {
          en: 'Non-blocking background worker parsing release years, quality tags, and directory timestamps.',
          bn: 'রিয়েল-টাইম প্রগ্রেস ট্র্যাকিংসহ ব্যাকগ্রাউন্ড ডিরেক্টরি ক্রলার ও মেটাডেটা পার্সার।',
        },
      },
      {
        layer: 'Streaming Proxy & Portal',
        tech: 'PHP Range Proxy, Custom Player JS',
        detail: {
          en: 'Whitelisted multi-host Byte-Range streaming proxy serving responsive OTT grids.',
          bn: 'হোয়াইটলিস্টেড মাল্টি-সার্ভার বাইট-রেঞ্জ প্রক্সি ও OTT ব্রাউজ ইন্টারফেস।',
        },
      },
    ],
  },
  {
    id: 'cloud-vault',
    index: '07',
    name: 'CloudVault — Multi-Cloud Aggregator',
    subtitle: {
      en: 'Unified Virtual Drive Pooling Telegram Unlimited & Google Drive Storage',
      bn: 'Telegram আনলিমিটেড ও Google Drive স্টোরেজ সমন্বিত ভার্চুয়াল ক্লাউড ড্রাইভ',
    },
    category: 'saas',
    categoryLabel: { en: 'SaaS Platform', bn: 'SaaS প্ল্যাটফর্ম' },
    featured: false,
    status: { en: 'Live Production', bn: 'লাইভ প্রোডাকশন' },
    repoType: { en: 'Private Enterprise Repo', bn: 'প্রাইভেট এন্টারপ্রাইজ রিপো' },
    problem: {
      en: 'Managing files across fragmented free cloud accounts and Telegram channels lacks unified indexing, quota balancing, and privacy encryption.',
      bn: 'একাধিক ফ্রি ক্লাউড অ্যাকাউন্ট ও টেলিগ্রাম চ্যানেলে ফাইল সংরক্ষণ করলে সেগুলোর ইনডেক্সিং, স্মার্ট রাউটিং ও প্রাইভেসি রক্ষা করা কঠিন হয়ে পড়ে।',
    },
    solution: {
      en: 'Created a Next.js 16 full-stack aggregator with a smart storage balancer that routes large media to Telegram Bot API and documents to pooled Google Drive accounts, with an optional AES-256 encryption layer.',
      bn: 'Next.js 16 দিয়ে স্মার্ট স্টোরেজ ব্যালেন্সার তৈরি করা হয়েছে, যা বড় মিডিয়া ফাইল Telegram-এ এবং ডকুমেন্ট Google Drive-এ রাউট করে—সাথে ঐচ্ছিক AES-256 এনক্রিপশন রয়েছে।',
    },
    highlights: {
      en: [
        'Smart auto-routing engine splitting media/videos to Telegram and PDFs/docs to Google Drive',
        'Multi-account Google Drive quota pooling combined with live Telegram Bot connectivity diagnostics',
        'Optional AES-256 encryption shield prior to third-party cloud upload',
        'Coolify-ready standalone Docker container with persistent `/app/data` storage volume',
      ],
      bn: [
        'বড় মিডিয়া Telegram-এ ও ডকুমেন্ট Google Drive-এ পাঠানোর স্মার্ট অটো-রাউটিং ইঞ্জিন',
        'একাধিক Google Drive কোটা পুলিং ও লাইভ Telegram বট কানেক্টিভিটি টেস্টার',
        'থার্ড-পার্টি ক্লাউডে আপলোডের আগে ঐচ্ছিক AES-256 এনক্রিপশন শিল্ড',
        'পারসিস্টেন্ট ভলিউমসহ Coolify-রেডি স্ট্যান্ডঅ্যালোন Docker ডিপ্লয়মেন্ট',
      ],
    },
    metrics: [
      { label: { en: 'Encryption', bn: 'এনক্রিপশন' }, value: 'AES-256' },
      { label: { en: 'Providers', bn: 'প্রোভাইডার' }, value: 'TG + GDrive' },
      { label: { en: 'Runtime', bn: 'রানটাইম' }, value: 'Next.js 16' },
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Telegram Bot API',
      'Google Drive API',
      'AES-256 Crypto',
      'Docker / Coolify',
    ],
    architecture: [
      {
        layer: 'Storage Balancer',
        tech: 'Next.js API Routes, Provider Manager',
        detail: {
          en: 'Inspects file MIME type and available quota to dispatch multipart uploads to the optimal provider.',
          bn: 'ফাইলের ধরন ও খালি স্পেস বিশ্লেষণ করে স্বয়ংক্রিয়ভাবে সঠিক ক্লাউড প্রোভাইডার নির্বাচন করে।',
        },
      },
      {
        layer: 'Crypto & Metadata Store',
        tech: 'AES-256 Shield, Persistent Volume (/app/data)',
        detail: {
          en: 'Maintains file index, linked provider tokens, and aggregated storage telemetry across redeploys.',
          bn: 'রি-ডিপ্লয়ের পরেও অক্ষত থাকা পারসিস্টেন্ট ফাইল ইনডেক্স ও এনক্রিপশন লেয়ার।',
        },
      },
    ],
  },
  {
    id: 'm170g',
    index: '08',
    name: 'M170G Router Manager',
    subtitle: {
      en: 'Flutter Mobile Provisioning App for ZN-M170G GPON/XPON Fiber Routers',
      bn: 'ZN-M170G GPON/XPON ফাইবার রাউটারের জন্য Flutter মোবাইল অ্যাপ',
    },
    category: 'mobile',
    categoryLabel: { en: 'Mobile & Hardware', bn: 'মোবাইল ও হার্ডওয়্যার' },
    featured: false,
    status: { en: 'Live Production', bn: 'লাইভ প্রোডাকশন' },
    repoType: { en: 'Private Enterprise Repo', bn: 'প্রাইভেট এন্টারপ্রাইজ রিপো' },
    problem: {
      en: 'ISP customers and field linemen struggled with complex desktop-only GPON router admin pages when configuring PPPoE VLANs, dual-band Wi-Fi passwords, or blocking unauthorized devices.',
      bn: 'ফিল্ড টেকনিশিয়ান ও গ্রাহকদের জন্য GPON রাউটারের জটিল ওয়েব প্যানেল থেকে PPPoE, VLAN এবং 2.4G/5G Wi-Fi সেটআপ করা সময়সাপেক্ষ ছিল।',
    },
    solution: {
      en: 'Reverse-engineered the ZN-M170G router CGI endpoints and built a Flutter mobile app with session-cookie auth, 1-click PPPoE + VLAN (`TAG`/`UNTAG`) presets, 2.4G/5G password sync, and MAC filtering.',
      bn: 'ZN-M170G রাউটারের CGI এন্ডপয়েন্ট বিশ্লেষণ করে সেশন-কুকি অথেনটিকেশন, এক-ক্লিক PPPoE + VLAN সেটআপ, 2.4G/5G পাসওয়ার্ড সিঙ্ক ও MAC ব্লকিংসহ Flutter অ্যাপ তৈরি করা হয়েছে।',
    },
    highlights: {
      en: [
        'Session cookie (`boasid`) authentication over local LAN HTTP with lockout detection',
        'Quick PPPoE setup auto-binding LAN1-4, SSID1-8, NAT, MTU 1492, and TAG/UNTAG VLANs',
        'Unified 2.4GHz and 5GHz Wi-Fi SSID/passphrase management with optional password sync',
        'Live fiber (PON) status monitoring, connected client list, MAC filter blocking, and 1-click reboot',
      ],
      bn: [
        'লোকাল LAN-এ সেশন-কুকি (`boasid`) অথেনটিকেশন ও লকআউট ডিটেকশন',
        'LAN1-4, SSID1-8 বাইন্ডিং ও TAG/UNTAG VLAN-সহ কুইক PPPoE প্রোভিশনিং',
        '2.4GHz ও 5GHz Wi-Fi নাম ও পাসওয়ার্ড একসাথে পরিবর্তন ও SSID হাইড সুবিধা',
        'লাইভ ফাইবার (PON) স্ট্যাটাস, কানেক্টেড ডিভাইস তালিকা, MAC ব্লক ও রিবুট কন্ট্রোল',
      ],
    },
    metrics: [
      { label: { en: 'Framework', bn: 'ফ্রেমওয়ার্ক' }, value: 'Flutter / Dart' },
      { label: { en: 'Hardware', bn: 'হার্ডওয়্যার' }, value: 'ZN-M170G' },
      { label: { en: 'Protocol', bn: 'প্রোটোকল' }, value: 'CGI + Cookie' },
    ],
    techStack: [
      'Flutter',
      'Dart 3',
      'Material Design',
      'HTTP Session Client',
      'PPPoE / VLAN',
      'Android APK',
    ],
    architecture: [
      {
        layer: 'Mobile Client',
        tech: 'Flutter, SharedPreferences, Dart HttpClient',
        detail: {
          en: 'Manages cleartext LAN requests with persistent session cookies bypassing browser CORS limits.',
          bn: 'কুকি-পারসিস্ট্যান্ট নেটিভ HTTP ক্লায়েন্টের মাধ্যমে সরাসরি রাউটারের সাথে যোগাযোগ।',
        },
      },
      {
        layer: 'Router CGI Interface',
        tech: 'ZN-M170G ASP Endpoints (/cgi-bin/)',
        detail: {
          en: 'Automates multi-field WAN, 2.4G/5G WLAN, and MAC filter payloads matching firmware specs.',
          bn: 'ফার্মওয়্যার অনুযায়ী WAN, WLAN ও MAC ফিল্টার পে-লোড স্বয়ংক্রিয়ভাবে সাবমিট করে।',
        },
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'web',
    index: '01',
    title: { en: 'Full-Stack Web Engineering', bn: 'ফুল-স্ট্যাক ওয়েব ইঞ্জিনিয়ারিং' },
    description: {
      en: 'Type-safe, responsive interfaces and SSR/SPA architectures built for high-density operational tools.',
      bn: 'অপারেশনাল ড্যাশবোর্ড ও ই-কমার্সের জন্য টাইপ-সেফ, দ্রুতগতির এবং রেসপন্সিভ ওয়েব আর্কিটেকচার।',
    },
    items: [
      'React 19',
      'Next.js 16 (App Router)',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Framer Motion',
      'Zustand',
      'TanStack Query',
      'Radix UI',
      'Recharts / Tremor',
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: { en: 'Backend, Databases & DevOps', bn: 'ব্যাকএন্ড, ডেটাবেজ ও ডেভঅপস' },
    description: {
      en: 'Low-overhead REST APIs, transactional relational schemas, and containerized Coolify/Docker deployments.',
      bn: 'হালকা REST API, ACID রিলেশনাল ডেটাবেজ ও কন্টেইনারাইজড প্রোডাকশন ডিপ্লয়মেন্ট।',
    },
    items: [
      'Core PHP 8.x (OOP/PDO)',
      'Node.js & Express 5',
      'PostgreSQL 16',
      'Prisma ORM',
      'MySQL / InnoDB',
      'MongoDB (Mongoose)',
      'SQLite',
      'Docker & Compose',
      'Nginx & Supervisor',
      'Coolify / Vercel',
    ],
  },
  {
    id: 'networking',
    index: '03',
    title: { en: 'Networking & Telecom Automation', bn: 'নেটওয়ার্কিং ও টেলিকম অটোমেশন' },
    description: {
      en: 'Direct router socket integration, optical network modeling, payment webhooks, and streaming proxies.',
      bn: 'রাউটার সকেট ইন্টিগ্রেশন, অপটিক্যাল নেটওয়ার্ক মডেলিং, পেমেন্ট ওয়েব-হুক ও স্ট্রিমিং প্রক্সি।',
    },
    items: [
      'MikroTik RouterOS API (v6/v7)',
      'PPPoE & Hotspot Provisioning',
      'OLT / PON / FTTH Mapping',
      'bKash & Nagad Webhooks',
      'HLS.js & Xtream Codes',
      'HTTP 206 Byte-Range Proxy',
      'WhatsApp Baileys WS',
      'Telegram & Drive APIs',
    ],
  },
  {
    id: 'mobile',
    index: '04',
    title: { en: 'Mobile Apps & Hardware Tooling', bn: 'মোবাইল অ্যাপ ও হার্ডওয়্যার টুলিং' },
    description: {
      en: 'Native Android, Android TV, and cross-platform Flutter apps paired with POS and router hardware.',
      bn: 'অ্যান্ড্রয়েড টিভি, মোবাইল অ্যাপ এবং POS ও রাউটার হার্ডওয়্যার ইন্টিগ্রেশন।',
    },
    items: [
      'Kotlin',
      'Jetpack Compose',
      'Android TV Leanback',
      'Media3 / ExoPlayer',
      'Flutter & Dart',
      'GPON / XPON Provisioning',
      '80mm Thermal POS Printing',
      'Barcode / Serial Workflows',
    ],
  },
];

export const VENTURES: VentureItem[] = [
  {
    id: 'star-network-venture',
    organization: 'Star Network (ISP & Media Infrastructure)',
    role: {
      en: 'Founder & Lead Systems Architect',
      bn: 'প্রতিষ্ঠাতা ও প্রধান সিস্টেম আর্কিটেক্ট',
    },
    period: { en: 'Ongoing Venture', bn: 'চলমান উদ্যোগ' },
    location: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    url: 'https://starnetwork.xyz',
    summary: {
      en: 'Built and operate the end-to-end software stack powering broadband ISP operations, customer self-care, IPTV streaming, and automated billing.',
      bn: 'ব্রডব্যান্ড ISP অপারেশন, কাস্টমার সেলফ-কেয়ার, IPTV স্ট্রিমিং ও অটোমেটেড বিলিং পরিচালনার সম্পূর্ণ সফটওয়্যার স্ট্যাক তৈরি ও পরিচালনা।',
    },
    deliverables: {
      en: [
        'Architected APEX·PULSE NOC, Star TV (PHP + Android TV), and STARFL!X OTT streaming',
        'Automated MikroTik PPPoE lifecycle, optical TJ-box mapping, and bKash instant reconnect',
      ],
      bn: [
        'APEX·PULSE NOC, Star TV (PHP + Android TV) এবং STARFL!X OTT সিস্টেম আর্কিটেকচার',
        'MikroTik PPPoE অটোমেশন, FTTH বক্স ম্যাপিং ও bKash ইনস্ট্যান্ট রিকানেক্ট বাস্তবায়ন',
      ],
    },
  },
  {
    id: 'shamim-traders-venture',
    organization: 'Shamim Traders (Solar & Green Energy)',
    role: {
      en: 'Founder & Technical Director',
      bn: 'প্রতিষ্ঠাতা ও টেকনিক্যাল ডিরেক্টর',
    },
    period: { en: 'Ongoing Venture', bn: 'চলমান উদ্যোগ' },
    location: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    url: 'https://shamimtraders.net',
    summary: {
      en: 'Designed the proprietary e-commerce storefront, serialized warranty registry, counter POS, and double-entry accounting ERP running live operations.',
      bn: 'ব্যবসার লাইভ অপারেশনের জন্য নিজস্ব ই-কমার্স স্টোরফ্রন্ট, সিরিয়াল ওয়ারেন্টি রেজিস্ট্রি, কাউন্টার POS এবং ডাবল-এন্ট্রি ERP তৈরি ও পরিচালনা।',
    },
    deliverables: {
      en: [
        'Eliminated stock mismatches via PostgreSQL/Prisma serialized IMEI & batch tracking',
        'Unified online store orders, 80mm thermal counter receipts, and supplier ledgers',
      ],
      bn: [
        'PostgreSQL/Prisma সিরিয়াল ও ব্যাচ ট্র্যাকিংয়ের মাধ্যমে স্টক অমিল শূন্যে নামিয়ে আনা',
        'অনলাইন অর্ডার, ৮০মিমি থার্মাল POS রিসিপ্ট ও সাপ্লায়ার লেজার একত্রীকরণ',
      ],
    },
  },
  {
    id: 'aimturn-venture',
    organization: 'AimTurn',
    role: {
      en: 'Owner & Principal Full-Stack Engineer',
      bn: 'স্বত্বাধিকারী ও প্রিন্সিপাল ফুল-স্ট্যাক ইঞ্জিনিয়ার',
    },
    period: { en: 'Dec 2020 – Present', bn: 'ডিসেম্বর ২০২০ – বর্তমান' },
    location: { en: 'Dhaka, Bangladesh', bn: 'ঢাকা, বাংলাদেশ' },
    summary: {
      en: 'Independent product engineering practice delivering custom SaaS platforms, billing portals, cloud utilities, and native Android/Flutter applications.',
      bn: 'কাস্টম SaaS প্ল্যাটফর্ম, বিলিং পোর্টাল, ক্লাউড ইউটিলিটি এবং নেটিভ অ্যান্ড্রয়েড/Flutter অ্যাপ্লিকেশন নির্মাণের স্বাধীন টেক উদ্যোগ।',
    },
    deliverables: {
      en: [
        'Delivered DishBilling SaaS, CloudVault multi-cloud engine, and ZN-M170G Router Manager',
        'Consulted on containerized Coolify/Docker deployments and payment gateway security',
      ],
      bn: [
        'DishBilling SaaS, CloudVault ক্লাউড অ্যাগ্রিগেটর ও M170G রাউটার অ্যাপ ডেলিভারি',
        'Coolify/Docker ডিপ্লয়মেন্ট ও পেমেন্ট গেটওয়ে সিকিউরিটি কনসাল্টিং',
      ],
    },
  },
  {
    id: 'netbula-venture',
    organization: 'Netbula',
    role: {
      en: 'Chief Instructor — Web Design & Development',
      bn: 'চিফ ইনস্ট্রাক্টর — ওয়েব ডিজাইন ও ডেভেলপমেন্ট',
    },
    period: { en: 'Jan 2015 – Dec 2018', bn: 'জানুয়ারি ২০১৫ – ডিসেম্বর ২০১৮' },
    location: { en: 'Bogra, Bangladesh', bn: 'বগুড়া, বাংলাদেশ' },
    summary: {
      en: 'Led technical curriculum design and hands-on training in web design, frontend development, and practical software engineering.',
      bn: 'ওয়েব ডিজাইন, ফ্রন্টএন্ড ডেভেলপমেন্ট ও প্র্যাকটিক্যাল সফটওয়্যার ইঞ্জিনিয়ারিং বিষয়ে কারিকুলাম প্রণয়ন ও হাতে-কলমে প্রশিক্ষণ পরিচালনা।',
    },
    deliverables: {
      en: [
        'Mentored cohorts of aspiring developers on responsive UI, PHP/MySQL, and deployment fundamentals',
      ],
      bn: [
        'রেসপন্সিভ UI, PHP/MySQL এবং প্রোডাকশন ডিপ্লয়মেন্ট বিষয়ে শিক্ষার্থীদের মেন্টরিং',
      ],
    },
  },
];
