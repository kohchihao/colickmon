"use client";

import { Button } from "@/components/ui/button";
import { useCardExport } from "@/hooks/useCardExport";

interface DownloadButtonProps {
  targetRef: React.RefObject<HTMLDivElement | null>;
  cardName: string;
}

export function DownloadButton({ targetRef, cardName }: DownloadButtonProps) {
  const { exportCard, status } = useCardExport(targetRef, cardName);

  const config = {
    idle:      { label: "Export PNG",    disabled: false, className: "" },
    exporting: { label: "Exporting…",   disabled: true,  className: "opacity-80" },
    done:      { label: "✓ Saved!",      disabled: true,  className: "bg-emerald-600 hover:bg-emerald-600 border-emerald-600" },
    error:     { label: "✕ Try again",   disabled: false, className: "bg-destructive hover:bg-destructive border-destructive" },
  }[status];

  return (
    <Button
      onClick={exportCard}
      disabled={config.disabled}
      className={`w-full transition-colors ${config.className}`}
    >
      {config.label}
    </Button>
  );
}
