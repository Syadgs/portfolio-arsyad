export type Lang = "id" | "en";

export interface Bilingual {
  id: string;
  en: string;
}

export interface Screenshot {
  src: string;
  tab: Bilingual;
  title: Bilingual;
  fit?: "cover" | "contain";
}

export interface ProjectItem {
  slug: string;
  index: string;
  featured: boolean;
  category: "web" | "data";
  badges: Bilingual[];
  title: Bilingual;
  sub: Bilingual;
  summary: Bilingual;
  contextLabel: Bilingual;
  contextDesc: Bilingual;
  secondLabel: Bilingual;
  secondDesc: Bilingual;
  features: Bilingual[];
  stack: string[];
  screenshots: Screenshot[];
  externalLink?: {
    href: string;
    label: Bilingual;
  };
}

export interface PublicationItem {
  id: string;
  year: string;
  badges: Bilingual[];
  title: Bilingual;
  eventSub: Bilingual;
  desc: Bilingual;
  roleLabel: Bilingual;
  roleVal: Bilingual;
  metaLabel: Bilingual;
  metaVal: Bilingual;
  linkHref: string;
  linkLabel: Bilingual;
}

export interface ExperiencePhoto {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface ExperienceItem {
  id: string;
  date: Bilingual;
  location: Bilingual;
  role: Bilingual;
  org: Bilingual;
  type: Bilingual;
  points: { id: string[]; en: string[] };
  chips: string[];
  photos: ExperiencePhoto[];
  gridLayout: "quad" | "trio";
}

export interface CertItem {
  id: string;
  category: "data" | "web";
  title: Bilingual;
  detail?: Bilingual;
  issuer: string;
  year: string;
  scanSrc?: string;
  scanTitle?: string;
}

export interface MethodStep {
  num: string;
  title: Bilingual;
  desc: Bilingual;
  tag: Bilingual;
  href: string;
}

export const PROFILE = {
  name: "Arsyad Grant Saputro",
  shortName: "Arsyad Grant",
  initials: "AG",
  email: "arsyadgrants@gmail.com",
  phone: "+62 851-5832-1197",
  phoneHref: "https://wa.me/6285158321197",
  location: "Semarang, Jawa Tengah",
  linkedin: "https://linkedin.com/in/arsyadgrants",
  github: "https://github.com/Syadgs",
  website: "https://arsyadgs.site",
  cvPath: "/docs/CV-Arsyad-Grant-Saputro.pdf",
  portraitPng: "/images/profile.png",
  portraitJpg: "/images/profile.jpg",
};

export const METHOD_STEPS: MethodStep[] = [
  {
    num: "01",
    title: {
      id: "Pahami kebutuhan di lapangan",
      en: "Understand real field needs",
    },
    desc: {
      id: "Pemodelan kebutuhan lewat ICONIX Process (10 use cases, SRS, UML) dan wawancara langsung dengan pengguna—mulai dari warga RW 08 hingga pembudidaya ikan.",
      en: "Requirements modeling with the ICONIX Process (10 use cases, SRS, UML) paired with direct stakeholder interviews—from RW 08 residents to aquaculture farmers.",
    },
    tag: {
      id: "ICONIX · SRS & UML · Field Survey",
      en: "ICONIX · SRS & UML · Field Survey",
    },
    href: "#projects",
  },
  {
    num: "02",
    title: {
      id: "Rapikan struktur & alur datanya",
      en: "Structure & clean the data",
    },
    desc: {
      id: "Merancang skema PostgreSQL dengan billing otomatis, mengolah data sensor IoT multi-parameter (DO, pH, suhu, salinitas), hingga standardisasi basis data spasial ArcGIS.",
      en: "Designing PostgreSQL schemas with automated billing, processing multi-parameter IoT sensor streams (DO, pH, temp, salinity), and standardizing ArcGIS spatial databases.",
    },
    tag: {
      id: "PostgreSQL · IoT Time-Series · ArcGIS",
      en: "PostgreSQL · IoT Time-Series · ArcGIS",
    },
    href: "#projects",
  },
  {
    num: "03",
    title: {
      id: "Pastikan sistem benar-benar dipakai",
      en: "Ship for real-world adoption",
    },
    desc: {
      id: "Validasi black-box testing hingga produksi nyata—dipresentasikan di iCoMB 2026 Malaysia, dipakai pengurus RW 08 Sambiroto, dan digunakan di operasional klinik.",
      en: "Validated through black-box QA into live use—presented at iCoMB 2026 Malaysia, adopted by RW 08 Sambiroto treasurers, and built for real clinic & ERP workflows.",
    },
    tag: {
      id: "iCoMB 2026 · RW 08 Sambiroto · QA",
      en: "iCoMB 2026 · RW 08 Sambiroto · QA",
    },
    href: "#publications",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aqualife",
    index: "01",
    featured: true,
    category: "data",
    badges: [
      { id: "Skripsi S1 · Cum Laude", en: "Bachelor's Thesis · Cum Laude" },
      { id: "Decision Support & EWS", en: "Decision Support & EWS" },
    ],
    title: { id: "AquaLife", en: "AquaLife" },
    sub: {
      id: "Penilaian Kualitas Air & Early Warning System Akuakultur",
      en: "Aquaculture Water Quality Assessment & Early Warning System",
    },
    summary: {
      id: "Membangun aplikasi web full-stack penilaian kualitas air akuakultur dan Early Warning System (EWS) menggunakan algoritma WSM dan SAW untuk mengevaluasi data sensor IoT multi-parameter. Kebutuhan stakeholder dimodelkan lewat ICONIX Process (10 use cases, SRS, dan diagram UML) serta terintegrasi payment gateway Midtrans untuk akses berlangganan berbasis peran.",
      en: "Engineered a full-stack aquaculture water quality assessment and Early Warning System (EWS) web application, implementing WSM and SAW decision-support algorithms to evaluate multi-parameter IoT sensor data. Modeled stakeholder requirements using the ICONIX Process (10 use cases, SRS, UML diagrams) and integrated the Midtrans payment gateway with role-based subscription access.",
    },
    contextLabel: { id: "Konteks", en: "Context" },
    contextDesc: {
      id: "Tugas Akhir S1 · Ce-MEBSA UNDIP · Agu 2025 – Sep 2026",
      en: "Undergraduate Thesis · Ce-MEBSA UNDIP · Aug 2025 – Sep 2026",
    },
    secondLabel: { id: "Analisis & QA", en: "Analysis & QA" },
    secondDesc: {
      id: "ICONIX Process (10 use cases, SRS, diagram UML) serta validasi black-box testing.",
      en: "ICONIX Process (10 use cases, SRS, UML diagrams) and black-box validation.",
    },
    features: [
      {
        id: "Evaluasi data sensor IoT multi-parameter dengan WSM & SAW",
        en: "Multi-parameter IoT sensor evaluation with WSM & SAW",
      },
      {
        id: "Early Warning System (EWS) & hak akses berbasis peran (RBAC)",
        en: "Early Warning System (EWS) & role-based access control",
      },
      {
        id: "Pembayaran langganan terintegrasi Midtrans",
        en: "Subscription billing integrated with Midtrans",
      },
    ],
    stack: ["Laravel", "React", "MySQL", "PHP", "WSM / SAW", "Midtrans"],
    screenshots: [
      {
        src: "/images/projects/aqualife-calc.png",
        tab: { id: "Perhitungan", en: "Calculator" },
        title: {
          id: "AquaLife — Hitung Kualitas Air (WSM & SAW)",
          en: "AquaLife — Water Quality Calculator (WSM & SAW)",
        },
      },
      {
        src: "/images/projects/aqualife-landing.jpg",
        tab: { id: "Landing", en: "Landing" },
        title: { id: "AquaLife — Halaman Utama", en: "AquaLife — Landing Page" },
      },
      {
        src: "/images/projects/aqualife-admin.png",
        tab: { id: "Admin RBAC", en: "Admin RBAC" },
        title: { id: "AquaLife — Admin Dashboard & RBAC", en: "AquaLife — Admin Dashboard & RBAC" },
      },
    ],
    externalLink: {
      href: "https://jatengdaily.com/2026/undip-perkuat-riset-akuakultur-berkelanjutan-prof-sapto-paparkan-smart-biomonitoring-di-icomb-2026/",
      label: { id: "Baca Liputan JatengDaily", en: "Read JatengDaily Coverage" },
    },
  },
  {
    slug: "rwpay",
    index: "02",
    featured: true,
    category: "web",
    badges: [
      { id: "KKN-T UNDIP · Sambiroto", en: "KKN-T UNDIP · Sambiroto" },
      { id: "Civic Finance", en: "Civic Finance" },
    ],
    title: { id: "RWPay", en: "RWPay" },
    sub: {
      id: "Digitalisasi Administrasi Iuran Kas Warga RW 08 Sambiroto",
      en: "Digitalized Neighborhood Dues Administration for RW 08 Sambiroto",
    },
    summary: {
      id: "Mendigitalisasi administrasi iuran kas warga RW 08 Sambiroto dengan platform web terpusat pengganti buku kas manual. Pembuatan tagihan bulanan berulang dan pelacakan status tunggakan diotomasi langsung di lapisan database PostgreSQL, lengkap dengan dashboard tunggakan real-time dan ekspor laporan keuangan PDF & Excel satu klik.",
      en: "Digitized neighborhood dues (iuran kas) administration for RW 08 Sambiroto by developing a centralized financial web platform to replace manual paper ledgers. Automated recurring monthly bill generation and overdue status tracking directly at the database layer, equipped with real-time arrears dashboards and one-click PDF and Excel financial report exports.",
    },
    contextLabel: { id: "Konteks", en: "Context" },
    contextDesc: {
      id: "Program KKN-T · Kelurahan Sambiroto, Semarang",
      en: "Community Service (KKN-T) · Sambiroto, Semarang",
    },
    secondLabel: { id: "Masalah", en: "Problem" },
    secondDesc: {
      id: "Pencatatan iuran di buku kertas rawan selisih, sulit dilacak, dan lambat direkap.",
      en: "Manual paper ledgers were error-prone, hard to audit, and slow to reconcile.",
    },
    features: [
      {
        id: "Billing bulanan otomatis & status tunggakan di level database",
        en: "Automated monthly billing & overdue tracking at the database layer",
      },
      {
        id: "Dashboard tunggakan real-time & manajemen data warga",
        en: "Real-time arrears dashboard & resident dues management",
      },
      {
        id: "Ekspor laporan keuangan satu klik ke PDF & Excel",
        en: "One-click PDF & Excel financial report exports",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    screenshots: [
      {
        src: "/images/projects/rwpay-dashboard.png",
        tab: { id: "Dashboard", en: "Dashboard" },
        title: { id: "RWPay — Dashboard Tunggakan & Kas", en: "RWPay — Arrears & Dues Dashboard" },
      },
      {
        src: "/images/projects/rwpay-landing.png",
        tab: { id: "Landing", en: "Landing" },
        title: { id: "RWPay — Halaman Portal Warga", en: "RWPay — Resident Portal" },
      },
      {
        src: "/images/projects/rwpay-report.png",
        tab: { id: "Laporan PDF", en: "PDF Report" },
        title: { id: "RWPay — Ekspor Laporan Keuangan PDF", en: "RWPay — PDF Financial Report Export" },
        fit: "contain",
      },
    ],
    externalLink: {
      href: "https://www.kompasiana.com/dhanisajuliaputri/6898ba4634777c30ee16a595/tim-145-kkn-t-undip-2025-hadirkan-website-untuk-digitalisasi-administrasi-di-rw-08-kelurahan-sambiroto",
      label: { id: "Baca Artikel Kompasiana", en: "Read Kompasiana Article" },
    },
  },
  {
    slug: "kalisari",
    index: "03",
    featured: true,
    category: "web",
    badges: [
      { id: "Magang · Healthcare", en: "Internship · Healthcare" },
      { id: "Booking & Klinik", en: "Clinic & Booking" },
    ],
    title: { id: "Homecare Kalisari", en: "Homecare Kalisari" },
    sub: {
      id: "Sistem Informasi Layanan Kesehatan & Reservasi Pasien",
      en: "Healthcare Service & Patient Appointment Booking System",
    },
    summary: {
      id: "Aplikasi web layanan kesehatan dan reservasi janji temu pasien untuk mendigitalkan pendaftaran klinik. Dilengkapi validasi ketersediaan slot di backend, logika penomoran antrean otomatis, dan pelacakan status administrasi untuk memangkas waktu tunggu.",
      en: "Developed a responsive healthcare service and patient appointment booking web application to digitize clinic registration and service scheduling workflows. Engineered backend slot availability validation, automated queue numbering logic, and administrative status tracking to streamline check-ins.",
    },
    contextLabel: { id: "Konteks", en: "Context" },
    contextDesc: {
      id: "Magang · Klinik Pratama Kalisari Healthcare · Jan – Feb 2025",
      en: "Internship · Klinik Pratama Kalisari Healthcare · Jan – Feb 2025",
    },
    secondLabel: { id: "Peran", en: "Role" },
    secondDesc: {
      id: "Full-Stack Web Developer — validasi slot backend, penomoran antrean otomatis, & dashboard analitik.",
      en: "Full-Stack Web Developer — backend slot validation, automated queue logic, & analytics dashboard.",
    },
    features: [
      {
        id: "Validasi ketersediaan slot & penomoran antrean otomatis di backend",
        en: "Backend slot availability validation & automated queue numbering",
      },
      {
        id: "Dashboard analitik pasien, statistik rating dokter, & manajemen pegawai",
        en: "Patient analytics dashboard, doctor rating charts, & staff management",
      },
      {
        id: "Pendaftaran pasien baru/lama, layanan Homecare, & integrasi peta lokasi",
        en: "New/returning patient registration, Homecare flow, & clinic map integration",
      },
    ],
    stack: ["Laravel", "React", "Tailwind CSS", "MySQL", "PHP"],
    screenshots: [
      {
        src: "/images/projects/kalisari-dashboard.png",
        tab: { id: "Dashboard", en: "Dashboard" },
        title: { id: "Homecare Kalisari — Dashboard Analitik", en: "Homecare Kalisari — Analytics Dashboard" },
      },
      {
        src: "/images/projects/kalisari-landing.png",
        tab: { id: "Beranda", en: "Home" },
        title: { id: "Homecare Kalisari — Halaman Beranda", en: "Homecare Kalisari — Landing Page" },
      },
      {
        src: "/images/projects/kalisari-regist.png",
        tab: { id: "Pendaftaran", en: "Registration" },
        title: { id: "Homecare Kalisari — Registrasi Pasien", en: "Homecare Kalisari — Patient Registration" },
      },
      {
        src: "/images/projects/kalisari-location.png",
        tab: { id: "Homecare & Lokasi", en: "Homecare & Map" },
        title: { id: "Homecare Kalisari — Layanan Homecare & Peta", en: "Homecare Kalisari — Homecare & Map" },
      },
    ],
    externalLink: {
      href: "https://github.com/Syadgs",
      label: { id: "Lihat GitHub", en: "View GitHub" },
    },
  },
  {
    slug: "essms-erp",
    index: "04",
    featured: false,
    category: "web",
    badges: [
      { id: "Enterprise ERP", en: "Enterprise ERP" },
      { id: "O2C · P2P · Inventory", en: "O2C · P2P · Inventory" },
    ],
    title: { id: "ESSMS — Web ERP System", en: "ESSMS — Web ERP System" },
    sub: {
      id: "Sistem ERP End-to-End (Order-to-Cash, Procure-to-Pay, Inventory)",
      en: "End-to-End Enterprise Resource Planning Web Platform",
    },
    summary: {
      id: "Merancang arsitektur sistem ERP berbasis web dari ujung ke ujung yang mereplikasi alur bisnis inti Order-to-Cash (O2C), Procure-to-Pay (P2P), dan Inventory Management. Dilengkapi autentikasi aman serta Role-Based Access Control (RBAC) dengan NextAuth, otomasi purchase order, pelacakan pembayaran, kontrol stok real-time, dan pembuatan invoice PDF.",
      en: "Architected an end-to-end Enterprise Resource Planning (ERP) web system replicating core Order-to-Cash (O2C), Procure-to-Pay (P2P), and Inventory Management business workflows. Implemented secure authentication and role-based access control (RBAC) with NextAuth, alongside automated purchase order processing, payment tracking, real-time stock control, and PDF invoice generation.",
    },
    contextLabel: { id: "Arsitektur", en: "Architecture" },
    contextDesc: {
      id: "Next.js · React · TypeScript · PostgreSQL · NextAuth RBAC",
      en: "Next.js · React · TypeScript · PostgreSQL · NextAuth RBAC",
    },
    secondLabel: { id: "Modul Inti", en: "Core Modules" },
    secondDesc: {
      id: "Otomasi Purchase Order, pelacakan pembayaran, kontrol stok real-time, & invoice PDF.",
      en: "Automated purchase orders, payment tracking, real-time stock control, & PDF invoicing.",
    },
    features: [
      { id: "Alur Order-to-Cash (O2C) & Procure-to-Pay (P2P) terintegrasi", en: "Integrated Order-to-Cash (O2C) & Procure-to-Pay (P2P) workflows" },
      { id: "Autentikasi aman & Role-Based Access Control (RBAC) NextAuth", en: "Secure authentication & Role-Based Access Control (RBAC) with NextAuth" },
      { id: "Kontrol stok real-time & generasi invoice PDF otomatis", en: "Real-time inventory control & automated PDF invoice generation" },
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "NextAuth"],
    screenshots: [],
    externalLink: {
      href: "https://github.com/Syadgs",
      label: { id: "Lihat GitHub", en: "View GitHub" },
    },
  },
  {
    slug: "cemebsa-iot",
    index: "05",
    featured: false,
    category: "data",
    badges: [
      { id: "Riset IoT · Ce-MEBSA", en: "IoT Research · Ce-MEBSA" },
      { id: "Time-Series Analytics", en: "Time-Series Analytics" },
    ],
    title: {
      id: "Dashboard Monitoring IoT Ce-MEBSA",
      en: "Ce-MEBSA IoT Monitoring Dashboard",
    },
    sub: {
      id: "Smart Robotic IMTA Water-Quality Biomonitoring",
      en: "Smart Robotic IMTA Water-Quality Biomonitoring",
    },
    summary: {
      id: "Pengembangan dashboard pemantauan sensor kualitas air keramba Smart Robotic IMTA (live monitoring, grafik analisis, akses multi-user, alarm, GPS tracking) serta pengolahan data deret waktu DO, pH, suhu, kekeruhan, dan salinitas.",
      en: "Built the Smart Robotic IMTA water-quality monitoring dashboard (live monitoring, charts, multi-user access, alarms, GPS tracking) and cleaned raw time-series sensor logs (DO, pH, temperature, turbidity, salinity) in Excel.",
    },
    contextLabel: { id: "Konteks", en: "Context" },
    contextDesc: {
      id: "IoT Research Team Assistant · Ce-MEBSA UNDIP · Jan – Sep 2026",
      en: "IoT Research Team Assistant · Ce-MEBSA UNDIP · Jan – Sep 2026",
    },
    secondLabel: { id: "Parameter", en: "Parameters" },
    secondDesc: {
      id: "Dissolved Oxygen (DO), pH, suhu, kekeruhan, salinitas, & pelacakan GPS.",
      en: "Dissolved Oxygen (DO), pH, temperature, turbidity, salinity, & GPS tracking.",
    },
    features: [
      { id: "Live monitoring sensor kualitas air dengan alarm anomali", en: "Live water-quality sensor monitoring with anomaly alerts" },
      { id: "Pembersihan & visualisasi tren data time-series hidrologi", en: "Hydrological time-series data cleaning & trend visualization" },
      { id: "Akses multi-user dan pelacakan lokasi GPS keramba", en: "Multi-user access & GPS cage tracking" },
    ],
    stack: ["IoT Sensors", "Web Dashboard", "Excel Analytics", "Time-Series"],
    screenshots: [
      {
        src: "/images/experience/cemebsa.jpg",
        tab: { id: "Dokumentasi 1", en: "Fieldwork 1" },
        title: { id: "Ce-MEBSA UNDIP — Instalasi & Riset IoT", en: "Ce-MEBSA UNDIP — IoT Installation & Research" },
      },
      {
        src: "/images/experience/cemebsa-2.jpg",
        tab: { id: "Dokumentasi 2", en: "Fieldwork 2" },
        title: { id: "Ce-MEBSA UNDIP — Pengujian Sensor", en: "Ce-MEBSA UNDIP — Sensor Testing" },
      },
    ],
  },
  {
    slug: "jepara-gis",
    index: "06",
    featured: false,
    category: "data",
    badges: [
      { id: "Magang · Pemerintahan", en: "Internship · Public Sector" },
      { id: "Spatial GIS", en: "Spatial GIS" },
    ],
    title: {
      id: "Basis Data Spasial Dinas Perikanan Jepara",
      en: "Jepara Fisheries Spatial Database",
    },
    sub: {
      id: "Pemetaan Spasial & Standardisasi Dataset Budidaya Perikanan",
      en: "Spatial Mapping & Aquaculture Dataset Standardization",
    },
    summary: {
      id: "Pembangunan basis data spasial Kelautan & Perikanan Kabupaten Jepara di ArcGIS — mulai dari survei lapangan ke pembudidaya ikan hingga pembersihan, standardisasi, dan analisis dataset di Excel agar siap dipetakan.",
      en: "Built the Marine & Fisheries spatial database for Jepara Regency in ArcGIS — conducting field surveys with fish farmers and cleaning, standardizing, and analyzing datasets in Excel into map-ready formats.",
    },
    contextLabel: { id: "Konteks", en: "Context" },
    contextDesc: {
      id: "Spatial Database Developer Intern · Dinas Perikanan Jepara · Jul – Agu 2024",
      en: "Spatial Database Developer Intern · Dinas Perikanan Jepara · Jul – Aug 2024",
    },
    secondLabel: { id: "Cakupan", en: "Scope" },
    secondDesc: {
      id: "Survei lapangan multi-sektor, pembersihan dataset Excel, & pemetaan ArcGIS.",
      en: "Multi-sector field surveys, Excel data standardization, & ArcGIS spatial mapping.",
    },
    features: [
      { id: "Survei lapangan langsung ke pembudidaya ikan lintas sektor", en: "Direct field surveys with fish farmers across multiple sectors" },
      { id: "Pembersihan & standardisasi dataset survei di Excel", en: "Survey dataset cleaning & standardization in Excel" },
      { id: "Penyusunan basis data spasial siap peta di ArcGIS", en: "Map-ready spatial database modeling in ArcGIS" },
    ],
    stack: ["ArcGIS", "Excel / Spreadsheets", "Spatial Data", "Field Survey"],
    screenshots: [
      {
        src: "/images/experience/jepara.jpg",
        tab: { id: "Survei 1", en: "Survey 1" },
        title: { id: "Dinas Perikanan Jepara — Dokumentasi Lapangan", en: "Jepara Fisheries — Field Documentation" },
      },
      {
        src: "/images/experience/jepara-2.webp",
        tab: { id: "Survei 2", en: "Survey 2" },
        title: { id: "Dinas Perikanan Jepara — Pemetaan Spasial", en: "Jepara Fisheries — Spatial Mapping" },
      },
    ],
  },
  {
    slug: "portfolio",
    index: "07",
    featured: false,
    category: "web",
    badges: [
      { id: "Design Engineering", en: "Design Engineering" },
      { id: "Next.js & Motion", en: "Next.js & Motion" },
    ],
    title: {
      id: "Personal Developer Portfolio Website",
      en: "Personal Developer Portfolio Website",
    },
    sub: {
      id: "Portofolio Editorial Dwibahasa (Next.js, TypeScript, Motion, WebGL)",
      en: "Bilingual Editorial Portfolio (Next.js, TypeScript, Motion, WebGL)",
    },
    summary: {
      id: "Merancang dan membangun situs portofolio responsif dengan sistem desain Obsidian/Alabaster, kanvas WebGL fluid ink interaktif, arsitektur studi kasus multi-halaman, dan mikro-interaksi berbasis fisika spring yang menghormati preferensi aksesibilitas.",
      en: "Designed and engineered a responsive bilingual portfolio featuring an Obsidian/Alabaster design system, interactive WebGL fluid ink hero canvas, multi-page case study architecture, and accessible spring-driven micro-interactions.",
    },
    contextLabel: { id: "Stack", en: "Stack" },
    contextDesc: {
      id: "Next.js · React · TypeScript · Motion · Tailwind CSS · WebGL",
      en: "Next.js · React · TypeScript · Motion · Tailwind CSS · WebGL",
    },
    secondLabel: { id: "Fokus", en: "Focus" },
    secondDesc: {
      id: "Performa tinggi, aksesibilitas WCAG AA, mode Gelap/Terang, & dwibahasa ID/EN.",
      en: "High performance, WCAG AA accessibility, Dark/Light themes, & full ID/EN i18n.",
    },
    features: [
      { id: "Kanvas WebGL fluid ink interaktif & ambient dot-matrix backdrop", en: "Interactive WebGL fluid ink hero & ambient dot-matrix backdrop" },
      { id: "Shared-layout Motion transitions & lightbox galeri berarah", en: "Shared-layout Motion transitions & directional gallery lightbox" },
      { id: "Mode Gelap/Terang, Jeda Animasi, & dukungan penuh ID/EN", en: "Dark/Light themes, Pause Motion toggle, & full ID/EN bilingual support" },
    ],
    stack: ["Next.js", "TypeScript", "Motion", "Tailwind CSS", "WebGL", "Sonner"],
    screenshots: [],
    externalLink: {
      href: "https://github.com/Syadgs",
      label: { id: "Lihat GitHub", en: "View GitHub" },
    },
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "icomb-2026",
    year: "2026",
    badges: [
      { id: "International Conference", en: "International Conference" },
      { id: "IoT Smart Biomonitoring", en: "IoT Smart Biomonitoring" },
    ],
    title: {
      id: "Aqualife-EWS-A2SWJ: Smart Biomonitoring & Decision-Support Platform",
      en: "Aqualife-EWS-A2SWJ: Smart Biomonitoring & Decision-Support Platform",
    },
    eventSub: {
      id: "International Conference on Marine Biodiversity (iCoMB 2026), Malaysia · September 2026",
      en: "International Conference on Marine Biodiversity (iCoMB 2026), Malaysia · September 2026",
    },
    desc: {
      id: "Turut mengembangkan platform web Early Warning System (EWS) dan Decision Support System (algoritma WSM & SAW) yang terintegrasi dengan sensor IoT smart biomonitoring untuk akuakultur laut berkelanjutan (IMTA). Dipresentasikan pada konferensi internasional iCoMB 2026 di Malaysia.",
      en: "Co-developed a web-based Early Warning System (EWS) and Decision Support System (WSM & SAW algorithms) integrated with IoT smart biomonitoring sensors for sustainable marine aquaculture (IMTA). Presented at iCoMB 2026 in Malaysia.",
    },
    roleLabel: { id: "Peran", en: "Role" },
    roleVal: {
      id: "Software Co-Developer & Co-Author (Ce-MEBSA UNDIP Research Team)",
      en: "Software Co-Developer & Co-Author (Ce-MEBSA UNDIP Research Team)",
    },
    metaLabel: { id: "Kolaborator", en: "Collaborators" },
    metaVal: {
      id: "Prof. Drs. Sapto P. Putro, M.Si., Ph.D., Satrio Adhy, M.Kom., Arsyad G. Saputro, S.Kom.",
      en: "Prof. Drs. Sapto P. Putro, M.Si., Ph.D., Satrio Adhy, M.Kom., Arsyad G. Saputro, S.Kom.",
    },
    linkHref:
      "https://jatengdaily.com/2026/undip-perkuat-riset-akuakultur-berkelanjutan-prof-sapto-paparkan-smart-biomonitoring-di-icomb-2026/",
    linkLabel: { id: "Baca Liputan JatengDaily", en: "Read JatengDaily Coverage" },
  },
  {
    id: "rwpay-kompasiana",
    year: "2025",
    badges: [
      { id: "Media Coverage", en: "Media Coverage" },
      { id: "Community Digitalization", en: "Community Digitalization" },
    ],
    title: {
      id: "Digitalisasi Administrasi & Pembukuan Kas Warga RW 08 Kelurahan Sambiroto (RWPay)",
      en: "Community Administration & Dues Bookkeeping Digitalization for RW 08 Sambiroto (RWPay)",
    },
    eventSub: {
      id: "Kompasiana · Tim 145 KKN-T Universitas Diponegoro · Agustus 2025",
      en: "Kompasiana · Team 145 KKN-T Diponegoro University · August 2025",
    },
    desc: {
      id: "Liputan program pengabdian masyarakat mengenai pengembangan dan penerapan website digitalisasi administrasi serta pembukuan iuran kas warga (RWPay) di RW 08 Kelurahan Sambiroto, Semarang — menggantikan buku kas manual dengan sistem terpusat yang transparan.",
      en: "Media coverage of the community service initiative deploying RWPay to digitize neighborhood administration and resident dues bookkeeping in RW 08 Sambiroto, Semarang — replacing manual paper ledgers with a centralized system.",
    },
    roleLabel: { id: "Peran", en: "Role" },
    roleVal: {
      id: "Full-Stack Web Developer (Pengembang Sistem RWPay)",
      en: "Full-Stack Web Developer (RWPay System Developer)",
    },
    metaLabel: { id: "Mitra & Lokasi", en: "Partner & Location" },
    metaVal: {
      id: "Pengurus & Warga RW 08 Kelurahan Sambiroto, Semarang",
      en: "Committee & Residents of RW 08 Sambiroto, Semarang",
    },
    linkHref:
      "https://www.kompasiana.com/dhanisajuliaputri/6898ba4634777c30ee16a595/tim-145-kkn-t-undip-2025-hadirkan-website-untuk-digitalisasi-administrasi-di-rw-08-kelurahan-sambiroto",
    linkLabel: { id: "Baca Artikel Kompasiana", en: "Read Kompasiana Article" },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "cemebsa",
    date: { id: "Jan 2026 – Sep 2026", en: "Jan 2026 – Sep 2026" },
    location: { id: "Semarang", en: "Semarang" },
    role: {
      id: "IoT Research Team Assistant & Web Developer Assistant",
      en: "IoT Research Team Assistant & Web Developer Assistant",
    },
    org: { id: "CE-MEBSA UNDIP", en: "CE-MEBSA UNDIP" },
    type: { id: "Riset & Pengembangan", en: "Research & Development" },
    points: {
      id: [
        "Membantu instalasi sensor kualitas air untuk sistem pemantauan IoT pada riset keramba Smart Robotic IMTA Ce-MEBSA.",
        "Ikut membangun dashboard monitoring berbasis web dengan fitur live monitoring, grafik, tampilan numerik, grafik analisis, akses multi-user, alarm, dan pelacakan GPS.",
        "Mengolah, membersihkan, dan menyusun log data sensor time-series (DO, pH, suhu, kekeruhan, salinitas) menggunakan Microsoft Excel dan spreadsheets menjadi visualisasi data dan grafik tren analitis.",
      ],
      en: [
        "Assisted in installing water-quality sensors for the IoT monitoring system in Ce-MEBSA's Smart Robotic IMTA cage research.",
        "Helped build the web-based monitoring dashboard featuring live monitoring, charts, numeric displays, analysis graphs, multi-user access, alarms, and GPS tracking.",
        "Processed, cleaned, and structured raw time-series sensor logs (DO, pH, temperature, turbidity, salinity) using Microsoft Excel and spreadsheets into actionable visualizations and trend charts.",
      ],
    },
    chips: ["IoT Sensors", "Web Dashboard", "Time-Series Cleaning", "Excel"],
    gridLayout: "quad",
    photos: [
      { src: "/images/experience/cemebsa.jpg", alt: "Dokumentasi Riset Ce-MEBSA 1", caption: "CE-MEBSA UNDIP — Dokumentasi 1" },
      { src: "/images/experience/cemebsa-2.jpg", alt: "Dokumentasi Riset Ce-MEBSA 2", caption: "CE-MEBSA UNDIP — Dokumentasi 2" },
      { src: "/images/experience/cemebsa-3.webp", alt: "Dokumentasi Riset Ce-MEBSA 3", caption: "CE-MEBSA UNDIP — Dokumentasi 3" },
      { src: "/images/experience/cemebsa-4.webp", alt: "Dokumentasi Riset Ce-MEBSA 4", caption: "CE-MEBSA UNDIP — Dokumentasi 4" },
    ],
  },
  {
    id: "kalisari",
    date: { id: "Jan 2025 – Feb 2025", en: "Jan 2025 – Feb 2025" },
    location: { id: "Jakarta Timur", en: "East Jakarta" },
    role: { id: "Web Developer Intern", en: "Web Developer Intern" },
    org: { id: "Klinik Pratama Kalisari Healthcare", en: "Klinik Pratama Kalisari Healthcare" },
    type: { id: "Magang", en: "Internship" },
    points: {
      id: [
        "Mengembangkan website reservasi janji temu (appointment booking) untuk menyederhanakan pendaftaran pasien dan memangkas waktu tunggu klinik.",
        "Berkontribusi pada pengembangan web full-stack guna mendukung fungsionalitas booking layanan kesehatan.",
        "Menggunakan PHP dan MySQL dalam pengembangan dan pengelolaan basis data aplikasi web.",
      ],
      en: [
        "Developed a web-based appointment booking website to simplify patient registration and reduce clinic waiting times.",
        "Contributed to full-stack web development, supporting appointment booking functionality for healthcare services.",
        "Worked with PHP and MySQL to support web application development.",
      ],
    },
    chips: ["PHP", "MySQL", "Full-Stack Web", "Healthcare"],
    gridLayout: "trio",
    photos: [
      { src: "/images/experience/kalisari.jpg", alt: "Dokumentasi Magang Kalisari 1", caption: "Klinik Pratama Kalisari — Dokumentasi 1" },
      { src: "/images/experience/kalisari-2.jpg", alt: "Dokumentasi Magang Kalisari 2", caption: "Klinik Pratama Kalisari — Dokumentasi 2" },
      { src: "/images/experience/kalisari-3.webp", alt: "Dokumentasi Magang Kalisari 3", caption: "Klinik Pratama Kalisari — Dokumentasi 3" },
    ],
  },
  {
    id: "jepara",
    date: { id: "Jul 2024 – Agu 2024", en: "Jul 2024 – Aug 2024" },
    location: { id: "Jepara", en: "Jepara" },
    role: { id: "Spatial Database Developer Intern", en: "Spatial Database Developer Intern" },
    org: { id: "Dinas Perikanan Jepara", en: "Dinas Perikanan Jepara" },
    type: { id: "Magang", en: "Internship" },
    points: {
      id: [
        "Membantu membangun basis data spasial Kelautan & Perikanan Kabupaten Jepara di ArcGIS, menyusun data lapangan ke format terstruktur siap dipetakan.",
        "Melakukan survei lapangan ke berbagai sektor di Kabupaten Jepara untuk menghimpun data sumber dari pembudidaya ikan.",
        "Mengompilasi, membersihkan, dan menganalisis dataset hasil survei menggunakan Microsoft Excel/Spreadsheets untuk standardisasi pelaporan.",
      ],
      en: [
        "Helped build the Marine and Fisheries spatial database of Jepara Regency in ArcGIS, organizing collected data into a structured, map-ready format.",
        "Conducted field surveys across several sectors in Jepara Regency to gather source data from fish farmers.",
        "Compiled, cleaned, and analyzed field survey datasets using Microsoft Excel/Spreadsheets, standardizing raw records into structured formats for reporting.",
      ],
    },
    chips: ["ArcGIS", "Spatial Database", "Field Survey", "Excel"],
    gridLayout: "trio",
    photos: [
      { src: "/images/experience/jepara.jpg", alt: "Dokumentasi Dinas Perikanan Jepara 1", caption: "Dinas Perikanan Jepara — Dokumentasi 1" },
      { src: "/images/experience/jepara-2.webp", alt: "Dokumentasi Dinas Perikanan Jepara 2", caption: "Dinas Perikanan Jepara — Dokumentasi 2" },
      { src: "/images/experience/jepara-3.jpeg", alt: "Dokumentasi Dinas Perikanan Jepara 3", caption: "Dinas Perikanan Jepara — Dokumentasi 3" },
    ],
  },
  {
    id: "hmif",
    date: { id: "Jan 2023 – Jan 2025", en: "Jan 2023 – Jan 2025" },
    location: { id: "Semarang · 2 Tahun", en: "Semarang · 2 Years" },
    role: { id: "Research and Development Staff", en: "Research and Development Staff" },
    org: {
      id: "HMIF UNDIP (Himpunan Mahasiswa Informatika Diponegoro)",
      en: "HMIF UNDIP (Diponegoro Informatics Student Association)",
    },
    type: { id: "Organisasi", en: "Organization" },
    points: {
      id: [
        "Menjadi pengawas internal dalam program SALITI, memantau serta melaporkan kinerja, kepatuhan SOP, dan capaian KPI 16 pengurus.",
        "Memimpin program outbound dan penguatan kapasitas TAMASYA untuk 90+ pengurus, mengelola operasional acara secara menyeluruh.",
        "Memimpin divisi Liaison Officer pada Annual Informatics Competition, mengoordinasikan komunikasi dan pendampingan 40+ peserta.",
        "Menjalankan survei internal dan evaluasi kinerja untuk mendukung restrukturisasi departemen agar program selaras dengan kebutuhan mahasiswa.",
      ],
      en: [
        "Served as internal supervisor under SALITI program, monitoring and reporting performance, SOP compliance, and KPI progress of 16 board members.",
        "Led TAMASYA outbound and capacity-building program for 90+ board members, managing end-to-end event operations.",
        "Led Liaison Officer division for Annual Informatics Competition, coordinating 40+ participant communications and assistance.",
        "Executed internal surveys and performance assessments to support departmental restructuring and align initiatives with student needs.",
      ],
    },
    chips: ["KPI & SOP Monitoring", "Event Operations", "Stakeholder Coordination"],
    gridLayout: "trio",
    photos: [
      { src: "/images/experience/hmif.jpg", alt: "Dokumentasi HMIF UNDIP 1", caption: "HMIF UNDIP — Dokumentasi 1" },
      { src: "/images/experience/hmif-2.jpeg", alt: "Dokumentasi HMIF UNDIP 2", caption: "HMIF UNDIP — Dokumentasi 2" },
      { src: "/images/experience/hmif-3.jpeg", alt: "Dokumentasi HMIF UNDIP 3", caption: "HMIF UNDIP — Dokumentasi 3" },
    ],
  },
];

export const EDUCATION = {
  date: { id: "Agu 2022 – Sep 2026", en: "Aug 2022 – Sep 2026" },
  gpa: "3.55",
  honors: "Cum Laude",
  degree: {
    id: "Bachelor's, Computer Science (S.Kom. Informatika)",
    en: "Bachelor's, Computer Science",
  },
  school: { id: "Universitas Diponegoro", en: "Diponegoro University" },
  city: "Semarang",
  thesis: {
    id: "AquaLife — aplikasi untuk menilai kualitas air kawasan budidaya perikanan.",
    en: "AquaLife — an application for assessing the water quality of aquaculture areas.",
  },
  coursework: [
    "Software Engineering",
    "Platform-Based Development",
    "Software Testing",
    "Project Management",
    "Software Development Methods",
    "Software Quality Assurance",
    "Machine Learning",
    "Data Management",
    "Data Analytics",
  ],
};

export const SKILL_GROUPS = [
  {
    title: { id: "Bahasa & Framework", en: "Languages & Frameworks" },
    desc: {
      id: "Fondasi pemrograman backend, frontend, dan pengolahan data di aplikasi web maupun skrip analitik.",
      en: "Backend, frontend, and data scripting stack across web applications and analytical workflows.",
    },
    items: [
      "Python", "SQL", "JavaScript", "TypeScript", "PHP", "Java", "C/C++",
      "React", "Next.js", "Laravel", "Node.js", "Tailwind CSS", "RESTful APIs",
    ],
  },
  {
    title: { id: "Database, Analitik & Tools", en: "Databases, Analytics & Tools" },
    desc: {
      id: "Perancangan basis data relasional, analisis & visualisasi data, GIS spasial, serta alur kolaborasi engineering.",
      en: "Relational schema design, BI & spreadsheet analysis, spatial GIS mapping, and engineering workflow tools.",
    },
    items: ["MySQL", "PostgreSQL", "Power BI", "ArcGIS", "Excel / Sheets", "Git", "Postman", "Jira", "Figma"],
  },
  {
    title: { id: "Analisis & Rekayasa Sistem", en: "System Design & Methods" },
    desc: {
      id: "Pemodelan kebutuhan terstruktur sebelum implementasi hingga pengujian menyeluruh.",
      en: "Structured requirement modeling prior to implementation through measurable validation.",
    },
    items: [
      "ICONIX Process", "SRS & UML Modeling", "WSM & SAW Decision Support",
      "RBAC & NextAuth", "ERP Workflows (O2C / P2P)", "Black-Box Testing & QA", "Midtrans Integration",
    ],
  },
  {
    title: { id: "Soft Skills & Bahasa", en: "Soft Skills & Languages" },
    desc: {
      id: "Keterampilan komunikasi lintas tim, pengelolaan stakeholder, dan koordinasi proyek.",
      en: "Cross-functional communication, stakeholder management, and project coordination.",
    },
    items: [
      "Analytical Thinking", "Problem-Solving", "Cross-Functional Collaboration",
      "Effective Communication", "Stakeholder Management", "Time Management",
      "Attention to Detail", "Adaptability", "Agile Teamwork", "Project Coordination",
    ],
    languages: {
      id: ["Indonesia · Native", "English · Professional"],
      en: ["Indonesian · Native", "English · Professional"],
    },
  },
];

export const CERTIFICATIONS: CertItem[] = [
  {
    id: "dc-da",
    category: "data",
    title: { id: "Data Analyst Associate", en: "Data Analyst Associate" },
    detail: {
      id: "Pengelolaan & pembersihan data menggunakan SQL, eksplorasi data (EDA), pengujian statistik, serta penyusunan insight berbasis data · ID: DAA0017034838195",
      en: "Data management & cleaning with SQL, exploratory data analysis (EDA), statistical experimentation, and insight reporting · ID: DAA0017034838195",
    },
    issuer: "DataCamp",
    year: "2026",
    scanSrc: "/images/certs/datacamp-associate-data-analyst.png",
    scanTitle: "Data Analyst Associate — DataCamp (ID: DAA0017034838195)",
  },
  {
    id: "dc-ds",
    category: "data",
    title: { id: "Data Scientist Associate", en: "Data Scientist Associate" },
    issuer: "DataCamp",
    year: "2026",
  },
  {
    id: "dc-sql",
    category: "data",
    title: { id: "SQL Associate", en: "SQL Associate" },
    issuer: "DataCamp",
    year: "2026",
  },
  {
    id: "dc-py",
    category: "data",
    title: { id: "Python Developer Associate", en: "Python Developer Associate" },
    issuer: "DataCamp",
    year: "2026",
  },
  {
    id: "dc-gh",
    category: "web",
    title: { id: "GitHub Foundations", en: "GitHub Foundations" },
    issuer: "DataCamp",
    year: "2026",
  },
  {
    id: "komdigi-web",
    category: "web",
    title: { id: "Assistant Web Developer", en: "Assistant Web Developer" },
    detail: {
      id: "Pelatihan nasional pengembangan aplikasi web terstruktur (Digital Talent Scholarship 2026) · ID: 21211988840-11245/DTA/BLSDM.Komdigi/2026",
      en: "National structured web application development training (Digital Talent Scholarship 2026) · ID: 21211988840-11245/DTA/BLSDM.Komdigi/2026",
    },
    issuer: "Digital Talent Academy",
    year: "2026",
    scanSrc: "/images/certs/komdigi-dta-web-dev.jpg",
    scanTitle: "Assistant Web Developer — Digital Talent Academy (KOMDIGI)",
  },
  {
    id: "komdigi-febe",
    category: "web",
    title: { id: "Front-End & Back-End Development", en: "Front-End & Back-End Development" },
    issuer: "Digital Talent Academy",
    year: "2026",
  },
  {
    id: "komdigi-pf",
    category: "web",
    title: { id: "Programming Fundamental", en: "Programming Fundamental" },
    issuer: "Digital Talent Academy",
    year: "2026",
  },
  {
    id: "alibaba-aca",
    category: "web",
    title: { id: "Alibaba Cloud Certified Associate", en: "Alibaba Cloud Certified Associate" },
    detail: {
      id: "Arsitektur Cloud Computing: komputasi elastis (ECS), VPC, object storage (OSS), RDS, dan tata kelola keamanan · ID: IACA01241100180382L",
      en: "Cloud computing architecture: elastic compute (ECS), VPC, object storage (OSS), cloud databases (RDS), and security governance · ID: IACA01241100180382L",
    },
    issuer: "Alibaba Cloud",
    year: "2024",
    scanSrc: "/images/certs/alibaba-cloud-aca.jpg",
    scanTitle: "Alibaba Cloud Certified Associate (ACA)",
  },
  {
    id: "oracle-sql",
    category: "data",
    title: { id: "Database Programming with SQL Course", en: "Database Programming with SQL Course" },
    detail: {
      id: "Implementasi desain basis data menjadi database fisik menggunakan SQL: query relasional, join, agregasi, dan manipulasi data.",
      en: "Implementing relational designs into physical databases using SQL queries, joins, aggregations, and data manipulation.",
    },
    issuer: "Oracle Academy",
    year: "2024",
    scanSrc: "/images/certs/oracle-database-sql.png",
    scanTitle: "Database Programming with SQL Course — Oracle Academy",
  },
  {
    id: "oracle-design",
    category: "data",
    title: { id: "Database Design Course", en: "Database Design Course" },
    detail: {
      id: "Analisis skenario bisnis, pemodelan ERD hingga normalisasi skema relasional untuk solusi basis data organisasi.",
      en: "Analyzing business scenarios and building normalized ERD data models for organizational database solutions.",
    },
    issuer: "Oracle Academy",
    year: "2023",
    scanSrc: "/images/certs/oracle-database-design.png",
    scanTitle: "Database Design Course — Oracle Academy",
  },
];

export const UI_COPY = {
  id: {
    skipToMain: "Lewati ke konten utama",
    navProjects: "Proyek",
    navPubs: "Publikasi",
    navExperience: "Pengalaman",
    navSkills: "Keahlian",
    navCerts: "Sertifikasi",
    navContact: "Kontak",
    navCv: "CV Terbaru",
    btnThemeLight: "Terang",
    btnThemeDark: "Gelap",
    btnMotionPause: "Jeda Animasi",
    btnMotionPlay: "Aktifkan Animasi",
    heroNow: "Sekarang: terbuka untuk peran Data Analyst, Software/Web Developer, Business/System Analyst, atau QA di Semarang & Jakarta.",
    heroPitchPre: "Arsyad Grant Saputro — membangun",
    heroPitchEm: "sistem web & analitik data",
    heroPitchPost: "untuk riset, kesehatan, dan layanan publik.",
    heroAvailable: "Semarang, Jawa Tengah · Siap Bekerja",
    heroProof: "Dipresentasikan di iCoMB 2026 Malaysia · Diliput JatengDaily & Kompasiana · Dipakai warga RW 08 Sambiroto · Cum Laude UNDIP (IPK 3.55)",
    heroFluidHint: "Geser kursor atau klik latar untuk mengaduk tinta",
    btnProjects: "Lihat Proyek",
    btnResume: "Lihat CV Terbaru",
    aboutBadge: "Tentang",
    aboutText: "Saya membangun perangkat lunak yang menjembatani data dan orang yang memakainya — dari sensor kualitas air di keramba, buku kas warga RW, sampai alur ERP perusahaan. Fokus saya sederhana: memahami kebutuhan dengan benar, merapikan datanya, lalu memastikan sistemnya benar-benar dipakai.",
    methodProofLink: "Lihat bukti proyek ↗",
    secProjectsTitlePre: "Proyek",
    secProjectsTitleEm: "Utama",
    secProjectsDesc: "Proyek perangkat lunak unggulan dari CV terbaru — mencakup sistem pendukung keputusan IoT, digitalisasi kas warga, sistem klinik, hingga ERP.",
    previewZoomHint: "Klik gambar untuk perbesar ↗",
    readCaseStudy: "Baca Studi Kasus →",
    workArchivePrompt: "Ingin menjelajahi seluruh 7 proyek & studi kasus teknis dengan filter kategori?",
    workArchiveBtn: "Buka Arsip Proyek (7)",
    archiveBack: "← Kembali ke Beranda",
    archiveTitlePre: "Arsip Lengkap",
    archiveTitleEm: "7 Proyek",
    archiveDesc: "Seluruh proyek perangkat lunak, riset IoT, sistem klinik, ERP, hingga basis data spasial — lengkap dengan filter disiplin dan halaman studi kasus.",
    archiveFilterAll: "Semua (7)",
    archiveFilterWeb: "Full-Stack Web (4)",
    archiveFilterData: "Data, IoT & GIS (3)",
    secPubsTitlePre: "Publikasi &",
    secPubsTitleEm: "Pencapaian",
    secPubsDesc: "Kontribusi riset ilmiah dan implementasi pengabdian masyarakat yang dipresentasikan pada forum internasional serta diliput media.",
    secExpTitlePre: "Pengalaman",
    secExpTitleEm: "Kerja",
    secExpTitlePost: "& Organisasi",
    secExpDesc: "Rekam jejak di riset IoT, magang pengembangan sistem kesehatan & basis data spasial, serta kepemimpinan organisasi kemahasiswaan.",
    secEducation: "Pendidikan",
    eduGpaLabel: "IPK",
    eduThesisLabel: "Skripsi",
    eduCourseLabel: "Mata Kuliah Relevan",
    secSkillsTitlePre: "Keahlian &",
    secSkillsTitleEm: "Teknologi",
    secSkillsDesc: "Rangkaian bahasa pemrograman, framework, basis data, tools analitik, dan keterampilan kolaborasi yang digunakan dalam pengembangan sistem.",
    langLabel: "Bahasa",
    secCertsTitlePre: "Sertifikasi",
    secCertsTitleEm: "Resmi",
    secCertsDesc: "11 sertifikasi terverifikasi di bidang Data Analytics & Data Science, SQL, Python, Web Development, Cloud Computing, dan Manajemen Basis Data.",
    certFilterAll: "Semua (11)",
    certFilterData: "Data & SQL (6)",
    certFilterWeb: "Web, Cloud & Git (5)",
    certViewScan: "Lihat Scan ↗",
    secConnectTitlePre: "Mari berdiskusi atau",
    secConnectTitleEm: "berkolaborasi.",
    secConnectDesc: "Terbuka untuk kesempatan kerja di bidang Data Analysis, Software / Full-Stack Web Development, maupun proyek kolaborasi.",
    copyEmailBtn: "Salin email",
    copiedToast: "Email disalin ke clipboard!",
    connectPhoneLabel: "Telepon / WA",
    connectLocLabel: "Lokasi",
    resumeTabPdf: "Pratinjau PDF",
    resumeTabSummary: "Ringkasan Teks",
    resumeOpenTab: "Buka PDF",
    resumeDownload: "Unduh PDF",
    resumeSubtitle: "Bachelor's, Computer Science · Universitas Diponegoro (GPA 3.55 · Cum Laude)",
    resumeSummaryHead: "Ringkasan Profesional",
    resumeSummaryText: "Lulusan Informatika dengan fondasi kuat pada analisis data, pengembangan perangkat lunak dan web, serta manajemen basis data. Berpengalaman membangun dashboard monitoring real-time, sistem reservasi berbasis web, dan dataset spasial terstruktur lintas proyek riset, kesehatan, dan sektor publik.",
    footerToTop: "Kembali ke atas ↑",
    caseStudyBack: "← Semua Proyek",
    caseStudyHighlights: "Fitur & Implementasi Utama",
    caseStudyGallery: "Galeri Antarmuka & Dokumentasi",
    caseStudyNext: "Proyek Berikutnya →",
  },
  en: {
    skipToMain: "Skip to main content",
    navProjects: "Projects",
    navPubs: "Publications",
    navExperience: "Experience",
    navSkills: "Skills",
    navCerts: "Certifications",
    navContact: "Contact",
    navCv: "Latest CV",
    btnThemeLight: "Light",
    btnThemeDark: "Dark",
    btnMotionPause: "Pause Motion",
    btnMotionPlay: "Play Motion",
    heroNow: "Now: open to Data Analyst, Software/Web Developer, Business/System Analyst, or QA roles in Semarang & Jakarta.",
    heroPitchPre: "Arsyad Grant Saputro — building",
    heroPitchEm: "web systems & data analytics",
    heroPitchPost: "for research, healthcare, and public services.",
    heroAvailable: "Semarang, Central Java · Available for Work",
    heroProof: "Presented at iCoMB 2026 Malaysia · Featured on JatengDaily & Kompasiana · Used by RW 08 Sambiroto residents · Cum Laude UNDIP (GPA 3.55)",
    heroFluidHint: "Move cursor or tap background to stir the ink",
    btnProjects: "View Projects",
    btnResume: "View Latest CV",
    aboutBadge: "About",
    aboutText: "I build software that bridges data and the people who use it — from water-quality sensors in fish cages and neighborhood cash ledgers to company ERP workflows. My focus is simple: understand the need properly, get the data clean, and make sure the system actually gets used.",
    methodProofLink: "View project proof ↗",
    secProjectsTitlePre: "Featured",
    secProjectsTitleEm: "Projects",
    secProjectsDesc: "Featured software projects from my latest CV — spanning IoT decision-support systems, neighborhood finance digitalization, clinic scheduling, and ERP.",
    previewZoomHint: "Click image to expand ↗",
    readCaseStudy: "Read Case Study →",
    workArchivePrompt: "Want to explore all 7 projects & technical case studies with category filtering?",
    workArchiveBtn: "Open Project Archive (7)",
    archiveBack: "← Back to Home",
    archiveTitlePre: "Complete Archive",
    archiveTitleEm: "7 Projects",
    archiveDesc: "All software engineering, IoT research, clinic scheduling, ERP, and spatial database projects — filterable by discipline with dedicated case studies.",
    archiveFilterAll: "All (7)",
    archiveFilterWeb: "Full-Stack Web (4)",
    archiveFilterData: "Data, IoT & GIS (3)",
    secPubsTitlePre: "Publications &",
    secPubsTitleEm: "Achievements",
    secPubsDesc: "Applied scientific research presented at an international conference alongside media coverage of community software deployment.",
    secExpTitlePre: "Work",
    secExpTitleEm: "Experience",
    secExpTitlePost: "& Leadership",
    secExpDesc: "Experience across IoT research engineering, healthcare web development, spatial database internships, and student organization leadership.",
    secEducation: "Education",
    eduGpaLabel: "GPA",
    eduThesisLabel: "Thesis",
    eduCourseLabel: "Relevant Coursework",
    secSkillsTitlePre: "Skills &",
    secSkillsTitleEm: "Toolkit",
    secSkillsDesc: "Programming languages, web frameworks, databases, analytics tools, and collaboration skills used in production projects.",
    langLabel: "Languages",
    secCertsTitlePre: "Official",
    secCertsTitleEm: "Certifications",
    secCertsDesc: "11 verified credentials across Data Analytics & Data Science, SQL, Python, Web Development, Cloud Computing, and Database Engineering.",
    certFilterAll: "All (11)",
    certFilterData: "Data & SQL (6)",
    certFilterWeb: "Web, Cloud & Git (5)",
    certViewScan: "View Scan ↗",
    secConnectTitlePre: "Let's discuss or",
    secConnectTitleEm: "work together.",
    secConnectDesc: "Open to opportunities in Data Analysis, Software / Full-Stack Web Development, or project collaborations.",
    copyEmailBtn: "Copy email",
    copiedToast: "Email copied to clipboard!",
    connectPhoneLabel: "Phone / WA",
    connectLocLabel: "Location",
    resumeTabPdf: "PDF Preview",
    resumeTabSummary: "Text Summary",
    resumeOpenTab: "Open PDF",
    resumeDownload: "Download PDF",
    resumeSubtitle: "Bachelor's, Computer Science · Diponegoro University (GPA 3.55 · Cum Laude)",
    resumeSummaryHead: "Professional Summary",
    resumeSummaryText: "Informatics graduate with a strong foundation in data analysis, software and web development, and database management. Proven experience building real-time monitoring dashboards, web-based appointment systems, and structured spatial datasets across research, healthcare, and public-sector projects.",
    footerToTop: "Back to top ↑",
    caseStudyBack: "← All Projects",
    caseStudyHighlights: "Key Features & Engineering",
    caseStudyGallery: "Interface & Field Gallery",
    caseStudyNext: "Next Project →",
  },
} as const;
