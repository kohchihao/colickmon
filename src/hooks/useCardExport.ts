"use client";

import { useCallback, useState } from "react";
import { CARD_WIDTH, CARD_HEIGHT } from "@/components/CardPreview";

export type ExportStatus = "idle" | "exporting" | "done" | "error";

function slugify(name: string): string {
  return (
    (name || "pokemon")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "pokemon"
  );
}

export function useCardExport(
  targetRef: React.RefObject<HTMLDivElement | null>,
  cardName: string
) {
  const [status, setStatus] = useState<ExportStatus>("idle");

  const exportCard = useCallback(async () => {
    if (!targetRef.current) return;
    setStatus("exporting");
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(targetRef.current, {
        pixelRatio: 3,           // 3× = 900×1260px output
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        skipAutoScale: false,
        cacheBust: true,
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `${slugify(cardName)}-pokemon-card.png`;
      a.click();
      setStatus("done");
      setTimeout(() => setStatus("idle"), 2500);
    } catch (err) {
      console.error("Export failed:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  }, [targetRef, cardName]);

  return { exportCard, status, isExporting: status === "exporting" };
}
