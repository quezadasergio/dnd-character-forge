export type Locale = "es" | "en";

export type LocalizedName = {
  id: string;
  es: string;
  en: string;
};

export type DndClass = LocalizedName & {
  subclasses: LocalizedName[];
};

export type DndRace = LocalizedName & {
  subraces: LocalizedName[];
};

export const races: DndRace[] = [
  {
    id: "dragonborn",
    es: "Dracónido",
    en: "Dragonborn",
    subraces: [],
  },
  {
    id: "dwarf",
    es: "Enano",
    en: "Dwarf",
    subraces: [
      { id: "hill-dwarf", es: "Enano de las colinas", en: "Hill Dwarf" },
      { id: "mountain-dwarf", es: "Enano de las montañas", en: "Mountain Dwarf" },
    ],
  },
  {
    id: "elf",
    es: "Elfo",
    en: "Elf",
    subraces: [
      { id: "high-elf", es: "Alto elfo", en: "High Elf" },
      { id: "wood-elf", es: "Elfo de los bosques", en: "Wood Elf" },
      { id: "drow", es: "Elfo oscuro (drow)", en: "Dark Elf (Drow)" },
    ],
  },
  {
    id: "gnome",
    es: "Gnomo",
    en: "Gnome",
    subraces: [
      { id: "forest-gnome", es: "Gnomo de los bosques", en: "Forest Gnome" },
      { id: "rock-gnome", es: "Gnomo de la roca", en: "Rock Gnome" },
    ],
  },
  {
    id: "half-elf",
    es: "Medioelfo",
    en: "Half-Elf",
    subraces: [],
  },
  {
    id: "half-orc",
    es: "Mediorco",
    en: "Half-Orc",
    subraces: [],
  },
  {
    id: "halfling",
    es: "Mediano",
    en: "Halfling",
    subraces: [
      { id: "lightfoot", es: "Piesligeros", en: "Lightfoot" },
      { id: "stout", es: "Fornido", en: "Stout" },
    ],
  },
  {
    id: "human",
    es: "Humano",
    en: "Human",
    subraces: [
      { id: "human-standard", es: "Humano (estándar)", en: "Human (Standard)" },
      { id: "human-variant", es: "Humano (variante)", en: "Human (Variant)" },
    ],
  },
  {
    id: "tiefling",
    es: "Tiefling",
    en: "Tiefling",
    subraces: [],
  },
];

