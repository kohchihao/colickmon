"use client";

import type React from "react";
import type { CardState } from "@/lib/types";
import { CardHeader } from "./card/CardHeader";
import { CardPortrait } from "./card/CardPortrait";
import { CardFlavour } from "./card/CardFlavour";
import { CardSkill } from "./card/CardSkill";
import { CardFooter } from "./card/CardFooter";

export const CARD_WIDTH = 320;
export const CARD_HEIGHT = 448;

interface CardPreviewProps {
  card: CardState;
  previewRef: React.RefObject<HTMLDivElement | null>;
  fontFamily?: string;
}

export function CardPreview({ card, previewRef, fontFamily }: CardPreviewProps) {
  return (
    <div
      ref={previewRef}
      className={`card-frame frame-${card.frame}`}
      data-type={card.type}
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        fontFamily: fontFamily ?? "inherit",
      }}
    >
      <div
        className="h-full w-full rounded-xl bg-white flex flex-col overflow-hidden"
        style={{ boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)" }}
      >
        <CardHeader name={card.name} hp={card.hp} type={card.type} />
        <CardPortrait photoDataUrl={card.photoDataUrl} />
        <div className="flex flex-col flex-1 overflow-hidden">
          <CardFlavour text={card.flavourText} />
          <div
            className="flex-1 flex flex-col bg-white/70"
            style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }}
          >
            <CardSkill skill={card.skills[0]} index={0} />
            <div style={{ borderTop: "1px solid rgba(0,0,0,0.1)", margin: "0 10px" }} />
            <CardSkill skill={card.skills[1]} index={1} />
          </div>
          <CardFooter type={card.type} />
        </div>
      </div>
    </div>
  );
}
