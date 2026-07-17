import { abilityScores, skillIds } from "@/lib/dnd5e/data";
import {
  emptyCharacterDraft,
  type CharacterDraft,
  type SavingThrowProficiencies,
  type SkillProficiencies,
} from "@/lib/dnd5e/types";

export const CHARACTER_STORAGE_KEY = "ddcf-character-draft";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseFlagMap(
  raw: unknown,
  keys: string[],
  fallback: Record<string, boolean>,
): Record<string, boolean> {
  const source = isPlainObject(raw) ? raw : {};
  const result: Record<string, boolean> = { ...fallback };
  for (const key of keys) {
    if (typeof source[key] === "boolean") {
      result[key] = source[key];
    }
  }
  return result;
}

export function parseCharacterDraft(raw: unknown): CharacterDraft | null {
  if (!isPlainObject(raw)) return null;

  const base = emptyCharacterDraft();
  const abilitiesRaw = isPlainObject(raw.abilities) ? raw.abilities : {};

  return {
    ...base,
    name: typeof raw.name === "string" ? raw.name : base.name,
    raceId: typeof raw.raceId === "string" ? raw.raceId : base.raceId,
    subraceId: typeof raw.subraceId === "string" ? raw.subraceId : base.subraceId,
    classId: typeof raw.classId === "string" ? raw.classId : base.classId,
    subclassId:
      typeof raw.subclassId === "string" ? raw.subclassId : base.subclassId,
    level: typeof raw.level === "number" ? raw.level : base.level,
    backgroundId:
      typeof raw.backgroundId === "string"
        ? raw.backgroundId
        : base.backgroundId,
    alignmentId:
      typeof raw.alignmentId === "string" ? raw.alignmentId : base.alignmentId,
    experiencePoints:
      typeof raw.experiencePoints === "number"
        ? raw.experiencePoints
        : base.experiencePoints,
    abilities: {
      strength:
        typeof abilitiesRaw.strength === "number"
          ? abilitiesRaw.strength
          : base.abilities.strength,
      dexterity:
        typeof abilitiesRaw.dexterity === "number"
          ? abilitiesRaw.dexterity
          : base.abilities.dexterity,
      constitution:
        typeof abilitiesRaw.constitution === "number"
          ? abilitiesRaw.constitution
          : base.abilities.constitution,
      intelligence:
        typeof abilitiesRaw.intelligence === "number"
          ? abilitiesRaw.intelligence
          : base.abilities.intelligence,
      wisdom:
        typeof abilitiesRaw.wisdom === "number"
          ? abilitiesRaw.wisdom
          : base.abilities.wisdom,
      charisma:
        typeof abilitiesRaw.charisma === "number"
          ? abilitiesRaw.charisma
          : base.abilities.charisma,
    },
    skillProficiencies: parseFlagMap(
      raw.skillProficiencies,
      skillIds,
      base.skillProficiencies,
    ) as SkillProficiencies,
    skillExpertise: parseFlagMap(
      raw.skillExpertise,
      skillIds,
      base.skillExpertise,
    ) as SkillProficiencies,
    savingThrowProficiencies: parseFlagMap(
      raw.savingThrowProficiencies,
      abilityScores.map((ability) => ability.id),
      base.savingThrowProficiencies,
    ) as SavingThrowProficiencies,
    hitPointsMax:
      typeof raw.hitPointsMax === "number"
        ? raw.hitPointsMax
        : base.hitPointsMax,
    armorClass:
      typeof raw.armorClass === "number" ? raw.armorClass : base.armorClass,
    speed: typeof raw.speed === "number" ? raw.speed : base.speed,
    initiative:
      typeof raw.initiative === "number" ? raw.initiative : base.initiative,
    age: typeof raw.age === "string" ? raw.age : base.age,
    height: typeof raw.height === "string" ? raw.height : base.height,
    weight: typeof raw.weight === "string" ? raw.weight : base.weight,
    eyes: typeof raw.eyes === "string" ? raw.eyes : base.eyes,
    skin: typeof raw.skin === "string" ? raw.skin : base.skin,
    hair: typeof raw.hair === "string" ? raw.hair : base.hair,
    personalityTraits:
      typeof raw.personalityTraits === "string"
        ? raw.personalityTraits
        : base.personalityTraits,
    ideals: typeof raw.ideals === "string" ? raw.ideals : base.ideals,
    bonds: typeof raw.bonds === "string" ? raw.bonds : base.bonds,
    flaws: typeof raw.flaws === "string" ? raw.flaws : base.flaws,
  };
}

export function saveCharacterDraft(draft: CharacterDraft): void {
  window.localStorage.setItem(CHARACTER_STORAGE_KEY, JSON.stringify(draft));
}

export function loadCharacterDraft(): CharacterDraft | null {
  const raw = window.localStorage.getItem(CHARACTER_STORAGE_KEY);
  if (!raw) return null;

  try {
    return parseCharacterDraft(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function hasSavedCharacterDraft(): boolean {
  return window.localStorage.getItem(CHARACTER_STORAGE_KEY) !== null;
}