export const classes: DndClass[] = [
  {
    id: "barbarian",
    es: "Bárbaro",
    en: "Barbarian",
    subclasses: [
      { id: "berserker", es: "Senda del berserker", en: "Path of the Berserker" },
      { id: "totem-warrior", es: "Senda del guerrero tótem", en: "Path of the Totem Warrior" },
    ],
  },
  {
    id: "bard",
    es: "Bardo",
    en: "Bard",
    subclasses: [
      { id: "lore", es: "Colegio del saber", en: "College of Lore" },
      { id: "valor", es: "Colegio del valor", en: "College of Valor" },
    ],
  },
  {
    id: "cleric",
    es: "Clérigo",
    en: "Cleric",
    subclasses: [
      { id: "knowledge", es: "Dominio del conocimiento", en: "Knowledge Domain" },
      { id: "life", es: "Dominio de la vida", en: "Life Domain" },
      { id: "light", es: "Dominio de la luz", en: "Light Domain" },
      { id: "nature", es: "Dominio de la naturaleza", en: "Nature Domain" },
      { id: "tempest", es: "Dominio de la tempestad", en: "Tempest Domain" },
      { id: "trickery", es: "Dominio de la treta", en: "Trickery Domain" },
      { id: "war", es: "Dominio de la guerra", en: "War Domain" },
    ],
  },
  {
    id: "druid",
    es: "Druida",
    en: "Druid",
    subclasses: [
      { id: "land", es: "Círculo de la tierra", en: "Circle of the Land" },
      { id: "moon", es: "Círculo de la luna", en: "Circle of the Moon" },
    ],
  },
  {
    id: "fighter",
    es: "Guerrero",
    en: "Fighter",
    subclasses: [
      { id: "champion", es: "Campeón", en: "Champion" },
      { id: "battle-master", es: "Maestro de batalla", en: "Battle Master" },
      { id: "eldritch-knight", es: "Caballero arcano", en: "Eldritch Knight" },
    ],
  },
  {
    id: "monk",
    es: "Monje",
    en: "Monk",
    subclasses: [
      { id: "open-hand", es: "Camino de la mano abierta", en: "Way of the Open Hand" },
      { id: "shadow", es: "Camino de la sombra", en: "Way of Shadow" },
      { id: "four-elements", es: "Camino de los cuatro elementos", en: "Way of the Four Elements" },
    ],
  },
  {
    id: "paladin",
    es: "Paladín",
    en: "Paladin",
    subclasses: [
      { id: "devotion", es: "Juramento de devoción", en: "Oath of Devotion" },
      { id: "ancients", es: "Juramento de los ancestros", en: "Oath of the Ancients" },
      { id: "vengeance", es: "Juramento de venganza", en: "Oath of Vengeance" },
    ],
  },
  {
    id: "ranger",
    es: "Explorador",
    en: "Ranger",
    subclasses: [
      { id: "hunter", es: "Cazador", en: "Hunter" },
      { id: "beast-master", es: "Maestro de bestias", en: "Beast Master" },
    ],
  },
  {
    id: "rogue",
    es: "Pícaro",
    en: "Rogue",
    subclasses: [
      { id: "thief", es: "Ladrón", en: "Thief" },
      { id: "assassin", es: "Asesino", en: "Assassin" },
      { id: "arcane-trickster", es: "Embaucador arcano", en: "Arcane Trickster" },
    ],
  },
  {
    id: "sorcerer",
    es: "Hechicero",
    en: "Sorcerer",
    subclasses: [
      { id: "draconic", es: "Linaje dracónico", en: "Draconic Bloodline" },
      { id: "wild-magic", es: "Magia salvaje", en: "Wild Magic" },
    ],
  },
  {
    id: "warlock",
    es: "Brujo",
    en: "Warlock",
    subclasses: [
      { id: "archfey", es: "El Archihada", en: "The Archfey" },
      { id: "fiend", es: "El Infernal", en: "The Fiend" },
      { id: "great-old-one", es: "El Gran Antiguo", en: "The Great Old One" },
    ],
  },
  {
    id: "wizard",
    es: "Mago",
    en: "Wizard",
    subclasses: [
      { id: "abjuration", es: "Escuela de abjuración", en: "School of Abjuration" },
      { id: "conjuration", es: "Escuela de conjuración", en: "School of Conjuration" },
      { id: "divination", es: "Escuela de adivinación", en: "School of Divination" },
      { id: "enchantment", es: "Escuela de encantamiento", en: "School of Enchantment" },
      { id: "evocation", es: "Escuela de evocación", en: "School of Evocation" },
      { id: "illusion", es: "Escuela de ilusión", en: "School of Illusion" },
      { id: "necromancy", es: "Escuela de nigromancia", en: "School of Necromancy" },
      { id: "transmutation", es: "Escuela de transmutación", en: "School of Transmutation" },
    ],
  },
];

export const backgrounds: LocalizedName[] = [
  { id: "acolyte", es: "Acólito", en: "Acolyte" },
  { id: "charlatan", es: "Charlatán", en: "Charlatan" },
  { id: "criminal", es: "Criminal", en: "Criminal" },
  { id: "entertainer", es: "Artista", en: "Entertainer" },
  { id: "folk-hero", es: "Héroe del pueblo", en: "Folk Hero" },
  { id: "guild-artisan", es: "Artesano gremial", en: "Guild Artisan" },
  { id: "hermit", es: "Ermitaño", en: "Hermit" },
  { id: "noble", es: "Noble", en: "Noble" },
  { id: "outlander", es: "Forastero", en: "Outlander" },
  { id: "sage", es: "Sabio", en: "Sage" },
  { id: "sailor", es: "Marinero", en: "Sailor" },
  { id: "soldier", es: "Soldado", en: "Soldier" },
  { id: "urchin", es: "Pillo", en: "Urchin" },
];

export const alignments: LocalizedName[] = [
  { id: "lg", es: "Legal bueno", en: "Lawful Good" },
  { id: "ng", es: "Neutral bueno", en: "Neutral Good" },
  { id: "cg", es: "Caótico bueno", en: "Chaotic Good" },
  { id: "ln", es: "Legal neutral", en: "Lawful Neutral" },
  { id: "n", es: "Neutral", en: "True Neutral" },
  { id: "cn", es: "Caótico neutral", en: "Chaotic Neutral" },
  { id: "le", es: "Legal maligno", en: "Lawful Evil" },
  { id: "ne", es: "Neutral maligno", en: "Neutral Evil" },
  { id: "ce", es: "Caótico maligno", en: "Chaotic Evil" },
];

