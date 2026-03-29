"use client";

import { useRef, useState } from "react";
import { Nunito, Bangers } from "next/font/google";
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

const bangers = Bangers({
  subsets: ["latin"],
  weight: "400",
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
    <div className="min-h-screen bg-background">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <div
          className="absolute rounded-full blur-3xl opacity-20"
          style={{
            width: 600,
            height: 600,
            top: "-10%",
            left: "30%",
            background: "radial-gradient(circle, #f59e0b 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl opacity-10"
          style={{
            width: 400,
            height: 400,
            bottom: "10%",
            right: "5%",
            background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Header */}
      <header
        className="sticky top-0 z-10 px-4 py-3 border-b"
        style={{
          background: "oklch(0.15 0.015 250 / 0.92)",
          borderColor: "oklch(0.26 0.012 250)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <h1
              className="text-2xl tracking-wide"
              style={{
                fontFamily: bangers.style.fontFamily,
                color: "#f59e0b",
                letterSpacing: "0.08em",
                textShadow: "0 0 20px rgba(245,158,11,0.4)",
              }}
            >
              ColickMon
            </h1>
            <span
              className="text-xs font-bold uppercase tracking-widest hidden sm:block"
              style={{ color: "oklch(0.62 0.01 250)" }}
            >
              Card Maker
            </span>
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
      <main className="relative z-[1] max-w-6xl mx-auto px-4 md:px-8 py-8">
        <div className="lg:grid lg:grid-cols-[300px_1fr] lg:gap-8 lg:items-start">

          {/* Preview panel — left on desktop, top on mobile */}
          <div className="lg:sticky lg:top-[65px] flex flex-col items-center gap-5 mb-8 lg:mb-0">
            {/* Card spotlight */}
            <div
              className="relative flex flex-col items-center gap-4 w-full"
            >
              <div
                className="absolute rounded-full blur-2xl opacity-30 pointer-events-none"
                aria-hidden
                style={{
                  width: 280,
                  height: 280,
                  background: "radial-gradient(circle, #f59e0b 0%, transparent 70%)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 0,
                }}
              />
              <div className="relative z-[1]">
                <CardPreview
                  card={card}
                  previewRef={cardRef}
                  fontFamily={nunito.style.fontFamily}
                  bangersFamily={bangers.style.fontFamily}
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="w-full max-w-[300px] space-y-2">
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

          {/* Form panel — right on desktop, below preview on mobile */}
          <div>
            <CardForm card={card} onChange={patch} />
          </div>

        </div>
      </main>
    </div>
  );
}
