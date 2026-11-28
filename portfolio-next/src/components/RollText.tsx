"use client";

import React from "react";

export function RollText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`roll-text inline-block overflow-hidden align-bottom leading-[1.2] ${className}`}>
      <span className="roll-text__inner block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]">
        <span className="block">{text}</span>
        <span className="block" aria-hidden="true">
          {text}
        </span>
      </span>
    </span>
  );
}
