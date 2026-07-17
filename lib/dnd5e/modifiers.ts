import type { AbilityId, Locale } from "@/lib/dnd5e/data";
import { abilityScores } from "@/lib/dnd5e/data";
import type {
  CharacterDraft,
  SavingThrowProficiencies,
  SkillProficiencies,
} from "@/lib/dnd5e/types";

export type AbilityBonuses = Partial<Record<AbilityId, number>>;

export type RaceTraits = {
  speed: number;
  /** Fixed ASI from race (before subrace). */
  abilityBonuses: AbilityBonuses;
  /** Skills always granted by this race. */
  skillProficiencies: string[];
  /**
   * Flexible ASI the player must choose manually (e.g. Half-Elf +1/+1,
   * Human Variant +1/+1). Not applied automatically.
   */
  flexibleAbilityBonusCount?: number;
  notes?: { es: string; en: string };
};

export type SubraceTraits = {
  speed?: number;
  abilityBonuses: AbilityBonuses;
  skillProficiencies?: string[];
  /** When true, replaces race ASI entirely (Human Standard). */
  replaceRaceAbilityBonuses?: boolean;
  flexibleAbilityBonusCount?: number;
  notes?: { es: string; en: string };
};

export type ClassTraits = {
  hitDie: number;
  savingThrows: AbilityId[];
  /** Number of skills the player chooses from skillOptions. */
  skillChoiceCount: number;
  skillOptions: string[];
};

export type SubclassTraits = {
  notes?: { es: string; en: string };
};

export const raceTraits: Record<string, RaceTraits> = {
  dragonborn: {
    speed: 30,
    abilityBonuses: { strength: 2, charisma: 1 },
    skillProficiencies: [],
  },
  dwarf: {
    speed: 25,
    abilityBonuses: { constitution: 2 },
    skillProficiencies: [],
  },
  elf: {
    speed: 30,
    abilityBonuses: { dexterity: 2 },
    skillProficiencies: ["perception"],
  },
  gnome: {
    speed: 25,
    abilityBonuses: { intelligence: 2 },
    skillProficiencies: [],
  },
  "half-elf": {
    speed: 30,
    abilityBonuses: { charisma: 2 },
    skillProficiencies: [],
    flexibleAbilityBonusCount: 2,
    notes: {
      es: "Elige +1 a dos características distintas (además de +2 Carisma) y dos habilidades a elección.",
      en: "Choose +1 to two different abilities (besides +2 Charisma) and two skills of your choice.",
    },
  },
  "half-orc": {
    speed: 30,
    abilityBonuses: { strength: 2, constitution: 1 },
    skillProficiencies: [],
  },
  halfling: {
    speed: 25,
    abilityBonuses: { dexterity: 2 },
    skillProficiencies: [],
  },
  human: {
    speed: 30,
    abilityBonuses: {},
    skillProficiencies: [],
    notes: {
      es: "Humano estándar: +1 a todas. Variante: +1 a dos características, una habilidad y una dote (manual).",
      en: "Standard Human: +1 to all. Variant: +1 to two abilities, one skill, and one feat (manual).",
    },
  },
  tiefling: {
    speed: 30,
    abilityBonuses: { intelligence: 1, charisma: 2 },
    skillProficiencies: [],
  },
};

export const subraceTraits: Record<string, SubraceTraits> = {
  "hill-dwarf": { abilityBonuses: { wisdom: 1 } },
  "mountain-dwarf": { abilityBonuses: { strength: 2 } },
  "high-elf": { abilityBonuses: { intelligence: 1 } },
  "wood-elf": { abilityBonuses: { wisdom: 1 }, speed: 35 },
  drow: { abilityBonuses: { charisma: 1 } },
  "forest-gnome": { abilityBonuses: { dexterity: 1 } },
  "rock-gnome": { abilityBonuses: { constitution: 1 } },
  lightfoot: { abilityBonuses: { charisma: 1 } },
  stout: { abilityBonuses: { constitution: 1 } },
  "human-standard": {
    abilityBonuses: {
      strength: 1,
      dexterity: 1,
      constitution: 1,
      intelligence: 1,
      wisdom: 1,
      charisma: 1,
    },
    replaceRaceAbilityBonuses: true,
  },
  "human-variant": {
    abilityBonuses: {},
    replaceRaceAbilityBonuses: true,
    flexibleAbilityBonusCount: 2,
    notes: {
      es: "Variante humana: elige +1 a dos características, competencia en una habilidad y una dote.",
      en: "Human Variant: choose +1 to two abilities, proficiency in one skill, and one feat.",
    },
  },
};

