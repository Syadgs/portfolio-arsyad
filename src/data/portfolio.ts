import type { Lang } from "./translations";

export interface GalleryItem {
  src: string;
  title: string;
  fit?: "cover" | "contain";
  tabLabel?: Record<Lang, string>;
}

export interface FeaturedProject {
  id: string;
  indexLabel: string;
  title: string;
  category: "web" | "data";
  badges: [string, string];
  subtitleKey: "aquaSub" | "rwSub" | "kalisariSub";
  summaryKey: "aquaSummary" | "rwSummary" | "kalisariDesc";
  facts: Array<{
    labelKey:
      | "aquaCtxLabel"
      | "aquaRoleLabel"
      | "rwCtxLabel"
      | "rwProbLabel"
      | "kalisariCtxLabel"
      | "kalisariRoleLabel";
    descKey:
      | "aquaCtxDesc"
      | "aquaRoleDesc"
      | "rwCtxDesc"
      | "rwProbDesc"
      | "kalisariCtxDesc"
      | "kalisariRoleDesc";
  }>;
  chips: string[];
  link: {
    href: string;
    labelKey: "pub1BtnMedia" | "pub2BtnMedia" | "projLinkRepo";
  };
  features: Array<
    | "aquaFeat1"
    | "aquaFeat2"
    | "aquaFeat3"
    | "rwFeat1"
    | "rwFeat2"
    | "rwFeat3"
    | "kalisariFeat1"
    | "kalisariFeat2"
    | "kalisariFeat3"
  >;
  shots: GalleryItem[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "project-aqualife",
    indexLabel: "01 / AQUALIFE",
    title: "AquaLife",
    category: "data",
    badges: ["aquaBadge1", "aquaBadge2"],
    subtitleKey: "aquaSub",
    summaryKey: "aquaSummary",
    facts: [
      { labelKey: "aquaCtxLabel", descKey: "aquaCtxDesc" },
      { labelKey: "aquaRoleLabel", descKey: "aquaRoleDesc" },
    ],
    chips: ["Laravel", "React", "MySQL", "PHP", "Midtrans"],
    link: {
      href: "https://jatengdaily.com/2026/undip-perkuat-riset-akuakultur-berkelanjutan-prof-sapto-paparkan-smart-biomonitoring-di-icomb-2026/",
      labelKey: "pub1BtnMedia",
    },
    features: ["aquaFeat1", "aquaFeat2", "aquaFeat3"],
    shots: [
      {
        src: "/assets/images/projects/aqualife-calc.png",
        title: "AquaLife — Hitung Kualitas Air (WSM)",
        fit: "cover",
        tabLabel: { id: "Perhitungan", en: "Calculator" },
      },
      {
        src: "/assets/images/projects/aqualife-landing.jpg",
        title: "AquaLife — Halaman Utama & Keramba IMTA",
        fit: "cover",
        tabLabel: { id: "Landing", en: "Landing" },
      },
      {
        src: "/assets/images/projects/aqualife-admin.png",
        title: "AquaLife — Kelola Pengguna & RBAC",
        fit: "cover",
        tabLabel: { id: "Admin RBAC", en: "Admin RBAC" },
      },
    ],
  },
  {
    id: "project-rwpay",
    indexLabel: "02 / RWPAY",
    title: "RWPay",
    category: "web",
    badges: ["rwBadge1", "rwBadge2"],
    subtitleKey: "rwSub",
    summaryKey: "rwSummary",
    facts: [
      { labelKey: "rwCtxLabel", descKey: "rwCtxDesc" },
      { labelKey: "rwProbLabel", descKey: "rwProbDesc" },
    ],
    chips: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    link: {
      href: "https://www.kompasiana.com/dhanisajuliaputri/6898ba4634777c30ee16a595/tim-145-kkn-t-undip-2025-hadirkan-website-untuk-digitalisasi-administrasi-di-rw-08-kelurahan-sambiroto",
      labelKey: "pub2BtnMedia",
    },
    features: ["rwFeat1", "rwFeat2", "rwFeat3"],
    shots: [
      {
        src: "/assets/images/projects/rwpay-dashboard.png",
        title: "RWPay — Dashboard Ringkasan Kas & Tunggakan",
        fit: "cover",
        tabLabel: { id: "Dashboard", en: "Dashboard" },
      },
      {
        src: "/assets/images/projects/rwpay-landing.png",
        title: "RWPay — Halaman Utama RW 08 Sambiroto",
        fit: "cover",
        tabLabel: { id: "Landing", en: "Landing" },
      },
      {
        src: "/assets/images/projects/rwpay-report.png",
        title: "RWPay — Ekspor Laporan Keuangan Bulanan",
        fit: "contain",
        tabLabel: { id: "Laporan PDF", en: "PDF Report" },
      },
    ],
  },
  {
    id: "project-kalisari",
    indexLabel: "03 / KALISARI HEALTHCARE",
    title: "Homecare Kalisari",
    category: "web",
    badges: ["kalisariBadge1", "kalisariBadge2"],
    subtitleKey: "kalisariSub",
    summaryKey: "kalisariDesc",
    facts: [
      { labelKey: "kalisariCtxLabel", descKey: "kalisariCtxDesc" },
      { labelKey: "kalisariRoleLabel", descKey: "kalisariRoleDesc" },
    ],
    chips: ["PHP", "Laravel", "React", "Tailwind CSS", "MySQL"],
    link: {
      href: "https://github.com/Syadgs",
      labelKey: "projLinkRepo",
    },
    features: ["kalisariFeat1", "kalisariFeat2", "kalisariFeat3"],
    shots: [
      {
        src: "/assets/images/projects/kalisari-dashboard.png",
        title: "Klinik Kalisari — Dashboard Analitik & Rating Dokter",
        fit: "cover",
        tabLabel: { id: "Dashboard", en: "Dashboard" },
      },
      {
        src: "/assets/images/projects/kalisari-landing.png",
        title: "Klinik Kalisari — Beranda & Daftar Layanan",
        fit: "cover",
        tabLabel: { id: "Beranda", en: "Home" },
      },
      {
        src: "/assets/images/projects/kalisari-regist.png",
        title: "Klinik Kalisari — Formulir Pendaftaran Pasien Baru",
        fit: "contain",
        tabLabel: { id: "Pendaftaran", en: "Registration" },
      },
      {
        src: "/assets/images/projects/kalisari-location.png",
        title: "Klinik Kalisari — Layanan Homecare & Lokasi Peta",
        fit: "contain",
        tabLabel: { id: "Homecare & Lokasi", en: "Homecare & Map" },
      },
    ],
  },
];

