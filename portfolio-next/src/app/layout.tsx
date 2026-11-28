import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { InitialLoader } from "@/components/InitialLoader";
import { ResumeModal } from "@/components/ResumeModal";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arsyad Grant Saputro — Software & Data Analyst Portfolio",
  description:
    "Portofolio Arsyad Grant Saputro (S.Kom. Informatika UNDIP, Cum Laude IPK 3.55). Membangun sistem web, analitik data, IoT biomonitoring, dan aplikasi layanan publik.",
  metadataBase: new URL("https://arsyadgs.site"),
  openGraph: {
    title: "Arsyad Grant Saputro — Software & Data Analyst",
    description:
      "Web systems, data analytics, IoT biomonitoring (iCoMB 2026 Malaysia), and civic software.",
    url: "https://arsyadgs.site",
    images: [{ url: "/images/profile.jpg", width: 600, height: 750 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arsyad Grant Saputro — Software & Data Analyst",
    images: ["/images/profile.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0e" },
    { media: "(prefers-color-scheme: light)", color: "#ecebe7" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${bricolage.variable} ${dmSans.variable} ${ibmMono.variable}`}
    >
      <body>
        <PortfolioProvider>
          <InitialLoader />
          {children}
          <ResumeModal />
          <GalleryLightbox />
        </PortfolioProvider>
      </body>
    </html>
  );
}