export const classTraits: Record<string, ClassTraits> = {
  barbarian: {
    hitDie: 12,
    savingThrows: ["strength", "constitution"],
    skillChoiceCount: 2,
    skillOptions: [
      "animal-handling",
      "athletics",
      "intimidation",
      "nature",
      "perception",
      "survival",
    ],
  },
  bard: {
    hitDie: 8,
    savingThrows: ["dexterity", "charisma"],
    skillChoiceCount: 3,
    skillOptions: [
      "acrobatics",
      "animal-handling",
      "arcana",
      "athletics",
      "deception",
      "history",
      "insight",
      "intimidation",
      "investigation",
      "medicine",
      "nature",
      "perception",
      "performance",
      "persuasion",
      "religion",
      "sleight-of-hand",
      "stealth",
      "survival",
    ],
  },
  cleric: {
    hitDie: 8,
    savingThrows: ["wisdom", "charisma"],
    skillChoiceCount: 2,
    skillOptions: ["history", "insight", "medicine", "persuasion", "religion"],
  },
  druid: {
    hitDie: 8,
    savingThrows: ["intelligence", "wisdom"],
    skillChoiceCount: 2,
    skillOptions: [
      "arcana",
      "animal-handling",
      "insight",
      "medicine",
      "nature",
      "perception",
      "religion",
      "survival",
    ],
  },
  fighter: {
    hitDie: 10,
    savingThrows: ["strength", "constitution"],
    skillChoiceCount: 2,
    skillOptions: [
      "acrobatics",
      "animal-handling",
      "athletics",
      "history",
      "insight",
      "intimidation",
      "perception",
      "survival",
    ],
  },
  monk: {
    hitDie: 8,
    savingThrows: ["strength", "dexterity"],
    skillChoiceCount: 2,
    skillOptions: [
      "acrobatics",
      "athletics",
      "history",
      "insight",
      "religion",
      "stealth",
    ],
  },
  paladin: {
    hitDie: 10,
    savingThrows: ["wisdom", "charisma"],
    skillChoiceCount: 2,
    skillOptions: [
      "athletics",
      "insight",
      "intimidation",
      "medicine",
      "persuasion",
      "religion",
    ],
  },
  ranger: {
    hitDie: 10,
    savingThrows: ["strength", "dexterity"],
    skillChoiceCount: 3,
    skillOptions: [
      "animal-handling",
      "athletics",
      "insight",
      "investigation",
      "nature",
      "perception",
      "stealth",
      "survival",
    ],
  },
  rogue: {
    hitDie: 8,
    savingThrows: ["dexterity", "intelligence"],
    skillChoiceCount: 4,
    skillOptions: [
      "acrobatics",
      "athletics",
      "deception",
      "insight",
      "intimidation",
      "investigation",
      "perception",
      "performance",
      "persuasion",
      "sleight-of-hand",
      "stealth",
    ],
  },
  sorcerer: {
    hitDie: 6,
    savingThrows: ["constitution", "charisma"],
    skillChoiceCount: 2,
    skillOptions: [
      "arcana",
      "deception",
      "insight",
      "intimidation",
      "persuasion",
      "religion",
    ],
  },
  warlock: {
    hitDie: 8,
    savingThrows: ["wisdom", "charisma"],
    skillChoiceCount: 2,
    skillOptions: [
      "arcana",
      "deception",
      "history",
      "intimidation",
      "investigation",
      "nature",
      "religion",
    ],
  },
  wizard: {
    hitDie: 6,
    savingThrows: ["intelligence", "wisdom"],
    skillChoiceCount: 2,
    skillOptions: [
      "arcana",
      "history",
      "insight",
      "investigation",
      "medicine",
      "religion",
    ],
  },
};

/** Subclasses rarely grant automatic ASI; most bonuses are player choices or features. */
export const subclassTraits: Record<string, SubclassTraits> = {
  knowledge: {
    notes: {
      es: "Dominio del Conocimiento: elige dos de Arcano, Historia, Naturaleza o Religión (manual).",
      en: "Knowledge Domain: choose two from Arcana, History, Nature, or Religion (manual).",
    },
  },
  nature: {
    notes: {
      es: "Dominio de la Naturaleza: elige competencia en Trato con animales, Naturaleza o Supervivencia (manual).",
      en: "Nature Domain: choose proficiency in Animal Handling, Nature, or Survival (manual).",
    },
  },
  lore: {
    notes: {
      es: "Colegio del Saber: obtienes tres habilidades adicionales a elección (manual).",
      en: "College of Lore: gain three additional skills of your choice (manual).",
    },
  },
};

/**
 * Alignments have no automatic ability-score or proficiency adjustments in D&D 5e.
 * They are roleplaying guidance only (unless a specific feature says otherwise).
 */
export const alignmentHasMechanicalAdjustments = false;

export function emptyAbilityBonuses(): Record<AbilityId, number> {
  return {
    strength: 0,
    dexterity: 0,
    constitution: 0,
    intelligence: 0,
    wisdom: 0,
    charisma: 0,
  };
}

