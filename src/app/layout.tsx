import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/providers/portfolio-provider";
import { ResumeModal } from "@/components/portfolio/resume-modal";
import { GalleryModal } from "@/components/portfolio/gallery-modal";
import { Toaster } from "@/components/ui/sonner";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arsyadgs.site"),
  title:
    "Arsyad Grant Saputro — Informatics Graduate · Data, Software & Web Developer",
  description:
    "Portofolio Arsyad Grant Saputro, S.Kom. Informatika Universitas Diponegoro (Cum Laude, IPK 3.55). Berpengalaman dalam analisis data, pengembangan web full-stack, sistem ERP, dan basis data spasial.",
  authors: [{ name: "Arsyad Grant Saputro" }],
  alternates: {
    canonical: "https://arsyadgs.site/",
  },
  openGraph: {
    type: "profile",
    url: "https://arsyadgs.site/",
    siteName: "Arsyad Grant Saputro",
    title: "Arsyad Grant Saputro — Data, Software & Web Developer",
    description:
      "Informatics graduate (Cum Laude, GPA 3.55) building data-driven web platforms, real-time IoT dashboards, ERP workflows, and spatial databases.",
    images: [{ url: "https://arsyadgs.site/assets/images/profile.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arsyad Grant Saputro — Data, Software & Web Developer",
    description:
      "Informatics graduate (Cum Laude, GPA 3.55) building data-driven web platforms, real-time IoT dashboards, ERP workflows, and spatial databases.",
    images: ["https://arsyadgs.site/assets/images/profile.jpg"],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230c0c0e' stroke='%23d4af63' stroke-width='3'/%3E%3Ctext x='50%25' y='54%25' text-anchor='middle' dominant-baseline='middle' font-family='serif' font-weight='700' font-size='25' fill='%23f3f2ee'%3EAG%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0e",
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arsyad Grant Saputro",
  url: "https://arsyadgs.site/",
  image: "https://arsyadgs.site/assets/images/profile.jpg",
  jobTitle: "Software & Web Developer, Data Analyst",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Diponegoro",
  },
  email: "mailto:arsyadgrants@gmail.com",
  telephone: "+62-852-9064-7411",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  sameAs: ["https://linkedin.com/in/arsyadgrants", "https://github.com/Syadgs"],
  knowsAbout: [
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
    "MySQL",
    "PostgreSQL",
    "Power BI",
    "ArcGIS",
    "RESTful APIs",
    "ICONIX Process",
    "UML",
  ],
};

const ANTI_FLASH_SCRIPT = `
(function () {
  try {
    var t = localStorage.getItem("portfolio_theme");
    if (t === "light") document.documentElement.setAttribute("data-theme", "light");
    if (localStorage.getItem("portfolio_reduce_motion") === "true") {
      document.documentElement.classList.add("reduce-motion");
    }
    if (
      sessionStorage.getItem("portfolio_welcome_seen") === "1" ||
      localStorage.getItem("portfolio_reduce_motion") === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.documentElement.classList.add("intro-done");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${dmSans.variable} ${bricolage.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_FLASH_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body>
        <PortfolioProvider>
          {children}
          <ResumeModal />
          <GalleryModal />
          <Toaster />
        </PortfolioProvider>
      </body>
    </html>
  );
}