export interface SupportingProject {
  id: string;
  indexLabel: string;
  badge: string;
  archiveBadge: string;
  category: "web" | "data";
  title?: string;
  titleKey?: "portfolioTitle" | "iotTitle" | "jeparaTitle";
  summaryKey: "essmsSummary" | "portfolioDesc" | "iotDesc" | "jeparaDesc";
  chips: string[];
  linkHref?: string;
  isInternalHome?: boolean;
  shot?: GalleryItem;
}

export const SUPPORTING_PROJECTS: SupportingProject[] = [
  {
    id: "project-essms",
    indexLabel: "04 / ESSMS_SE",
    badge: "04 · ERP System",
    archiveBadge: "Enterprise ERP · O2C & P2P",
    category: "web",
    title: "ESSMS_SE",
    summaryKey: "essmsSummary",
    chips: ["Next.js", "React", "TypeScript", "PostgreSQL", "NextAuth"],
    linkHref: "https://github.com/Syadgs",
  },
  {
    id: "project-portfolio-web",
    indexLabel: "05 / PORTFOLIO WEB",
    badge: "05 · Next.js & WebGL",
    archiveBadge: "Next.js · shadcn/ui · WebGL",
    category: "web",
    titleKey: "portfolioTitle",
    summaryKey: "portfolioDesc",
    chips: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "WebGL"],
    isInternalHome: true,
  },
  {
    id: "project-iot-dashboard",
    indexLabel: "06 / CE-MEBSA IOT",
    badge: "Research · IoT",
    archiveBadge: "Research · IoT Sensors",
    category: "data",
    titleKey: "iotTitle",
    summaryKey: "iotDesc",
    chips: ["IoT Sensors", "Time-Series Excel", "GPS Tracking"],
    shot: {
      src: "/assets/images/experience/cemebsa-2.jpg?v=4",
      title: "CE-MEBSA UNDIP — Dashboard Monitoring Smart Biomonitoring",
      fit: "cover",
    },
  },
  {
    id: "project-jepara",
    indexLabel: "07 / JEPARA GIS",
    badge: "GIS · Public Sector",
    archiveBadge: "GIS · Public Sector",
    category: "data",
    titleKey: "jeparaTitle",
    summaryKey: "jeparaDesc",
    chips: ["ArcGIS", "Spatial Database", "Data Cleaning"],
  },
];

