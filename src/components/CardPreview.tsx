"use client";

import type React from "react";
import type { CardState } from "@/lib/types";
import { FRAME_CONFIGS } from "@/lib/frameConfig";
import { CardHeader } from "./card/CardHeader";
import { CardPortrait } from "./card/CardPortrait";
import { CardFlavour } from "./card/CardFlavour";
import { CardSkill } from "./card/CardSkill";
import { CardFooter } from "./card/CardFooter";

export const CARD_WIDTH = 300;
export const CARD_HEIGHT = 420;

interface CardPreviewProps {
  card: CardState;
  previewRef: React.RefObject<HTMLDivElement | null>;
  fontFamily?: string;
  bangersFamily?: string;
}

export function CardPreview({ card, previewRef, fontFamily, bangersFamily }: CardPreviewProps) {
  const frameConfig = FRAME_CONFIGS.find((f) => f.key === card.frame) ?? FRAME_CONFIGS[0];

  return (
    <div
      ref={previewRef}
      data-type={card.type}
      className={frameConfig.isHolo ? "card-frame frame-holo-prism" : "card-frame"}
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        fontFamily: fontFamily ?? "inherit",
        background: frameConfig.isHolo ? undefined : frameConfig.outerBg,
      }}
    >
      <div
        className="h-full w-full flex flex-col overflow-hidden"
        style={{
          borderRadius: 10,
          background: frameConfig.cardBg,
          border: `3px solid ${frameConfig.innerBorderColor}`,
        }}
      >
        <CardHeader
          name={card.name}
          hp={card.hp}
          type={card.type}
          headerBg={frameConfig.headerBg}
          textColor={frameConfig.textColor}
          bangersFamily={bangersFamily}
        />
        <CardPortrait photoDataUrl={card.photoDataUrl} textColor={frameConfig.textColor} />
        <div className="flex flex-col flex-1 overflow-hidden">
          <CardFlavour text={card.flavourText} subtitleColor={frameConfig.subtitleColor} />
          <div
            className="flex-1 flex flex-col"
            style={{
              borderTop: `1px solid ${frameConfig.innerBorderColor}33`,
              background: `${frameConfig.cardBg}cc`,
            }}
          >
            <CardSkill
              skill={card.skills[0]}
              index={0}
              textColor={frameConfig.textColor}
              subtitleColor={frameConfig.subtitleColor}
              bangersFamily={bangersFamily}
            />
            <div style={{ borderTop: `1px solid ${frameConfig.innerBorderColor}44`, margin: "0 10px" }} />
            <CardSkill
              skill={card.skills[1]}
              index={1}
              textColor={frameConfig.textColor}
              subtitleColor={frameConfig.subtitleColor}
              bangersFamily={bangersFamily}
            />
          </div>
          <CardFooter
            type={card.type}
            textColor={frameConfig.textColor}
            subtitleColor={frameConfig.subtitleColor}
            borderColor={frameConfig.innerBorderColor}
          />
        </div>
      </div>
    </div>
  );
}
