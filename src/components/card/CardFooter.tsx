import type { TypeKey } from "@/lib/types";
import { WEAKNESS_MAP } from "@/lib/constants";

interface CardFooterProps {
  type: TypeKey;
  textColor: string;
  subtitleColor: string;
  borderColor: string;
}

export function CardFooter({ type, textColor, subtitleColor, borderColor }: CardFooterProps) {
  return (
    <div
      className="mt-auto px-2.5 py-1.5 flex justify-between items-center shrink-0"
      style={{ borderTop: `1px solid ${borderColor}44` }}
    >
      <div className="flex flex-col items-start">
        <span className="text-[7px] font-black uppercase tracking-wide" style={{ color: subtitleColor, opacity: 0.7 }}>Weakness</span>
        <span className="text-[10px] font-bold" style={{ color: textColor }}>{WEAKNESS_MAP[type]}</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-[7px] font-black uppercase tracking-wide" style={{ color: subtitleColor, opacity: 0.7 }}>Resistance</span>
        <span className="text-[10px] font-bold" style={{ color: textColor }}>—</span>
      </div>
      <div className="flex flex-col items-end">
        <span className="text-[7px] font-black uppercase tracking-wide" style={{ color: subtitleColor, opacity: 0.7 }}>Retreat</span>
        <div className="flex gap-0.5 mt-0.5">
          {[0, 1].map((i) => (
            <span
              key={i}
              className="block rounded-full"
              style={{ width: 9, height: 9, background: subtitleColor, border: `1px solid ${textColor}55` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