export interface ExperienceItem {
  id: string;
  dateKey: "exp0Date" | "exp1Date" | "exp2Date" | "exp3Date";
  durKey: "exp0Dur" | "exp1Dur" | "exp2Dur" | "exp3Dur";
  roleKey: "exp0Role" | "exp1Role" | "exp2Role" | "exp3Role";
  orgKey: "exp0Org" | "exp1Org" | "exp2Org" | "exp3Org";
  typeKey: "exp0Type" | "exp1Type" | "exp2Type" | "exp3Type";
  pointsKey: "exp0Points" | "exp1Points" | "exp2Points" | "exp3Points";
  chips: string[];
  layout: "quad" | "trio";
  photos: Array<{
    src: string;
    alt: string;
    title: string;
    objectPosition: string;
  }>;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-cemebsa",
    dateKey: "exp0Date",
    durKey: "exp0Dur",
    roleKey: "exp0Role",
    orgKey: "exp0Org",
    typeKey: "exp0Type",
    pointsKey: "exp0Points",
    chips: ["IoT Monitoring", "Web Dashboard", "Time-Series Excel", "GPS Tracking"],
    layout: "quad",
    photos: [
      {
        src: "/assets/images/experience/cemebsa.jpg?v=3",
        alt: "Instalasi Sensor Kualitas Air IoT — CE-MEBSA UNDIP",
        title: "CE-MEBSA UNDIP — Instalasi Sensor Kualitas Air IoT",
        objectPosition: "center 60%",
      },
      {
        src: "/assets/images/experience/cemebsa-2.jpg?v=4",
        alt: "Dashboard Monitoring IoT — CE-MEBSA UNDIP",
        title: "CE-MEBSA UNDIP — Dashboard Monitoring Smart Biomonitoring",
        objectPosition: "center top",
      },
      {
        src: "/assets/images/experience/cemebsa-3.webp?v=3",
        alt: "Dokumentasi Riset Lapangan CE-MEBSA UNDIP 1",
        title: "CE-MEBSA UNDIP — Dokumentasi Riset Lapangan 1",
        objectPosition: "center 45%",
      },
      {
        src: "/assets/images/experience/cemebsa-4.webp?v=3",
        alt: "Dokumentasi Riset Lapangan CE-MEBSA UNDIP 2",
        title: "CE-MEBSA UNDIP — Dokumentasi Riset Lapangan 2",
        objectPosition: "center 45%",
      },
    ],
  },
  {
    id: "exp-kalisari",
    dateKey: "exp1Date",
    durKey: "exp1Dur",
    roleKey: "exp1Role",
    orgKey: "exp1Org",
    typeKey: "exp1Type",
    pointsKey: "exp1Points",
    chips: ["PHP", "MySQL", "Full-Stack Web", "Booking System"],
    layout: "trio",
    photos: [
      {
        src: "/assets/images/experience/kalisari-2.jpg?v=3",
        alt: "Dokumentasi Magang Klinik Pratama Kalisari Healthcare 1",
        title: "Klinik Pratama Kalisari Healthcare — Dokumentasi 1",
        objectPosition: "center 55%",
      },
      {
        src: "/assets/images/experience/kalisari.jpg?v=3",
        alt: "Dokumentasi Magang Klinik Pratama Kalisari Healthcare 2",
        title: "Klinik Pratama Kalisari Healthcare — Dokumentasi 2",
        objectPosition: "center 45%",
      },
      {
        src: "/assets/images/experience/kalisari-3.webp?v=3",
        alt: "Dokumentasi Magang Klinik Pratama Kalisari Healthcare 3",
        title: "Klinik Pratama Kalisari Healthcare — Dokumentasi 3",
        objectPosition: "center 45%",
      },
    ],
  },
  {
    id: "exp-jepara",
    dateKey: "exp2Date",
    durKey: "exp2Dur",
    roleKey: "exp2Role",
    orgKey: "exp2Org",
    typeKey: "exp2Type",
    pointsKey: "exp2Points",
    chips: ["ArcGIS", "Spatial Database", "Excel / Data Cleaning", "Field Survey"],
    layout: "trio",
    photos: [
      {
        src: "/assets/images/experience/jepara.jpg?v=3",
        alt: "Dokumentasi Magang Dinas Perikanan Jepara 1",
        title: "Dinas Perikanan Jepara — Dokumentasi 1",
        objectPosition: "center 45%",
      },
      {
        src: "/assets/images/experience/jepara-2.webp?v=3",
        alt: "Dokumentasi Magang Dinas Perikanan Jepara 2",
        title: "Dinas Perikanan Jepara — Dokumentasi 2",
        objectPosition: "center 45%",
      },
      {
        src: "/assets/images/experience/jepara-3.jpeg?v=3",
        alt: "Dokumentasi Magang Dinas Perikanan Jepara 3",
        title: "Dinas Perikanan Jepara — Dokumentasi 3",
        objectPosition: "center 45%",
      },
    ],
  },
  {
    id: "exp-hmif",
    dateKey: "exp3Date",
    durKey: "exp3Dur",
    roleKey: "exp3Role",
    orgKey: "exp3Org",
    typeKey: "exp3Type",
    pointsKey: "exp3Points",
    chips: ["KPI & SOP Monitoring", "Event Operations", "Stakeholder Coordination"],
    layout: "trio",
    photos: [
      {
        src: "/assets/images/experience/hmif.jpg?v=3",
        alt: "Dokumentasi HMIF Universitas Diponegoro 1",
        title: "HMIF UNDIP — Dokumentasi 1",
        objectPosition: "center 48%",
      },
      {
        src: "/assets/images/experience/hmif-2.jpeg?v=3",
        alt: "Dokumentasi HMIF Universitas Diponegoro 2",
        title: "HMIF UNDIP — Dokumentasi 2",
        objectPosition: "center 45%",
      },
      {
        src: "/assets/images/experience/hmif-3.jpeg?v=3",
        alt: "Dokumentasi HMIF Universitas Diponegoro 3",
        title: "HMIF UNDIP — Dokumentasi 3",
        objectPosition: "center 45%",
      },
    ],
  },
];

