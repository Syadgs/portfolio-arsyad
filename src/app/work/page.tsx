import type { Metadata } from "next";
import { WorkArchiveClient } from "@/components/portfolio/work-archive-client";

export const metadata: Metadata = {
  title: "Arsip Proyek — Arsyad Grant Saputro",
  description:
    "Arsip lengkap 7 proyek rekayasa perangkat lunak, analitik data, IoT biomonitoring, sistem ERP, aplikasi klinik, dan GIS oleh Arsyad Grant Saputro.",
};

export default function WorkPage() {
  return <WorkArchiveClient />;
}
