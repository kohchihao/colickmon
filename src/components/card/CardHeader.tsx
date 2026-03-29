import type { TypeKey } from "@/lib/types";
import { TYPE_LABELS } from "@/lib/constants";

interface CardHeaderProps {
  name: string;
  hp: number;
  type: TypeKey;
}

export function CardHeader({ name, hp, type }: CardHeaderProps) {
  return (
    <div
      className="flex items-center justify-between px-3 pt-2 pb-1.5 shrink-0"
      style={{ background: "var(--type-accent)" }}
    >
      <span
        className="font-black text-base tracking-tight truncate max-w-[55%] text-white drop-shadow-sm"
        style={{ fontFamily: "inherit" }}
      >
        {name || "Pokémon Name"}
      </span>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="type-badge text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wide">
          {TYPE_LABELS[type]}
        </span>
        <div className="flex flex-col items-center leading-none">
          <span className="text-[8px] font-black text-white/80 uppercase tracking-widest">HP</span>
          <span className="text-xl font-black text-white leading-tight">{hp}</span>
        </div>
      </div>
    </div>
  );
}