export const abilityScores = [
  { id: "strength", es: "Fuerza", en: "Strength", abbr: { es: "FUE", en: "STR" } },
  { id: "dexterity", es: "Destreza", en: "Dexterity", abbr: { es: "DES", en: "DEX" } },
  { id: "constitution", es: "Constitución", en: "Constitution", abbr: { es: "CON", en: "CON" } },
  { id: "intelligence", es: "Inteligencia", en: "Intelligence", abbr: { es: "INT", en: "INT" } },
  { id: "wisdom", es: "Sabiduría", en: "Wisdom", abbr: { es: "SAB", en: "WIS" } },
  { id: "charisma", es: "Carisma", en: "Charisma", abbr: { es: "CAR", en: "CHA" } },
] as const;

export type AbilityId = (typeof abilityScores)[number]["id"];

export type SkillDefinition = LocalizedName & {
  abilityId: AbilityId;
};

/** Skills linked to each ability score (PHB / SRD). Constitution has none. */
export const skills: SkillDefinition[] = [
  { id: "athletics", es: "Atletismo", en: "Athletics", abilityId: "strength" },
  { id: "acrobatics", es: "Acrobacias", en: "Acrobatics", abilityId: "dexterity" },
  {
    id: "sleight-of-hand",
    es: "Juego de manos",
    en: "Sleight of Hand",
    abilityId: "dexterity",
  },
  { id: "stealth", es: "Sigilo", en: "Stealth", abilityId: "dexterity" },
  { id: "arcana", es: "Arcano", en: "Arcana", abilityId: "intelligence" },
  { id: "history", es: "Historia", en: "History", abilityId: "intelligence" },
  {
    id: "investigation",
    es: "Investigación",
    en: "Investigation",
    abilityId: "intelligence",
  },
  { id: "nature", es: "Naturaleza", en: "Nature", abilityId: "intelligence" },
  { id: "religion", es: "Religión", en: "Religion", abilityId: "intelligence" },
  {
    id: "animal-handling",
    es: "Trato con animales",
    en: "Animal Handling",
    abilityId: "wisdom",
  },
  { id: "insight", es: "Perspicacia", en: "Insight", abilityId: "wisdom" },
  { id: "medicine", es: "Medicina", en: "Medicine", abilityId: "wisdom" },
  { id: "perception", es: "Percepción", en: "Perception", abilityId: "wisdom" },
  { id: "survival", es: "Supervivencia", en: "Survival", abilityId: "wisdom" },
  { id: "deception", es: "Engaño", en: "Deception", abilityId: "charisma" },
  {
    id: "intimidation",
    es: "Intimidación",
    en: "Intimidation",
    abilityId: "charisma",
  },
  {
    id: "performance",
    es: "Interpretación",
    en: "Performance",
    abilityId: "charisma",
  },
  { id: "persuasion", es: "Persuasión", en: "Persuasion", abilityId: "charisma" },
];

export const skillIds = skills.map((skill) => skill.id);

export function skillsForAbility(abilityId: AbilityId): SkillDefinition[] {
  return skills.filter((skill) => skill.abilityId === abilityId);
}

export function labelOf(item: LocalizedName, locale: Locale): string {
  return item[locale];
}

export function proficiencyBonus(level: number): number {
  return Math.ceil(level / 4) + 1;
}

export function abilityModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

export function formatSigned(value: number): string {
  return value >= 0 ? `+${value}` : `${value}`;
}

/** skill bonus = ability modifier + proficiency (or 2× with expertise) */
export function skillBonus(
  abilityScore: number,
  level: number,
  proficient: boolean,
  expertise = false,
): number {
  const mod = abilityModifier(abilityScore);
  if (!proficient) return mod;
  const bonus = proficiencyBonus(level);
  return mod + (expertise ? bonus * 2 : bonus);
}

/** saving throw = ability modifier + proficiency if proficient */
export function savingThrowBonus(
  abilityScore: number,
  level: number,
  proficient: boolean,
): number {
  const mod = abilityModifier(abilityScore);
  return proficient ? mod + proficiencyBonus(level) : mod;
}
