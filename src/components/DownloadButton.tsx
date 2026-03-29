"use client";

import { Button } from "@/components/ui/button";
import { useCardExport } from "@/hooks/useCardExport";

interface DownloadButtonProps {
  targetRef: React.RefObject<HTMLDivElement | null>;
  cardName: string;
}

export function DownloadButton({ targetRef, cardName }: DownloadButtonProps) {
  const { exportCard, isExporting } = useCardExport(targetRef, cardName);
  return (
    <Button onClick={exportCard} disabled={isExporting} className="w-full">
      {isExporting ? "Generating…" : "Download PNG"}
    </Button>
  );
}
