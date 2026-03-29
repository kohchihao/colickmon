"use client";

import type { CardState, Skill } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BasicFields } from "./form/BasicFields";
import { PhotoUpload } from "./form/PhotoUpload";
import { FlavourField } from "./form/FlavourField";
import { SkillFields } from "./form/SkillFields";
import { FramePicker } from "./FramePicker";

interface CardFormProps {
  card: CardState;
  onChange: (patch: Partial<CardState>) => void;
}

export function CardForm({ card, onChange }: CardFormProps) {
  const handleSkillChange = (index: 0 | 1, skill: Skill) => {
    const skills: [Skill, Skill] = [...card.skills] as [Skill, Skill];
    skills[index] = skill;
    onChange({ skills });
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Card Identity</CardTitle>
        </CardHeader>
        <CardContent>
          <BasicFields card={card} onChange={onChange} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Portrait Photo</CardTitle>
        </CardHeader>
        <CardContent>
          <PhotoUpload
            dataUrl={card.photoDataUrl}
            onChange={(url) => onChange({ photoDataUrl: url })}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Flavour Text</CardTitle>
        </CardHeader>
        <CardContent>
          <FlavourField
            value={card.flavourText}
            onChange={(text) => onChange({ flavourText: text })}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Skills</CardTitle>
        </CardHeader>
        <CardContent>
          <SkillFields skills={card.skills} onChange={handleSkillChange} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Card Frame</CardTitle>
        </CardHeader>
        <CardContent>
          <FramePicker
            value={card.frame}
            onChange={(frame) => onChange({ frame })}
          />
        </CardContent>
      </Card>
    </div>
  );
}
