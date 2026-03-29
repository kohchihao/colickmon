"use client";

import { cn } from "@/lib/utils";
import type { FrameKey } from "@/lib/types";
import { FRAME_CONFIGS } from "@/lib/frameConfig";

interface FramePickerProps {
  value: FrameKey;
  onChange: (frame: FrameKey) => void;
}

export function FramePicker({ value, onChange }: FramePickerProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Card frame style"
      className="grid grid-cols-4 gap-2"
    >
      {FRAME_CONFIGS.map((frame) => (
        <div key={frame.key} className="flex flex-col items-center gap-1">
          <button
            type="button"
            role="radio"
            aria-checked={value === frame.key}
            aria-label={frame.label}
            onClick={() => onChange(frame.key)}
            className={cn(
              "w-full h-12 rounded-lg p-1.5 border-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
              value === frame.key
                ? "border-primary ring-2 ring-primary/30"
                : "border-transparent hover:border-border"
            )}
            style={frame.thumbnailStyle}
          />
          <span className="text-[10px] text-muted-foreground font-medium text-center leading-tight">
            {frame.label}
          </span>
        </div>
      ))}
    </div>
  );
}
