"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CardState, TypeKey } from "@/lib/types";
import { TYPE_KEYS, TYPE_LABELS } from "@/lib/constants";

interface BasicFieldsProps {
  card: CardState;
  onChange: (patch: Partial<CardState>) => void;
}

export function BasicFields({ card, onChange }: BasicFieldsProps) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="card-name" className="mb-1.5 block text-sm font-semibold">
          Pokémon Name
        </Label>
        <Input
          id="card-name"
          type="text"
          maxLength={20}
          value={card.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="e.g. Fluffychu"
          autoComplete="off"
        />
        <p className="text-[11px] text-muted-foreground mt-1 text-right">
          {card.name.length}/20
        </p>
      </div>

      <div>
        <Label className="mb-1.5 block text-sm font-semibold">
          HP — <span className="text-primary font-black">{card.hp}</span>
        </Label>
        <div className="flex items-center gap-3">
          <Slider
            min={10}
            max={340}
            step={10}
            value={[card.hp]}
            onValueChange={(vals) => {
              const arr = Array.isArray(vals) ? vals : [vals as number];
              onChange({ hp: arr[0] });
            }}
            className="flex-1"
          />
          <Input
            type="number"
            min={10}
            max={340}
            value={card.hp}
            onChange={(e) => {
              const v = Math.min(340, Math.max(10, parseInt(e.target.value, 10) || 10));
              onChange({ hp: v });
            }}
            className="w-20 text-center"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="card-type" className="mb-1.5 block text-sm font-semibold">
          Type
        </Label>
        <Select
          value={card.type}
          onValueChange={(v) => onChange({ type: v as TypeKey })}
        >
          <SelectTrigger id="card-type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TYPE_KEYS.map((key) => (
              <SelectItem key={key} value={key}>
                {TYPE_LABELS[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
