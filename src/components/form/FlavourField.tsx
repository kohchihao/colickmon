"use client";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface FlavourFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export function FlavourField({ value, onChange }: FlavourFieldProps) {
  return (
    <div>
      <Label htmlFor="flavour-text" className="mb-1.5 block text-sm font-semibold">
        Flavour Text{" "}
        <span className="text-muted-foreground font-normal">(optional)</span>
      </Label>
      <Textarea
        id="flavour-text"
        maxLength={80}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="It lurks in open-plan offices, feeding on unread notifications…"
        rows={2}
        className="resize-none text-sm"
      />
      <p className="text-[11px] text-muted-foreground mt-1 text-right">
        {value.length}/80
      </p>
    </div>
  );
}