export interface CertificationItem {
  id: string;
  category: "data" | "web";
  title?: string;
  titleKey?: "certDcTitle" | "cert0Title" | "cert1Title" | "cert2Title" | "cert3Title";
  subKey?: "certDcSub" | "cert0Sub" | "cert1Sub" | "cert2Sub" | "cert3Sub";
  issuer: string;
  year: string;
  scanSrc?: string;
  scanTitle?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-dc-analyst",
    category: "data",
    titleKey: "certDcTitle",
    subKey: "certDcSub",
    issuer: "DataCamp",
    year: "2026",
    scanSrc: "/assets/images/certs/datacamp-associate-data-analyst.png",
    scanTitle: "Data Analyst Associate — DataCamp (ID: DAA0017034838195)",
  },
  {
    id: "cert-dc-scientist",
    category: "data",
    title: "Data Scientist Associate",
    issuer: "DataCamp",
    year: "2026",
  },
  {
    id: "cert-dc-sql",
    category: "data",
    title: "SQL Associate",
    issuer: "DataCamp",
    year: "2026",
  },
  {
    id: "cert-dc-python",
    category: "data",
    title: "Python Developer Associate",
    issuer: "DataCamp",
    year: "2026",
  },
  {
    id: "cert-dc-github",
    category: "web",
    title: "GitHub Foundations",
    issuer: "DataCamp",
    year: "2026",
  },
  {
    id: "cert-komdigi",
    category: "web",
    titleKey: "cert0Title",
    subKey: "cert0Sub",
    issuer: "Digital Talent Academy",
    year: "2026",
    scanSrc: "/assets/images/certs/komdigi-dta-web-dev.jpg",
    scanTitle: "Assistant Web Developer — Digital Talent Academy (KOMDIGI)",
  },
  {
    id: "cert-dta-fe-be",
    category: "web",
    title: "Front-End & Back-End Development",
    issuer: "Digital Talent Academy",
    year: "2026",
  },
  {
    id: "cert-dta-prog",
    category: "web",
    title: "Programming Fundamental",
    issuer: "Digital Talent Academy",
    year: "2026",
  },
  {
    id: "cert-alibaba",
    category: "web",
    titleKey: "cert1Title",
    subKey: "cert1Sub",
    issuer: "Alibaba Cloud",
    year: "2024",
    scanSrc: "/assets/images/certs/alibaba-cloud-aca.jpg",
    scanTitle: "Alibaba Cloud Certified Associate (ACA)",
  },
  {
    id: "cert-oracle-sql",
    category: "data",
    titleKey: "cert2Title",
    subKey: "cert2Sub",
    issuer: "Oracle Academy",
    year: "2024",
    scanSrc: "/assets/images/certs/oracle-database-sql.png",
    scanTitle: "Database Programming with SQL Course — Oracle Academy",
  },
  {
    id: "cert-oracle-design",
    category: "data",
    titleKey: "cert3Title",
    subKey: "cert3Sub",
    issuer: "Oracle Academy",
    year: "2023",
    scanSrc: "/assets/images/certs/oracle-database-design.png",
    scanTitle: "Database Design Course — Oracle Academy",
  },
];

