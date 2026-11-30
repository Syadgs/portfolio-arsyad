"use client";

import { ExternalLink, Download } from "lucide-react";
import { toast } from "sonner";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export function ResumeModal() {
  const { resumeOpen, setResumeOpen, t } = usePortfolio();

  return (
    <Dialog open={resumeOpen} onOpenChange={setResumeOpen}>
      <DialogContent className="flex flex-col p-0 gap-0 max-h-[92dvh] w-[min(96vw,1040px)]">
        <Tabs defaultValue="pdf" className="flex flex-col flex-1 min-h-0">
          <DialogHeader className="pr-14">
            <DialogTitle className="section-badge resume-modal__badge">
              CV Terbaru · Arsyad Grant Saputro
            </DialogTitle>
            <div className="flex flex-wrap items-center gap-2">
              <TabsList>
                <TabsTrigger value="pdf">{t.resumeTabPdf}</TabsTrigger>
                <TabsTrigger value="summary">{t.resumeTabSummary}</TabsTrigger>
              </TabsList>

              <Button variant="ghost" size="sm" asChild>
                <a
                  href="/assets/docs/CV-Arsyad-Grant-Saputro.pdf?v=202611"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-3.5" />
                  <span>{t.resumeOpenTab}</span>
                </a>
              </Button>

              <Button
                size="sm"
                asChild
                onClick={() => toast.success(t.downloadingCvToast)}
              >
                <a
                  href="/assets/docs/CV-Arsyad-Grant-Saputro.pdf?v=202611"
                  download="CV-Arsyad-Grant-Saputro.pdf"
                >
                  <Download className="size-3.5" />
                  <span>{t.resumeDownload}</span>
                </a>
              </Button>
            </div>
          </DialogHeader>

          <TabsContent value="pdf" className="m-0 flex-1 min-h-0">
            <iframe
              className="w-full h-[76dvh] border-0 bg-[var(--bg)]"
              src="/assets/docs/CV-Arsyad-Grant-Saputro.pdf?v=202611#view=FitH"
              title="CV Arsyad Grant Saputro (PDF)"
              loading="lazy"
            />
          </TabsContent>

          <TabsContent
            value="summary"
            className="m-0 overflow-y-auto max-h-[76dvh] p-6 sm:p-8"
          >
            <h3 className="resume-title">Arsyad Grant Saputro</h3>
            <div className="resume-subtitle">{t.resumeSubtitle}</div>
            <div className="resume-contact">
              <a href="mailto:arsyadgrants@gmail.com">arsyadgrants@gmail.com</a>
              <a href="tel:+6285290647411">+62 852 9064 7411</a>
              <span>Semarang, Jawa Tengah</span>
              <a href="https://arsyadgs.site" target="_blank" rel="noopener noreferrer">
                arsyadgs.site
              </a>
              <a
                href="https://linkedin.com/in/arsyadgrants"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/arsyadgrants
              </a>
              <a
                href="https://github.com/Syadgs"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Syadgs
              </a>
            </div>

            <div className="resume-sec">
              <h4>{t.resumeSummaryHead}</h4>
              <p className="text-[13.5px] leading-relaxed text-[var(--fg-soft)]">
                {t.resumeSummaryText}
              </p>
            </div>

            <div className="resume-sec">
              <h4>{t.resumeEduHead}</h4>
              <div className="resume-item">
                <strong>Bachelor&apos;s, Computer Science — Diponegoro University</strong>
                <time>Aug 2022 – Sep 2026</time>
                <span dangerouslySetInnerHTML={{ __html: t.resumeEduDesc }} />
              </div>
            </div>

            <div className="resume-sec">
              <h4>{t.resumeExpHead}</h4>
              <div className="resume-item">
                <strong>IoT Research Team Assistant &amp; Web Developer Assistant — CE-MEBSA UNDIP</strong>
                <time>Jan 2026 – Sep 2026 · Semarang</time>
                <span dangerouslySetInnerHTML={{ __html: t.resumeExp0 }} />
              </div>
              <div className="resume-item">
                <strong>Web Developer Intern — Klinik Pratama Kalisari Healthcare</strong>
                <time>Jan 2025 – Feb 2025 · Jakarta Timur</time>
                <span dangerouslySetInnerHTML={{ __html: t.resumeExp1 }} />
              </div>
              <div className="resume-item">
                <strong>Spatial Database Developer Intern — Dinas Perikanan Jepara</strong>
                <time>Jul 2024 – Aug 2024 · Jepara</time>
                <span dangerouslySetInnerHTML={{ __html: t.resumeExp2 }} />
              </div>
            </div>

            <div className="resume-sec">
              <h4>{t.resumeOrgHead}</h4>
              <div className="resume-item">
                <strong>Research and Development Staff — HMIF UNDIP</strong>
                <time>Jan 2023 – Jan 2025 · Semarang</time>
                <span dangerouslySetInnerHTML={{ __html: t.resumeOrg0 }} />
              </div>
            </div>

            <div className="resume-sec">
              <h4>{t.resumeProjHead}</h4>
              <div className="resume-item">
                <strong>AquaLife</strong>
                <span dangerouslySetInnerHTML={{ __html: t.resumeProj0 }} />
              </div>
              <div className="resume-item">
                <strong>RWPay</strong>
                <span dangerouslySetInnerHTML={{ __html: t.resumeProj1 }} />
              </div>
              <div className="resume-item">
                <strong>ESSMS_SE</strong>
                <span dangerouslySetInnerHTML={{ __html: t.resumeProj2 }} />
              </div>
              <div className="resume-item">
                <strong>Homecare Kalisari</strong>
                <span dangerouslySetInnerHTML={{ __html: t.resumeProj3 }} />
              </div>
              <div className="resume-item">
                <strong>Personal Developer Portfolio Website</strong>
                <span dangerouslySetInnerHTML={{ __html: t.resumeProj4 }} />
              </div>
            </div>

            <div className="resume-sec">
              <h4>{t.resumeCertsHead}</h4>
              <p className="text-[13px] leading-relaxed text-[var(--fg-soft)]">
                {t.resumeCertsList}
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
