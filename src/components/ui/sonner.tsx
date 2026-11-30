"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-center"
      toastOptions={{
        style: {
          background: "var(--bg-surface)",
          color: "var(--fg)",
          border: "1px solid var(--line-strong)",
          fontFamily: "var(--font-sans)",
          fontSize: "13.5px",
        },
      }}
      {...props}
    />
  );
}
