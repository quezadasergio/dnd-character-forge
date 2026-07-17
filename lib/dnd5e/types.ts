import type { AbilityId } from "@/lib/dnd5e/data";
import { skillIds } from "@/lib/dnd5e/data";

export type SkillProficiencies = Record<string, boolean>;
export type SavingThrowProficiencies = Record<AbilityId, boolean>;

export type CharacterDraft = {
  name: string;
  raceId: string;
  subraceId: string;
  classId: string;
  subclassId: string;
  level: number;
  backgroundId: string;
  alignmentId: string;
  experiencePoints: number;
  abilities: {
    strength: number;
    dexterity: number;
    constitution: number;
    intelligence: number;
    wisdom: number;
    charisma: number;
  };
  skillProficiencies: SkillProficiencies;
  skillExpertise: SkillProficiencies;
  savingThrowProficiencies: SavingThrowProficiencies;
  hitPointsMax: number;
  armorClass: number;
  speed: number;
  initiative: number;
  age: string;
  height: string;
  weight: string;
  eyes: string;
  skin: string;
  hair: string;
  personalityTraits: string;
  ideals: string;
  bonds: string;
  flaws: string;
};

function emptySkillFlags(): SkillProficiencies {
  return Object.fromEntries(skillIds.map((id) => [id, false]));
}

function emptySavingThrows(): SavingThrowProficiencies {
  return {
    strength: false,
    dexterity: false,
    constitution: false,
    intelligence: false,
    wisdom: false,
    charisma: false,
  };
}

export const emptyCharacterDraft = (): CharacterDraft => ({
  name: "",
  raceId: "",
  subraceId: "",
  classId: "",
  subclassId: "",
  level: 1,
  backgroundId: "",
  alignmentId: "",
  experiencePoints: 0,
  abilities: {
    strength: 10,
    dexterity: 10,
    constitution: 10,
    intelligence: 10,
    wisdom: 10,
    charisma: 10,
  },
  skillProficiencies: emptySkillFlags(),
  skillExpertise: emptySkillFlags(),
  savingThrowProficiencies: emptySavingThrows(),
  hitPointsMax: 0,
  armorClass: 10,
  speed: 30,
  initiative: 0,
  age: "",
  height: "",
  weight: "",
  eyes: "",
  skin: "",
  hair: "",
  personalityTraits: "",
  ideals: "",
  bonds: "",
  flaws: "",
});
