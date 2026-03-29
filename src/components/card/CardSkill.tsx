import type { Skill } from "@/lib/types";

interface CardSkillProps {
  skill: Skill;
  index: number;
  textColor: string;
  subtitleColor: string;
  bangersFamily?: string;
}

function getEnergyCount(damage: number): number {
  if (damage <= 0) return 1;
  if (damage <= 40) return 1;
  if (damage <= 80) return 2;
  return 3;
}

export function CardSkill({ skill, index, textColor, subtitleColor, bangersFamily }: CardSkillProps) {
  const energyCount = getEnergyCount(skill.damage);
  const damageDisplay =
    skill.damage > 0 ? `${skill.damage}${skill.damageSuffix}` : "—";

  return (
    <div className="px-2.5 py-1">
      <div className="flex items-center gap-1.5">
        <div className="flex gap-0.5 shrink-0 mt-0.5">
          {Array.from({ length: energyCount }).map((_, i) => (
            <span
              key={i}
              className="energy-dot block rounded-full"
              style={{
                width: 13,
                height: 13,
                border: "1.5px solid rgba(0,0,0,0.3)",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
        <span
          className="text-[11px] flex-1 truncate"
          style={{ color: textColor, fontWeight: 900 }}
        >
          {skill.name || `Skill ${index + 1}`}
        </span>
        <span
          className="skill-damage text-lg leading-none tabular-nums shrink-0"
          style={{
            fontFamily: bangersFamily ?? "inherit",
            fontWeight: bangersFamily ? 400 : 900,
            letterSpacing: "0.03em",
          }}
        >
          {damageDisplay}
        </span>
      </div>
      {skill.subtitle && (
        <p className="text-[9px] leading-tight mt-0.5 pl-5" style={{ color: subtitleColor }}>
          {skill.subtitle}
        </p>
      )}
    </div>
  );
}