export function getRacialAbilityBonuses(
  raceId: string,
  subraceId: string,
): Record<AbilityId, number> {
  const race = raceTraits[raceId];
  const subrace = subraceId ? subraceTraits[subraceId] : undefined;
  const total = emptyAbilityBonuses();

  const raceBonuses =
    subrace?.replaceRaceAbilityBonuses || !race
      ? {}
      : race.abilityBonuses;

  for (const ability of abilityScores) {
    total[ability.id] =
      (raceBonuses[ability.id] ?? 0) + (subrace?.abilityBonuses[ability.id] ?? 0);
  }

  return total;
}

export function getTotalAbilityScore(
  draft: Pick<CharacterDraft, "abilities" | "raceId" | "subraceId">,
  abilityId: AbilityId,
): number {
  const racial = getRacialAbilityBonuses(draft.raceId, draft.subraceId);
  return draft.abilities[abilityId] + racial[abilityId];
}

export function getTotalAbilities(
  draft: Pick<CharacterDraft, "abilities" | "raceId" | "subraceId">,
): Record<AbilityId, number> {
  const racial = getRacialAbilityBonuses(draft.raceId, draft.subraceId);
  return {
    strength: draft.abilities.strength + racial.strength,
    dexterity: draft.abilities.dexterity + racial.dexterity,
    constitution: draft.abilities.constitution + racial.constitution,
    intelligence: draft.abilities.intelligence + racial.intelligence,
    wisdom: draft.abilities.wisdom + racial.wisdom,
    charisma: draft.abilities.charisma + racial.charisma,
  };
}

export function getRaceSpeed(raceId: string, subraceId: string): number {
  const subrace = subraceId ? subraceTraits[subraceId] : undefined;
  if (subrace?.speed != null) return subrace.speed;
  return raceTraits[raceId]?.speed ?? 30;
}

export function getFixedRacialSkills(
  raceId: string,
  subraceId: string,
): string[] {
  const race = raceTraits[raceId];
  const subrace = subraceId ? subraceTraits[subraceId] : undefined;
  return [
    ...(race?.skillProficiencies ?? []),
    ...(subrace?.skillProficiencies ?? []),
  ];
}

export function getClassSavingThrows(classId: string): AbilityId[] {
  return classTraits[classId]?.savingThrows ?? [];
}

export function buildSavingThrowsForClass(
  classId: string,
): SavingThrowProficiencies {
  const saves = getClassSavingThrows(classId);
  return {
    strength: saves.includes("strength"),
    dexterity: saves.includes("dexterity"),
    constitution: saves.includes("constitution"),
    intelligence: saves.includes("intelligence"),
    wisdom: saves.includes("wisdom"),
    charisma: saves.includes("charisma"),
  };
}

export function applyFixedRacialSkills(
  current: SkillProficiencies,
  raceId: string,
  subraceId: string,
  previousRaceId: string,
  previousSubraceId: string,
): SkillProficiencies {
  const next = { ...current };
  const previous = new Set(
    getFixedRacialSkills(previousRaceId, previousSubraceId),
  );
  const incoming = getFixedRacialSkills(raceId, subraceId);

  for (const skillId of previous) {
    if (!incoming.includes(skillId)) {
      next[skillId] = false;
    }
  }
  for (const skillId of incoming) {
    next[skillId] = true;
  }
  return next;
}

export function suggestedHitPoints(
  classId: string,
  constitutionScore: number,
  level: number,
): number {
  const hitDie = classTraits[classId]?.hitDie;
  if (!hitDie) return 0;
  const conMod = Math.floor((constitutionScore - 10) / 2);
  // Level 1: max hit die + CON. Later levels: average (die/2 + 1) + CON each.
  if (level <= 1) return hitDie + conMod;
  const perLevel = Math.floor(hitDie / 2) + 1 + conMod;
  return hitDie + conMod + (level - 1) * perLevel;
}

export function getAncestryNotes(
  raceId: string,
  subraceId: string,
  locale: Locale,
): string[] {
  const notes: string[] = [];
  const race = raceTraits[raceId];
  const subrace = subraceId ? subraceTraits[subraceId] : undefined;
  if (race?.notes) notes.push(race.notes[locale]);
  if (subrace?.notes) notes.push(subrace.notes[locale]);
  return notes;
}

export function getClassSkillHint(classId: string, locale: Locale): string | null {
  const traits = classTraits[classId];
  if (!traits) return null;
  return locale === "es"
    ? `Elige ${traits.skillChoiceCount} habilidades de la lista de clase (no se asignan solas).`
    : `Choose ${traits.skillChoiceCount} skills from the class list (not assigned automatically).`;
}

export function getSubclassNotes(
  subclassId: string,
  locale: Locale,
): string | null {
  const note = subclassTraits[subclassId]?.notes;
  return note ? note[locale] : null;
}

export function isClassSkillOption(classId: string, skillId: string): boolean {
  return classTraits[classId]?.skillOptions.includes(skillId) ?? false;
}
