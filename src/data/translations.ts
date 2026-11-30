export type Lang = "id" | "en";

export const TRANSLATIONS = {
  id: {
    skipToMain: "Lewati ke konten utama",

    // Navigation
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
    btnSoundOn: "Suara",
    btnSoundOff: "Bisu",

    // Hero
    heroNow:
      "Sekarang: terbuka untuk peran Data Analyst, Software/Web Developer, Business/System Analyst, atau QA di Semarang & Jakarta.",
    heroPitchPre: "Arsyad Grant Saputro — membangun",
    heroPitchEm: "sistem web & analitik data",
    heroPitchPost: "untuk riset, kesehatan, dan layanan publik.",
    heroAvailable: "Semarang, Jawa Tengah · Siap Bekerja",
    heroProof:
      "Dipresentasikan di iCoMB 2026 Malaysia · Diliput JatengDaily & Kompasiana · Dipakai warga RW 08 Sambiroto · Cum Laude UNDIP (IPK 3.55)",
    heroFluidHint: "Geser kursor atau klik latar untuk mengaduk tinta",
    btnProjects: "Lihat Proyek",
    btnResume: "Lihat CV Terbaru",
    projLinkRepo: "Lihat GitHub ↗",

    // About / Manifesto
    aboutBadge: "Tentang",
    aboutText:
      "Saya membangun perangkat lunak yang menjembatani data dan orang yang memakainya — dari sensor kualitas air di keramba, buku kas warga RW, sampai alur ERP perusahaan. Fokus saya sederhana: memahami kebutuhan dengan benar, merapikan datanya, lalu memastikan sistemnya benar-benar dipakai.",
    methodStep1Title: "Pahami kebutuhan di lapangan",
    methodStep1Desc:
      "Pemodelan kebutuhan lewat ICONIX Process (10 use cases, SRS, UML) dan wawancara langsung dengan pengguna—mulai dari warga RW 08 hingga pembudidaya ikan.",
    methodStep1Tag: "ICONIX · SRS & UML · Field Survey",
    methodStep2Title: "Rapikan struktur & alur datanya",
    methodStep2Desc:
      "Merancang skema PostgreSQL dengan billing otomatis, mengolah data sensor IoT multi-parameter (DO, pH, suhu, salinitas), hingga standardisasi basis data spasial ArcGIS.",
    methodStep2Tag: "PostgreSQL · IoT Time-Series · ArcGIS",
    methodStep3Title: "Pastikan sistem benar-benar dipakai",
    methodStep3Desc:
      "Validasi black-box testing hingga produksi nyata—dipresentasikan di iCoMB 2026 Malaysia, dipakai pengurus RW 08 Sambiroto, dan digunakan di operasional klinik.",
    methodStep3Tag: "iCoMB 2026 · RW 08 Sambiroto · QA",
    methodProofLink: "Lihat bukti proyek ↗",
    previewZoomHint: "Klik gambar untuk perbesar ↗",

    // Projects
    secProjectsTitlePre: "Proyek",
    secProjectsTitleEm: "Utama",
    secProjectsDesc:
      "Lima proyek perangkat lunak dari CV terbaru — mencakup sistem pendukung keputusan IoT, digitalisasi kas warga, sistem ERP, aplikasi klinik, hingga web portofolio.",

    // Project 1: AquaLife
    aquaBadge1: "Skripsi S1 · Cum Laude",
    aquaBadge2: "Decision Support & EWS",
    aquaSub: "Penilaian Kualitas Air & Early Warning System Akuakultur",
    aquaSummary:
      "Membangun aplikasi web full-stack penilaian kualitas air akuakultur dan Early Warning System (EWS) menggunakan algoritma WSM dan SAW untuk mengevaluasi data sensor IoT multi-parameter. Kebutuhan stakeholder dimodelkan lewat ICONIX Process (10 use cases, SRS, dan diagram UML) serta terintegrasi payment gateway Midtrans untuk akses berlangganan berbasis peran.",
    aquaCtxLabel: "Konteks",
    aquaCtxDesc: "Tugas Akhir S1 · Ce-MEBSA UNDIP · Agu 2025 – Sep 2026",
    aquaFeat1: "Evaluasi data sensor IoT multi-parameter dengan <b>WSM &amp; SAW</b>",
    aquaFeat2: "Early Warning System (EWS) &amp; hak akses berbasis peran",
    aquaFeat3: "Pembayaran langganan terintegrasi <b>Midtrans</b>",
    aquaRoleLabel: "Analisis & QA",
    aquaRoleDesc:
      "<b>ICONIX Process</b> (10 use cases, SRS, diagram UML) serta validasi black-box testing.",
    aquaTab1: "Perhitungan",
    aquaTab2: "Landing",
    aquaTab3: "Admin RBAC",

    // Project 2: RWPay
    rwBadge1: "KKN-T UNDIP · Sambiroto",
    rwBadge2: "Civic Finance",
    rwSub: "Digitalisasi Administrasi Iuran Kas Warga RW 08 Sambiroto",
    rwSummary:
      "Mendigitalisasi administrasi iuran kas warga RW 08 Sambiroto dengan platform web terpusat pengganti buku kas manual. Pembuatan tagihan bulanan berulang dan pelacakan status tunggakan diotomasi langsung di lapisan database PostgreSQL, lengkap dengan dashboard tunggakan real-time dan ekspor laporan keuangan PDF & Excel satu klik.",
    rwCtxLabel: "Konteks",
    rwCtxDesc: "Program KKN-T · Kelurahan Sambiroto, Semarang",
    rwProbLabel: "Masalah",
    rwProbDesc:
      "Pencatatan iuran di buku kertas rawan selisih, sulit dilacak, dan lambat direkap.",
    rwFeat1: "Billing bulanan otomatis &amp; status tunggakan di level database",
    rwFeat2: "Dashboard tunggakan real-time &amp; manajemen data warga",
    rwFeat3: "Ekspor laporan keuangan satu klik ke <b>PDF &amp; Excel</b>",
    rwTab1: "Dashboard",
    rwTab2: "Landing",
    rwTab3: "Laporan PDF",

    // Supporting Projects & Homecare Kalisari
    secSupporting: "Proyek Lainnya & Implementasi Lapangan",
    workArchivePrompt:
      "Ingin menjelajahi seluruh <strong>7 proyek &amp; studi kasus teknis</strong> dengan filter kategori?",
    workArchiveBtn: "Buka Arsip Proyek (7)",
    archiveBack: "← Kembali ke Beranda",
    archiveTitlePre: "Arsip Lengkap",
    archiveTitleEm: "7 Proyek",
    archiveDesc:
      "Seluruh proyek perangkat lunak, riset IoT, sistem klinik, ERP, hingga basis data spasial — lengkap dengan filter disiplin dan galeri antarmuka.",
    archiveFilterAll: "Semua (7)",
    archiveFilterWeb: "Full-Stack Web (4)",
    archiveFilterData: "Data, IoT & GIS (3)",
    essmsSummary:
      "Merancang arsitektur sistem ERP berbasis web dari ujung ke ujung yang mereplikasi alur bisnis inti Order-to-Cash (O2C), Procure-to-Pay (P2P), dan Inventory Management. Dilengkapi autentikasi aman serta Role-Based Access Control (RBAC) dengan NextAuth, otomasi purchase order, pelacakan pembayaran, kontrol stok real-time, dan pembuatan invoice PDF.",
    kalisariBadge1: "Magang · Healthcare",
    kalisariBadge2: "Booking & Klinik",
    kalisariTitle: "Homecare Kalisari",
    kalisariSub: "Sistem Informasi Layanan Kesehatan & Reservasi Pasien",
    kalisariCtxLabel: "Konteks",
    kalisariCtxDesc: "Magang · Klinik Pratama Kalisari Healthcare · Jan – Feb 2025",
    kalisariRoleLabel: "Peran",
    kalisariRoleDesc:
      "<b>Full-Stack Web Developer</b> — validasi slot backend, penomoran antrean otomatis, &amp; dashboard analitik.",
    kalisariFeat1:
      "Validasi ketersediaan slot &amp; penomoran antrean otomatis di backend",
    kalisariFeat2:
      "Dashboard analitik pasien, statistik rating dokter, &amp; manajemen pegawai",
    kalisariFeat3:
      "Pendaftaran pasien baru/lama, layanan <b>Homecare</b>, &amp; integrasi peta lokasi",
    kalisariDesc:
      "Aplikasi web layanan kesehatan dan reservasi janji temu pasien untuk mendigitalkan pendaftaran klinik. Dilengkapi validasi ketersediaan slot di backend, logika penomoran antrean otomatis, dan pelacakan status administrasi untuk memangkas waktu tunggu.",
    kalisariTab1: "Dashboard",
    kalisariTab2: "Beranda",
    kalisariTab3: "Pendaftaran",
    kalisariTab4: "Homecare & Lokasi",
    portfolioTitle: "Personal Developer Portfolio Website",
    portfolioDesc:
      "Merancang dan men-deploy situs portofolio editorial modern dengan Next.js App Router, Tailwind CSS, shadcn/ui, WebGL fluid hero, dan GSAP untuk menampilkan proyek rekayasa perangkat lunak, artefak analisis sistem, keahlian teknis, serta publikasi riset.",
    iotTitle: "Dashboard Monitoring IoT Ce-MEBSA",
    iotDesc:
      "Pengembangan dashboard pemantauan sensor kualitas air keramba Smart Robotic IMTA (live monitoring, grafik analisis, akses multi-user, alarm, GPS tracking) serta pengolahan data deret waktu DO, pH, suhu, kekeruhan, dan salinitas.",
    jeparaTitle: "Basis Data Spasial Dinas Perikanan Jepara",
    jeparaDesc:
      "Pembangunan basis data spasial Kelautan & Perikanan Kabupaten Jepara di ArcGIS — mulai dari survei lapangan ke pembudidaya ikan hingga pembersihan, standardisasi, dan analisis dataset di Excel agar siap dipetakan.",

    // Publications
    secPubsTitlePre: "Publikasi &",
    secPubsTitleEm: "Pencapaian",
    secPubsDesc:
      "Kontribusi riset ilmiah dan implementasi pengabdian masyarakat yang dipresentasikan pada forum internasional serta diliput media.",
    pub1Badge1: "International Conference",
    pub1Badge2: "IoT Smart Biomonitoring",
    pub1Title:
      "Aqualife-EWS-A2SWJ: Smart Biomonitoring & Decision-Support Platform",
    pub1EventSub:
      "International Conference on Marine Biodiversity (iCoMB 2026), Malaysia · September 2026",
    pub1Desc:
      "Turut mengembangkan platform web Early Warning System (EWS) dan Decision Support System (algoritma WSM & SAW) yang terintegrasi dengan sensor IoT smart biomonitoring untuk akuakultur laut berkelanjutan (IMTA). Dipresentasikan pada konferensi internasional iCoMB 2026 di Malaysia.",
    pub1BtnMedia: "Baca Liputan JatengDaily",
    pub1RoleLabel: "Peran",
    pub1RoleVal:
      "<b>Software Co-Developer &amp; Co-Author</b> (Ce-MEBSA UNDIP Research Team)",
    pub1CollabLabel: "Kolaborator",
    pub1CollabVal:
      "Prof. Drs. Sapto P. Putro, M.Si., Ph.D., Satrio Adhy, M.Kom., <b>Arsyad G. Saputro, S.Kom.</b>",

    pub2Badge1: "Media Coverage",
    pub2Badge2: "Community Digitalization",
    pub2Title:
      "Digitalisasi Administrasi & Pembukuan Kas Warga RW 08 Kelurahan Sambiroto (RWPay)",
    pub2EventSub:
      "Kompasiana · Tim 145 KKN-T Universitas Diponegoro · Agustus 2025",
    pub2Desc:
      "Liputan program pengabdian masyarakat mengenai pengembangan dan penerapan website digitalisasi administrasi serta pembukuan iuran kas warga (RWPay) di RW 08 Kelurahan Sambiroto, Semarang — menggantikan buku kas manual dengan sistem terpusat yang transparan.",
    pub2BtnMedia: "Baca Artikel Kompasiana",
    pub2RoleLabel: "Peran",
    pub2RoleVal: "<b>Full-Stack Web Developer</b> (Pengembang Sistem RWPay)",
    pub2LocLabel: "Mitra & Lokasi",
    pub2LocVal: "Pengurus &amp; Warga <b>RW 08 Kelurahan Sambiroto</b>, Semarang",

    // Experience
    secExpTitlePre: "Pengalaman",
    secExpTitleEm: "Kerja",
    secExpTitlePost: "& Organisasi",
    secExpDesc:
      "Rekam jejak di riset IoT, magang pengembangan sistem kesehatan & basis data spasial, serta kepemimpinan organisasi kemahasiswaan.",

    exp0Date: "Jan 2026 – Sep 2026",
    exp0Dur: "Semarang",
    exp0Role: "IoT Research Team Assistant & Web Developer Assistant",
    exp0Org: "CE-MEBSA UNDIP",
    exp0Type: "Riset & Pengembangan",
    exp0Points: [
      "Membantu instalasi sensor kualitas air untuk sistem pemantauan IoT pada riset keramba Smart Robotic IMTA Ce-MEBSA.",
      "Ikut membangun dashboard monitoring berbasis web dengan fitur live monitoring, grafik, tampilan numerik, grafik analisis, akses multi-user, alarm, dan pelacakan GPS.",
      "Mengolah, membersihkan, dan menyusun log data sensor time-series (DO, pH, suhu, kekeruhan, salinitas) menggunakan Microsoft Excel dan spreadsheets menjadi visualisasi data dan grafik tren analitis.",
    ],

    exp1Date: "Jan 2025 – Feb 2025",
    exp1Dur: "Jakarta Timur",
    exp1Role: "Web Developer Intern",
    exp1Org: "Klinik Pratama Kalisari Healthcare",
    exp1Type: "Magang",
    exp1Points: [
      "Mengembangkan website reservasi janji temu (appointment booking) untuk menyederhanakan pendaftaran pasien dan memangkas waktu tunggu klinik.",
      "Berkontribusi pada pengembangan web full-stack guna mendukung fungsionalitas booking layanan kesehatan.",
      "Menggunakan PHP dan MySQL dalam pengembangan dan pengelolaan basis data aplikasi web.",
    ],

    exp2Date: "Jul 2024 – Agu 2024",
    exp2Dur: "Jepara",
    exp2Role: "Spatial Database Developer Intern",
    exp2Org: "Dinas Perikanan Jepara",
    exp2Type: "Magang",
    exp2Points: [
      "Membantu membangun basis data spasial Kelautan & Perikanan Kabupaten Jepara di ArcGIS, menyusun data lapangan ke format terstruktur siap dipetakan.",
      "Melakukan survei lapangan ke berbagai sektor di Kabupaten Jepara untuk menghimpun data sumber dari pembudidaya ikan.",
      "Mengompilasi, membersihkan, dan menganalisis dataset hasil survei menggunakan Microsoft Excel/Spreadsheets untuk standardisasi pelaporan.",
    ],

    exp3Date: "Jan 2023 – Jan 2025",
    exp3Dur: "Semarang · 2 Tahun",
    exp3Role: "Research and Development Staff",
    exp3Org: "HMIF UNDIP (Himpunan Mahasiswa Informatika Diponegoro)",
    exp3Type: "Organisasi",
    exp3Points: [
      "Menjadi pengawas internal dalam program SALITI, memantau serta melaporkan kinerja, kepatuhan SOP, dan capaian KPI 16 pengurus.",
      "Memimpin program outbound dan penguatan kapasitas TAMASYA untuk 90+ pengurus, mengelola operasional acara secara menyeluruh.",
      "Memimpin divisi Liaison Officer pada Annual Informatics Competition, mengoordinasikan komunikasi dan pendampingan 40+ peserta.",
      "Menjalankan survei internal dan evaluasi kinerja untuk mendukung restrukturisasi departemen agar program selaras dengan kebutuhan mahasiswa.",
    ],

    // Education
    secEducation: "Pendidikan",
    eduDate: "Agu 2022 – Sep 2026",
    eduGpaLabel: "IPK",
    eduHonors: "Cum Laude",
    eduDegree: "Bachelor's, Computer Science (S.Kom. Informatika)",
    eduSchool: "Universitas Diponegoro",
    eduThesisLabel: "Skripsi",
    eduThesisDesc:
      "<b>AquaLife</b> — aplikasi untuk menilai kualitas air kawasan budidaya perikanan.",
    eduCourseLabel: "Mata Kuliah Relevan",

    // Skills
    secSkillsTitlePre: "Keahlian &",
    secSkillsTitleEm: "Teknologi",
    secSkillsDesc:
      "Rangkaian bahasa pemrograman, framework, basis data, tools analitik, dan keterampilan kolaborasi yang digunakan dalam pengembangan sistem.",
    skillCat1: "Bahasa & Framework",
    skillDesc1:
      "Fondasi pemrograman backend, frontend, dan pengolahan data di aplikasi web maupun skrip analitik.",
    skillCat2: "Database, Analitik & Tools",
    skillDesc2:
      "Perancangan basis data relasional, analisis & visualisasi data, GIS spasial, serta alur kolaborasi engineering.",
    skillCat3: "Analisis & Rekayasa Sistem",
    skillDesc3:
      "Pemodelan kebutuhan terstruktur sebelum implementasi hingga pengujian menyeluruh.",
    skillCat4: "Soft Skills & Bahasa",
    skillDesc4:
      "Keterampilan komunikasi lintas tim, pengelolaan stakeholder, dan koordinasi proyek.",
    langLabel: "Bahasa",
    lang1: "Indonesia · Native",
    lang2: "English · Professional",

    // Certifications
    secCertsTitlePre: "Sertifikasi",
    secCertsTitleEm: "Resmi",
    secCertsDesc:
      "11 sertifikasi terverifikasi di bidang Data Analytics & Data Science, SQL, Python, Web Development, Cloud Computing, dan Manajemen Basis Data.",
    certDcTitle: "Data Analyst Associate",
    certDcSub:
      "Pengelolaan & pembersihan data menggunakan SQL, eksplorasi data (EDA), pengujian statistik, serta penyusunan insight berbasis data · ID: DAA0017034838195",
    cert0Title: "Assistant Web Developer",
    cert0Sub:
      "Pelatihan nasional pengembangan aplikasi web terstruktur (Digital Talent Scholarship 2026) · ID: 21211988840-11245/DTA/BLSDM.Komdigi/2026",
    cert1Title: "Alibaba Cloud Certified Associate",
    cert1Sub:
      "Arsitektur Cloud Computing: komputasi elastis (ECS), VPC, object storage (OSS), RDS, dan tata kelola keamanan · ID: IACA01241100180382L",
    cert2Title: "Database Programming with SQL Course",
    cert2Sub:
      "Implementasi desain basis data menjadi database fisik menggunakan SQL: query relasional, join, agregasi, dan manipulasi data.",
    cert3Title: "Database Design Course",
    cert3Sub:
      "Analisis skenario bisnis, pemodelan ERD hingga normalisasi skema relasional untuk solusi basis data organisasi.",
    btnDownloadCert: "Unduh Gambar",
    certViewScan: "Lihat Scan ↗",
    certFilterAll: "Semua (11)",
    certFilterData: "Data & SQL (6)",
    certFilterWeb: "Web, Cloud & Git (5)",

    // Connect
    secConnectTitlePre: "Mari berdiskusi atau",
    secConnectTitleEm: "berkolaborasi.",
    secConnectDesc:
      "Terbuka untuk kesempatan kerja di bidang Data Analysis, Software / Full-Stack Web Development, maupun proyek kolaborasi.",
    copyEmailBtn: "Salin email",
    emailCopiedToast: "Email disalin ke clipboard!",
    downloadingCvToast: "Mengunduh CV-Arsyad-Grant-Saputro.pdf...",
    connectPhoneLabel: "Telepon / WA",
    connectLocLabel: "Lokasi",

    // Resume Modal
    resumeTabPdf: "Pratinjau PDF",
    resumeTabSummary: "Ringkasan Teks",
    resumeOpenTab: "Buka PDF",
    resumeDownload: "Unduh PDF",
    resumeSubtitle:
      "Bachelor's, Computer Science · Universitas Diponegoro (GPA 3.55 · Cum Laude)",
    resumeSummaryHead: "Ringkasan Profesional",
    resumeSummaryText:
      "Lulusan Informatika dengan fondasi kuat pada analisis data, pengembangan perangkat lunak dan web, serta manajemen basis data. Berpengalaman membangun dashboard monitoring real-time, sistem reservasi berbasis web, dan dataset spasial terstruktur lintas proyek riset, kesehatan, dan sektor publik.",
    resumeEduHead: "Pendidikan",
    resumeEduDesc:
      "<b>GPA: 3.55 · Cum Laude</b> · Coursework: Software Engineering, Platform-Based Development, Software Testing, Project Management, Software Development Methods, Software Quality Assurance, Machine Learning, Data Management, Data Analytics.<br /><b>Thesis:</b> AquaLife, an application for assessing the water quality of aquaculture areas.",
    resumeExpHead: "Pengalaman Profesional",
    resumeExp0:
      "Instalasi sensor kualitas air IoT Smart Robotic IMTA, pembangunan dashboard monitoring web, serta pembersihan &amp; visualisasi log sensor time-series (DO, pH, suhu, kekeruhan, salinitas) di Excel.",
    resumeExp1:
      "Pengembangan web appointment booking full-stack menggunakan PHP dan MySQL untuk menyederhanakan registrasi pasien.",
    resumeExp2:
      "Survei lapangan pembudidaya ikan, pembangunan basis data spasial di ArcGIS, serta kompilasi &amp; pembersihan dataset survei di Excel.",
    resumeOrgHead: "Pengalaman Organisasi",
    resumeOrg0:
      "Pengawas internal SALITI (KPI &amp; SOP 16 pengurus), ketua TAMASYA (90+ pengurus), koordinator LO Annual Informatics Competition (40+ peserta), serta survei restrukturisasi departemen.",
    resumeProjHead: "Proyek",
    resumeProj0:
      "Laravel · React · MySQL · PHP — DSS kualitas air &amp; EWS (WSM/SAW, ICONIX Process, Midtrans).",
    resumeProj1:
      "Next.js · TypeScript · Tailwind CSS · PostgreSQL — Digitalisasi kas warga RW 08 Sambiroto, billing otomatis, ekspor PDF &amp; Excel.",
    resumeProj2:
      "Next.js · React · TypeScript · PostgreSQL — Sistem ERP end-to-end (O2C, P2P, Inventory, RBAC NextAuth, PDF invoice).",
    resumeProj3:
      "Laravel · React · Tailwind CSS · MySQL — Reservasi layanan klinik, validasi slot backend, &amp; penomoran antrean otomatis.",
    resumeProj4:
      "Next.js · TypeScript · Tailwind CSS · shadcn/ui — Situs portofolio editorial dengan WebGL fluid hero &amp; GSAP.",
    resumeCertsHead: "Sertifikasi (11)",
    resumeCertsList:
      "Alibaba Cloud Certified Associate (2024) · Data Analyst Associate, Data Scientist Associate, SQL Associate, Python Developer Associate, GitHub Foundations (DataCamp 2026) · Assistant Web Developer, Front-End & Back-End Development, Programming Fundamental (Digital Talent Academy 2026) · Database Programming with SQL (Oracle 2024) · Database Design (Oracle 2023).",

    // Footer
    footerCrafted: "Semarang, Jawa Tengah.",
    footerToTop: "Kembali ke atas ↑",
  },

  en: {
    skipToMain: "Skip to main content",

    // Navigation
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
    btnSoundOn: "Sound",
    btnSoundOff: "Muted",

    // Hero
    heroNow:
      "Now: open to Data Analyst, Software/Web Developer, Business/System Analyst, or QA roles in Semarang & Jakarta.",
    heroPitchPre: "Arsyad Grant Saputro — building",
    heroPitchEm: "web systems & data analytics",
    heroPitchPost: "for research, healthcare, and public services.",
    heroAvailable: "Semarang, Central Java · Available for Work",
    heroProof:
      "Presented at iCoMB 2026 Malaysia · Featured on JatengDaily & Kompasiana · Used by RW 08 Sambiroto residents · Cum Laude UNDIP (GPA 3.55)",
    heroFluidHint: "Move cursor or tap background to stir the ink",
    btnProjects: "View Projects",
    btnResume: "View Latest CV",
    projLinkRepo: "View GitHub ↗",

    // About / Manifesto
    aboutBadge: "About",
    aboutText:
      "I build software that bridges data and the people who use it — from water-quality sensors in fish cages and neighborhood cash ledgers to company ERP workflows. My focus is simple: understand the need properly, get the data clean, and make sure the system actually gets used.",
    methodStep1Title: "Understand real field needs",
    methodStep1Desc:
      "Requirements modeling with the ICONIX Process (10 use cases, SRS, UML) paired with direct stakeholder interviews—from RW 08 residents to aquaculture farmers.",
    methodStep1Tag: "ICONIX · SRS & UML · Field Survey",
    methodStep2Title: "Structure & clean the data",
    methodStep2Desc:
      "Designing PostgreSQL schemas with automated billing, processing multi-parameter IoT sensor streams (DO, pH, temp, salinity), and standardizing ArcGIS spatial databases.",
    methodStep2Tag: "PostgreSQL · IoT Time-Series · ArcGIS",
    methodStep3Title: "Ship for real-world adoption",
    methodStep3Desc:
      "Validated through black-box QA into live use—presented at iCoMB 2026 Malaysia, adopted by RW 08 Sambiroto treasurers, and built for real clinic & ERP workflows.",
    methodStep3Tag: "iCoMB 2026 · RW 08 Sambiroto · QA",
    methodProofLink: "View project proof ↗",
    previewZoomHint: "Click image to expand ↗",

    // Projects
    secProjectsTitlePre: "Featured",
    secProjectsTitleEm: "Projects",
    secProjectsDesc:
      "Five software projects from my latest CV — spanning IoT decision-support systems, neighborhood finance digitalization, ERP workflows, clinic scheduling, and web engineering.",

    // Project 1: AquaLife
    aquaBadge1: "Bachelor's Thesis · Cum Laude",
    aquaBadge2: "Decision Support & EWS",
    aquaSub: "Aquaculture Water Quality Assessment & Early Warning System",
    aquaSummary:
      "Engineered a full-stack aquaculture water quality assessment and Early Warning System (EWS) web application, implementing WSM and SAW decision-support algorithms to evaluate multi-parameter IoT sensor data. Modeled stakeholder requirements using the ICONIX Process (10 use cases, SRS, UML diagrams) and integrated the Midtrans payment gateway with role-based subscription access.",
    aquaCtxLabel: "Context",
    aquaCtxDesc: "Undergraduate Thesis · Ce-MEBSA UNDIP · Aug 2025 – Sep 2026",
    aquaFeat1: "Multi-parameter IoT sensor evaluation with <b>WSM &amp; SAW</b>",
    aquaFeat2: "Early Warning System (EWS) &amp; role-based access control",
    aquaFeat3: "Subscription billing integrated with <b>Midtrans</b>",
    aquaRoleLabel: "Analysis & QA",
    aquaRoleDesc:
      "<b>ICONIX Process</b> (10 use cases, SRS, UML diagrams) and black-box validation.",
    aquaTab1: "Calculator",
    aquaTab2: "Landing",
    aquaTab3: "Admin RBAC",

    // Project 2: RWPay
    rwBadge1: "KKN-T UNDIP · Sambiroto",
    rwBadge2: "Civic Finance",
    rwSub: "Digitalized Neighborhood Dues Administration for RW 08 Sambiroto",
    rwSummary:
      "Digitized neighborhood dues (iuran kas) administration for RW 08 Sambiroto by developing a centralized financial web platform to replace manual paper ledgers. Automated recurring monthly bill generation and overdue status tracking directly at the database layer, equipped with real-time arrears dashboards and one-click PDF and Excel financial report exports.",
    rwCtxLabel: "Context",
    rwCtxDesc: "Community Service (KKN-T) · Sambiroto, Semarang",
    rwProbLabel: "Problem",
    rwProbDesc:
      "Manual paper ledgers were error-prone, hard to audit, and slow to reconcile.",
    rwFeat1:
      "Automated monthly billing &amp; overdue tracking at the database layer",
    rwFeat2: "Real-time arrears dashboard &amp; resident dues management",
    rwFeat3: "One-click <b>PDF &amp; Excel</b> financial report exports",
    rwTab1: "Dashboard",
    rwTab2: "Landing",
    rwTab3: "PDF Report",

    // Supporting Projects & Homecare Kalisari
    secSupporting: "Additional Projects & Field Implementations",
    workArchivePrompt:
      "Want to explore all <strong>7 projects &amp; technical case studies</strong> with category filtering?",
    workArchiveBtn: "Open Project Archive (7)",
    archiveBack: "← Back to Home",
    archiveTitlePre: "Complete Archive",
    archiveTitleEm: "7 Projects",
    archiveDesc:
      "All software engineering, IoT research, clinic scheduling, ERP, and spatial database projects — filterable by discipline with interactive UI galleries.",
    archiveFilterAll: "All (7)",
    archiveFilterWeb: "Full-Stack Web (4)",
    archiveFilterData: "Data, IoT & GIS (3)",
    essmsSummary:
      "Architected an end-to-end Enterprise Resource Planning (ERP) web system replicating core Order-to-Cash (O2C), Procure-to-Pay (P2P), and Inventory Management business workflows. Implemented secure authentication and role-based access control (RBAC) with NextAuth, alongside automated purchase order processing, payment tracking, real-time stock control, and PDF invoice generation.",
    kalisariBadge1: "Internship · Healthcare",
    kalisariBadge2: "Clinic & Booking",
    kalisariTitle: "Homecare Kalisari",
    kalisariSub: "Healthcare Service & Patient Appointment Booking System",
    kalisariCtxLabel: "Context",
    kalisariCtxDesc:
      "Internship · Klinik Pratama Kalisari Healthcare · Jan – Feb 2025",
    kalisariRoleLabel: "Role",
    kalisariRoleDesc:
      "<b>Full-Stack Web Developer</b> — backend slot validation, automated queue logic, &amp; analytics dashboard.",
    kalisariFeat1:
      "Backend slot availability validation &amp; automated queue numbering",
    kalisariFeat2:
      "Patient analytics dashboard, doctor rating charts, &amp; staff management",
    kalisariFeat3:
      "New/returning patient registration, <b>Homecare</b> flow, &amp; clinic map integration",
    kalisariDesc:
      "Developed a responsive healthcare service and patient appointment booking web application to digitize clinic registration and service scheduling workflows. Engineered backend slot availability validation, automated queue numbering logic, and administrative status tracking to streamline check-ins.",
    kalisariTab1: "Dashboard",
    kalisariTab2: "Home",
    kalisariTab3: "Registration",
    kalisariTab4: "Homecare & Map",
    portfolioTitle: "Personal Developer Portfolio Website",
    portfolioDesc:
      "Designed and deployed a responsive editorial developer portfolio powered by Next.js App Router, Tailwind CSS, shadcn/ui, WebGL fluid hero, and GSAP to showcase full-stack software engineering projects, system analysis artifacts, technical proficiencies, and research highlights.",
    iotTitle: "Ce-MEBSA IoT Monitoring Dashboard",
    iotDesc:
      "Built the Smart Robotic IMTA water-quality monitoring dashboard (live monitoring, charts, multi-user access, alarms, GPS tracking) and cleaned raw time-series sensor logs (DO, pH, temperature, turbidity, salinity) in Excel.",
    jeparaTitle: "Jepara Fisheries Spatial Database",
    jeparaDesc:
      "Built the Marine & Fisheries spatial database for Jepara Regency in ArcGIS — conducting field surveys with fish farmers and cleaning, standardizing, and analyzing datasets in Excel into map-ready formats.",

    // Publications
    secPubsTitlePre: "Publications &",
    secPubsTitleEm: "Achievements",
    secPubsDesc:
      "Applied scientific research presented at an international conference alongside media coverage of community software deployment.",
    pub1Badge1: "International Conference",
    pub1Badge2: "IoT Smart Biomonitoring",
    pub1Title:
      "Aqualife-EWS-A2SWJ: Smart Biomonitoring & Decision-Support Platform",
    pub1EventSub:
      "International Conference on Marine Biodiversity (iCoMB 2026), Malaysia · September 2026",
    pub1Desc:
      "Co-developed a web-based Early Warning System (EWS) and Decision Support System (WSM & SAW algorithms) integrated with IoT smart biomonitoring sensors for sustainable marine aquaculture (IMTA). Presented at iCoMB 2026 in Malaysia.",
    pub1BtnMedia: "Read JatengDaily Coverage",
    pub1RoleLabel: "Role",
    pub1RoleVal:
      "<b>Software Co-Developer &amp; Co-Author</b> (Ce-MEBSA UNDIP Research Team)",
    pub1CollabLabel: "Collaborators",
    pub1CollabVal:
      "Prof. Drs. Sapto P. Putro, M.Si., Ph.D., Satrio Adhy, M.Kom., <b>Arsyad G. Saputro, S.Kom.</b>",

    pub2Badge1: "Media Coverage",
    pub2Badge2: "Community Digitalization",
    pub2Title:
      "Community Administration & Dues Bookkeeping Digitalization for RW 08 Sambiroto (RWPay)",
    pub2EventSub:
      "Kompasiana · Team 145 KKN-T Diponegoro University · August 2025",
    pub2Desc:
      "Media coverage of the community service initiative deploying RWPay to digitize neighborhood administration and resident dues bookkeeping in RW 08 Sambiroto, Semarang — replacing manual paper ledgers with a centralized system.",
    pub2BtnMedia: "Read Kompasiana Article",
    pub2RoleLabel: "Role",
    pub2RoleVal: "<b>Full-Stack Web Developer</b> (RWPay System Developer)",
    pub2LocLabel: "Partner & Location",
    pub2LocVal: "Committee &amp; Residents of <b>RW 08 Sambiroto</b>, Semarang",

    // Experience
    secExpTitlePre: "Work",
    secExpTitleEm: "Experience",
    secExpTitlePost: "& Leadership",
    secExpDesc:
      "Experience across IoT research engineering, healthcare web development, spatial database internships, and student organization leadership.",

    exp0Date: "Jan 2026 – Sep 2026",
    exp0Dur: "Semarang",
    exp0Role: "IoT Research Team Assistant & Web Developer Assistant",
    exp0Org: "CE-MEBSA UNDIP",
    exp0Type: "Research & Development",
    exp0Points: [
      "Assisted in installing water-quality sensors for the IoT monitoring system in Ce-MEBSA's Smart Robotic IMTA cage research.",
      "Helped build the web-based monitoring dashboard featuring live monitoring, charts, numeric displays, analysis graphs, multi-user access, alarms, and GPS tracking.",
      "Processed, cleaned, and structured raw time-series sensor logs (DO, pH, temperature, turbidity, salinity) using Microsoft Excel and spreadsheets, transforming complex hydrological datasets into actionable data visualizations and analytical trend charts.",
    ],

    exp1Date: "Jan 2025 – Feb 2025",
    exp1Dur: "Jakarta Timur",
    exp1Role: "Web Developer Intern",
    exp1Org: "Klinik Pratama Kalisari Healthcare",
    exp1Type: "Internship",
    exp1Points: [
      "Developed a web-based appointment booking website to simplify patient registration and reduce clinic waiting times.",
      "Contributed to full-stack web development, supporting appointment booking functionality for healthcare services.",
      "Worked with PHP and MySQL to support web application development.",
    ],

    exp2Date: "Jul 2024 – Aug 2024",
    exp2Dur: "Jepara",
    exp2Role: "Spatial Database Developer Intern",
    exp2Org: "Dinas Perikanan Jepara",
    exp2Type: "Internship",
    exp2Points: [
      "Helped build the Marine and Fisheries spatial database of Jepara Regency in ArcGIS, organizing collected data into a structured, map-ready format.",
      "Conducted field surveys across several sectors in Jepara Regency to gather source data from fish farmers.",
      "Compiled, cleaned, and analyzed field survey datasets using Microsoft Excel/Spreadsheets, standardizing raw records into structured formats for reporting.",
    ],

    exp3Date: "Jan 2023 – Jan 2025",
    exp3Dur: "Semarang · 2 Years",
    exp3Role: "Research and Development Staff",
    exp3Org: "HMIF UNDIP (Himpunan Mahasiswa Informatika Diponegoro)",
    exp3Type: "Organization",
    exp3Points: [
      "Served as internal supervisor under SALITI program, monitoring and reporting performance, SOP compliance, and KPI progress of 16 board members.",
      "Led TAMASYA outbound and capacity-building program for 90+ board members, managing end-to-end event operations.",
      "Led Liaison Officer division for Annual Informatics Competition, coordinating 40+ participant communications and assistance.",
      "Executed internal surveys and performance assessments to support departmental restructuring and align initiatives with student needs.",
    ],

    // Education
    secEducation: "Education",
    eduDate: "Aug 2022 – Sep 2026",
    eduGpaLabel: "GPA",
    eduHonors: "Cum Laude",
    eduDegree: "Bachelor's, Computer Science",
    eduSchool: "Diponegoro University",
    eduThesisLabel: "Thesis",
    eduThesisDesc:
      "<b>AquaLife</b> — an application for assessing the water quality of aquaculture areas.",
    eduCourseLabel: "Relevant Coursework",

    // Skills
    secSkillsTitlePre: "Skills &",
    secSkillsTitleEm: "Toolkit",
    secSkillsDesc:
      "Programming languages, web frameworks, databases, analytics tools, and collaboration skills used in production projects.",
    skillCat1: "Languages & Frameworks",
    skillDesc1:
      "Backend, frontend, and data scripting stack across web applications and analytical workflows.",
    skillCat2: "Databases, Analytics & Tools",
    skillDesc2:
      "Relational schema design, BI & spreadsheet analysis, spatial GIS mapping, and engineering workflow tools.",
    skillCat3: "System Design & Methods",
    skillDesc3:
      "Structured requirement modeling prior to implementation through measurable validation.",
    skillCat4: "Soft Skills & Languages",
    skillDesc4:
      "Cross-functional communication, stakeholder management, and project coordination.",
    langLabel: "Languages",
    lang1: "Indonesian · Native",
    lang2: "English · Professional",

    // Certifications
    secCertsTitlePre: "Official",
    secCertsTitleEm: "Certifications",
    secCertsDesc:
      "11 verified credentials across Data Analytics & Data Science, SQL, Python, Web Development, Cloud Computing, and Database Engineering.",
    certDcTitle: "Data Analyst Associate",
    certDcSub:
      "Data management & cleaning with SQL, exploratory data analysis (EDA), statistical experimentation, and insight reporting · ID: DAA0017034838195",
    cert0Title: "Assistant Web Developer",
    cert0Sub:
      "National structured web application development training (Digital Talent Scholarship 2026) · ID: 21211988840-11245/DTA/BLSDM.Komdigi/2026",
    cert1Title: "Alibaba Cloud Certified Associate",
    cert1Sub:
      "Cloud computing architecture: elastic compute (ECS), VPC, object storage (OSS), cloud databases (RDS), and security governance · ID: IACA01241100180382L",
    cert2Title: "Database Programming with SQL Course",
    cert2Sub:
      "Implementing relational designs into physical databases using SQL queries, joins, aggregations, and data manipulation.",
    cert3Title: "Database Design Course",
    cert3Sub:
      "Analyzing business scenarios and building normalized ERD data models for organizational database solutions.",
    btnDownloadCert: "Download Image",
    certViewScan: "View Scan ↗",
    certFilterAll: "All (11)",
    certFilterData: "Data & SQL (6)",
    certFilterWeb: "Web, Cloud & Git (5)",

    // Connect
    secConnectTitlePre: "Let's discuss or",
    secConnectTitleEm: "work together.",
    secConnectDesc:
      "Open to opportunities in Data Analysis, Software / Full-Stack Web Development, or project collaborations.",
    copyEmailBtn: "Copy email",
    emailCopiedToast: "Email copied to clipboard!",
    downloadingCvToast: "Downloading CV-Arsyad-Grant-Saputro.pdf...",
    connectPhoneLabel: "Phone / WA",
    connectLocLabel: "Location",

    // Resume Modal
    resumeTabPdf: "PDF Preview",
    resumeTabSummary: "Text Summary",
    resumeOpenTab: "Open PDF",
    resumeDownload: "Download PDF",
    resumeSubtitle:
      "Bachelor's, Computer Science · Diponegoro University (GPA 3.55 · Cum Laude)",
    resumeSummaryHead: "Professional Summary",
    resumeSummaryText:
      "Informatics graduate with a strong foundation in data analysis, software and web development, and database management. Proven experience building real-time monitoring dashboards, web-based appointment systems, and structured spatial datasets across research, healthcare, and public-sector projects.",
    resumeEduHead: "Education",
    resumeEduDesc:
      "<b>GPA: 3.55 · Cum Laude</b> · Relevant Coursework: Software Engineering, Platform-Based Development, Software Testing, Project Management, Software Development Methods, Software Quality Assurance, Machine Learning, Data Management, Data Analytics.<br /><b>Undergraduate Thesis:</b> AquaLife, an application for assessing the water quality of aquaculture areas.",
    resumeExpHead: "Professional Experience",
    resumeExp0:
      "Installed IoT water-quality sensors for Smart Robotic IMTA cage research, helped build the web monitoring dashboard, and cleaned &amp; visualized time-series sensor logs (DO, pH, temperature, turbidity, salinity) in Excel.",
    resumeExp1:
      "Developed a full-stack web appointment booking system using PHP and MySQL to streamline clinic patient registration.",
    resumeExp2:
      "Conducted field surveys with fish farmers, built the Jepara spatial database in ArcGIS, and compiled &amp; standardized survey datasets in Excel.",
    resumeOrgHead: "Organizational Experience",
    resumeOrg0:
      "Internal supervisor for SALITI (KPI &amp; SOP tracking across 16 board members), chair of TAMASYA (90+ members), Liaison Officer lead for Annual Informatics Competition (40+ participants), and departmental restructuring surveys.",
    resumeProjHead: "Projects",
    resumeProj0:
      "Laravel · React · MySQL · PHP — Water quality DSS &amp; EWS (WSM/SAW, ICONIX Process, Midtrans).",
    resumeProj1:
      "Next.js · TypeScript · Tailwind CSS · PostgreSQL — RW 08 Sambiroto dues digitalization, automated billing, PDF &amp; Excel exports.",
    resumeProj2:
      "Next.js · React · TypeScript · PostgreSQL — End-to-end ERP system (O2C, P2P, Inventory, NextAuth RBAC, PDF invoices).",
    resumeProj3:
      "Laravel · React · Tailwind CSS · MySQL — Clinic appointment booking, backend slot validation, &amp; automated queue numbering.",
    resumeProj4:
      "Next.js · TypeScript · Tailwind CSS · shadcn/ui — Editorial developer portfolio with WebGL fluid hero &amp; GSAP.",
    resumeCertsHead: "Certifications (11)",
    resumeCertsList:
      "Alibaba Cloud Certified Associate (2024) · Data Analyst Associate, Data Scientist Associate, SQL Associate, Python Developer Associate, GitHub Foundations (DataCamp 2026) · Assistant Web Developer, Front-End & Back-End Development, Programming Fundamental (Digital Talent Academy 2026) · Database Programming with SQL (Oracle 2024) · Database Design (Oracle 2023).",

    // Footer
    footerCrafted: "Semarang, Central Java.",
    footerToTop: "Back to top ↑",
  },
} as const;

export type TranslationDict = {
  [K in keyof (typeof TRANSLATIONS)["id"]]: (typeof TRANSLATIONS)["id"][K] extends readonly string[]
    ? readonly string[]
    : string;
};
