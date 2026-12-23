"use client";

import { Printer } from "lucide-react";

export function PrintNoteButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Print / Save PDF</span>
    </button>
  );
}
