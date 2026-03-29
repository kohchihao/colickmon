"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Skill } from "@/lib/types";

interface SkillEditorProps {
  skill: Skill;
  index: 0 | 1;
  onChange: (skill: Skill) => void;
}

function SkillEditor({ skill, index, onChange }: SkillEditorProps) {
  const n = index + 1;
  const set = (patch: Partial<Skill>) => onChange({ ...skill, ...patch });

  return (
    <div className="space-y-2">
      <p className="text-xs font-black uppercase tracking-wide text-muted-foreground">
        Skill {n}
      </p>
      <div>
        <Label htmlFor={`skill${n}-name`} className="mb-1 block text-sm">
          Name
        </Label>
        <Input
          id={`skill${n}-name`}
          maxLength={24}
          value={skill.name}
          onChange={(e) => set({ name: e.target.value })}
          placeholder={`e.g. ${index === 0 ? "Ember Surge" : "Inferno Blast"}`}
        />
      </div>
      <div>
        <Label htmlFor={`skill${n}-subtitle`} className="mb-1 block text-sm">
          Effect
        </Label>
        <Input
          id={`skill${n}-subtitle`}
          maxLength={60}
          value={skill.subtitle}
          onChange={(e) => set({ subtitle: e.target.value })}
          placeholder="Deals extra damage if target is in a meeting"
        />
      </div>
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <Label htmlFor={`skill${n}-damage`} className="mb-1 block text-sm">
            Damage
          </Label>
          <Input
            id={`skill${n}-damage`}
            type="number"
            min={0}
            max={999}
            value={skill.damage}
            onChange={(e) => {
              const v = Math.min(999, Math.max(0, parseInt(e.target.value, 10) || 0));
              set({ damage: v });
            }}
          />
        </div>
        <div className="w-24">
          <Label className="mb-1 block text-sm">Suffix</Label>
          <Select
            value={skill.damageSuffix === "" ? "__none__" : skill.damageSuffix}
            onValueChange={(v) => set({ damageSuffix: (v === "__none__" ? "" : v) as Skill["damageSuffix"] })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__none__">None</SelectItem>
              <SelectItem value="+">+</SelectItem>
              <SelectItem value="×">×</SelectItem>
              <SelectItem value="-">-</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

interface SkillFieldsProps {
  skills: [Skill, Skill];
  onChange: (index: 0 | 1, skill: Skill) => void;
}

export function SkillFields({ skills, onChange }: SkillFieldsProps) {
  return (
    <div className="space-y-4">
      <SkillEditor skill={skills[0]} index={0} onChange={(s) => onChange(0, s)} />
      <div className="border-t border-dashed" />
      <SkillEditor skill={skills[1]} index={1} onChange={(s) => onChange(1, s)} />
    </div>
  );
}
