"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function GalleryModal() {
  const { gallery, closeGallery, stepGallery, t } = usePortfolio();
  const current = gallery.items[gallery.index];
  const hasMultiple = gallery.items.length > 1;

  useEffect(() => {
    if (!gallery.open || !hasMultiple) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepGallery(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepGallery(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gallery.open, hasMultiple, stepGallery]);

  const cleanSrc = current?.src.split("?")[0].split("#")[0] || "#";
  const cleanFilename = cleanSrc.split("/").pop() || "arsyad-document.jpg";

  return (
    <Dialog open={gallery.open} onOpenChange={(open) => !open && closeGallery()}>
      <DialogContent className="flex flex-col p-0 gap-0 max-h-[92dvh] w-[min(96vw,1120px)]">
        <DialogHeader className="pr-14">
          <DialogTitle className="truncate max-w-[56ch]">
            {current?.title || "Pratinjau Dokumen"}
          </DialogTitle>
          <div className="flex items-center gap-2">
            {hasMultiple && (
              <>
                <span
                  className="font-mono text-xs text-[var(--muted)] px-1.5"
                  aria-live="polite"
                >
                  {String(gallery.index + 1).padStart(2, "0")} /{" "}
                  {String(gallery.items.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-1" role="group" aria-label="Navigasi galeri">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    onClick={() => stepGallery(-1)}
                    aria-label="Gambar sebelumnya"
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    onClick={() => stepGallery(1)}
                    aria-label="Gambar berikutnya"
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              </>
            )}

            <Button variant="ghost" size="sm" asChild>
              <a href={cleanSrc} download={cleanFilename}>
                <Download className="size-3.5" />
                <span>{t.btnDownloadCert}</span>
              </a>
            </Button>
          </div>
        </DialogHeader>

        <div className="flex items-center justify-center bg-[var(--bg)] p-4 sm:p-6 overflow-auto max-h-[80dvh]">
          {current && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={current.src}
              src={current.src}
              alt={current.title}
              className="max-h-[74dvh] max-w-full w-auto h-auto rounded-md object-contain shadow-lg animate-in fade-in duration-150"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
