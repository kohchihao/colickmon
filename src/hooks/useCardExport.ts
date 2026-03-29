"use client";

import { useCallback, useState } from "react";
import { CARD_WIDTH, CARD_HEIGHT } from "@/components/CardPreview";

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
  const [isExporting, setIsExporting] = useState(false);

  const exportCard = useCallback(async () => {
    if (!targetRef.current) return;
    setIsExporting(true);
    try {
      // html-to-image renders via SVG foreignObject using the browser's own
      // rendering engine — handles modern CSS (oklch, lab, etc.) that
      // html2canvas cannot parse.
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(targetRef.current, {
        pixelRatio: 2,           // 2× = 640×896px output
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        skipAutoScale: false,
        cacheBust: true,
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `${slugify(cardName)}-pokemon-card.png`;
      a.click();
    } catch (err) {
      console.error("Export failed:", err);
      alert("Export failed — please try again or use a different browser.");
    } finally {
      setIsExporting(false);
    }
  }, [targetRef, cardName]);

  return { exportCard, isExporting };
}
