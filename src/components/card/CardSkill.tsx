import type { Skill } from "@/lib/types";

interface CardSkillProps {
  skill: Skill;
  index: number;
}

function getEnergyCount(damage: number): number {
  if (damage <= 0) return 1;
  if (damage <= 40) return 1;
  if (damage <= 80) return 2;
  return 3;
}

export function CardSkill({ skill, index }: CardSkillProps) {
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
        <span className="font-black text-[11px] flex-1 truncate text-gray-800">
          {skill.name || `Skill ${index + 1}`}
        </span>
        <span className="skill-damage font-black text-lg leading-none tabular-nums shrink-0">
          {damageDisplay}
        </span>
      </div>
      {skill.subtitle && (
        <p className="text-[9px] text-gray-500 leading-tight mt-0.5 pl-5">
          {skill.subtitle}
        </p>
      )}
    </div>
  );
}
