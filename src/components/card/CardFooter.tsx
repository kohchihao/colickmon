import type { TypeKey } from "@/lib/types";
import { WEAKNESS_MAP } from "@/lib/constants";

interface CardFooterProps {
  type: TypeKey;
}

export function CardFooter({ type }: CardFooterProps) {
  return (
    <div className="mt-auto px-2.5 py-1.5 flex justify-between items-center shrink-0 border-t border-black/10">
      <div className="flex flex-col items-start">
        <span className="text-[7px] font-black uppercase tracking-wide text-gray-400">Weakness</span>
        <span className="text-[10px] font-bold text-gray-700">{WEAKNESS_MAP[type]}</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-[7px] font-black uppercase tracking-wide text-gray-400">Resistance</span>
        <span className="text-[10px] font-bold text-gray-700">—</span>
      </div>
      <div className="flex flex-col items-end">
        <span className="text-[7px] font-black uppercase tracking-wide text-gray-400">Retreat</span>
        <div className="flex gap-0.5 mt-0.5">
          {[0, 1].map((i) => (
            <span
              key={i}
              className="block rounded-full bg-gray-500"
              style={{ width: 9, height: 9, border: "1px solid #333" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
