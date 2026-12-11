"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="no-print pointer-events-none fixed bottom-20 left-1/2 z-50 -translate-x-1/2 md:bottom-6">
      <div className="flex items-center gap-2 rounded-full border border-[#EE1C73]/50 bg-[#0E0A0D]/95 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_36px_-10px_rgba(238,28,115,0.65)] backdrop-blur-md">
        <Sparkles className="h-3.5 w-3.5 text-[#EE1C73]" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
