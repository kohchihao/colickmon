"use client";

import { useRef, useState } from "react";
import { Nunito } from "next/font/google";
import type { CardState } from "@/lib/types";
import { INITIAL_STATE } from "@/lib/defaults";
import { randomiseCard } from "@/lib/randomise";
import { CardPreview } from "@/components/CardPreview";
import { CardForm } from "@/components/CardForm";
import { DownloadButton } from "@/components/DownloadButton";
import { Button } from "@/components/ui/button";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export default function Page() {
  const [card, setCard] = useState<CardState>(INITIAL_STATE);
  const cardRef = useRef<HTMLDivElement>(null);

  const patch = (p: Partial<CardState>) =>
    setCard((prev) => ({ ...prev, ...p }));

  const handleRandomise = () => {
    setCard((prev) => ({
      ...randomiseCard(),
      photoDataUrl: prev.photoDataUrl,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-black text-lg tracking-tight text-gray-900">
              ColickMon Card Maker
            </h1>
            <p className="text-[11px] text-muted-foreground hidden sm:block">
              Create Pokémon-style cards of your colleagues
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCard(INITIAL_STATE)}
          >
            Reset
          </Button>
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="lg:grid lg:grid-cols-[1fr_360px] lg:gap-8 lg:items-start">
          {/* Preview panel — top on mobile, sticky on desktop */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-[73px] flex flex-col items-center gap-4 mb-6 lg:mb-0">
            <CardPreview
              card={card}
              previewRef={cardRef}
              fontFamily={nunito.style.fontFamily}
            />
            <div className="w-full max-w-[320px] space-y-2">
              <DownloadButton targetRef={cardRef} cardName={card.name} />
              <Button
                variant="outline"
                className="w-full"
                onClick={handleRandomise}
              >
                Randomise ✦
              </Button>
            </div>
          </div>

          {/* Form panel — below preview on mobile */}
          <div className="order-2 lg:order-1">
            <CardForm card={card} onChange={patch} />
          </div>
        </div>
      </main>
    </div>
  );
}