export const KINETIC_ITEMS = [
  "PYTHON",
  "SQL & POSTGRESQL",
  "LARAVEL & REACT",
  "NEXT.JS & TYPESCRIPT",
  "POWER BI & ARCGIS",
  "ICOMB 2026 MALAYSIA",
  "CUM LAUDE UNDIP · GPA 3.55",
];

export const COURSEWORK = [
  "Software Engineering",
  "Platform-Based Development",
  "Software Testing",
  "Project Management",
  "Software Development Methods",
  "Software Quality Assurance",
  "Machine Learning",
  "Data Management",
  "Data Analytics",
];

export const SKILL_GROUPS = {
  languages: [
    "Python",
    "SQL",
    "JavaScript",
    "TypeScript",
    "PHP",
    "Java",
    "C/C++",
    "React",
    "Next.js",
    "Laravel",
    "Node.js",
    "Tailwind CSS",
    "RESTful APIs",
  ],
  databases: [
    "MySQL",
    "PostgreSQL",
    "Power BI",
    "ArcGIS",
    "Excel / Sheets",
    "Git",
    "Postman",
    "Jira",
    "Figma",
  ],
  systems: [
    "ICONIX Process",
    "SRS & UML Modeling",
    "WSM & SAW Decision Support",
    "RBAC & NextAuth",
    "ERP Workflows (O2C / P2P)",
    "Black-Box Testing & QA",
    "Midtrans Integration",
  ],
  soft: [
    "Analytical Thinking",
    "Problem-Solving",
    "Cross-Functional Collaboration",
    "Effective Communication",
    "Stakeholder Management",
    "Time Management",
    "Attention to Detail",
    "Adaptability",
    "Agile Teamwork",
    "Project Coordination",
  ],
};
