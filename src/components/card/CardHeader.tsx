import type { TypeKey } from "@/lib/types";
import { TYPE_LABELS } from "@/lib/constants";

interface CardHeaderProps {
  name: string;
  hp: number;
  type: TypeKey;
  headerBg: string;
  textColor: string;
  bangersFamily?: string;
}

export function CardHeader({ name, hp, type, headerBg, textColor, bangersFamily }: CardHeaderProps) {
  return (
    <div
      className="flex items-center justify-between px-3 pt-2 pb-1.5 shrink-0"
      style={{ background: headerBg }}
    >
      <span
        className="text-base tracking-tight truncate max-w-[55%] drop-shadow-sm"
        style={{
          fontFamily: bangersFamily ?? "inherit",
          color: textColor,
          fontWeight: bangersFamily ? 400 : 900,
          letterSpacing: "0.05em",
        }}
      >
        {name || "Pokémon Name"}
      </span>
      <div className="flex items-center gap-1.5 shrink-0">
        <span
          className="type-badge text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wide"
          style={{ letterSpacing: "0.04em" }}
        >
          {TYPE_LABELS[type]}
        </span>
        <div className="flex flex-col items-center leading-none">
          <span className="text-[8px] font-black uppercase tracking-widest" style={{ color: textColor, opacity: 0.7 }}>HP</span>
          <span
            className="text-xl leading-tight"
            style={{
              fontFamily: bangersFamily ?? "inherit",
              color: textColor,
              fontWeight: bangersFamily ? 400 : 900,
              letterSpacing: "0.02em",
            }}
          >
            {hp}
          </span>
        </div>
      </div>
    </div>
  );
}
