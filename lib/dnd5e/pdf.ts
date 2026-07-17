import { jsPDF } from "jspdf";
import type { Locale } from "@/lib/i18n";
import { copy } from "@/lib/i18n";
import {
  abilityModifier,
  abilityScores,
  alignments,
  backgrounds,
  classes,
  labelOf,
  proficiencyBonus,
  races,
} from "@/lib/dnd5e/data";
import type { CharacterDraft } from "@/lib/dnd5e/types";

function findLabel(
  items: { id: string; es: string; en: string }[],
  id: string,
  locale: Locale,
  fallback: string,
): string {
  const item = items.find((entry) => entry.id === id);
  return item ? labelOf(item, locale) : fallback || "—";
}

function formatMod(score: number): string {
  const mod = abilityModifier(score);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function downloadCharacterPdf(
  draft: CharacterDraft,
  locale: Locale,
): void {
  const t = copy[locale];
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const margin = 48;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const race = races.find((item) => item.id === draft.raceId);
  const dndClass = classes.find((item) => item.id === draft.classId);
  const subrace = race?.subraces.find((item) => item.id === draft.subraceId);
  const subclass = dndClass?.subclasses.find(
    (item) => item.id === draft.subclassId,
  );

  function ensureSpace(needed = 24) {
    if (y + needed > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage();
      y = margin;
    }
  }

  function heading(text: string) {
    ensureSpace(36);
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(198, 10, 4);
    doc.text(text, margin, y);
    y += 8;
    doc.setDrawColor(3, 170, 205);
    doc.setLineWidth(1);
    doc.line(margin, y, margin + maxWidth, y);
    y += 16;
    doc.setTextColor(20, 20, 20);
  }

  function line(label: string, value: string) {
    ensureSpace(20);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`${label}:`, margin, y);
    doc.setFont("helvetica", "normal");
    const wrapped = doc.splitTextToSize(value || "—", maxWidth - 140);
    doc.text(wrapped, margin + 140, y);
    y += Math.max(16, wrapped.length * 13);
  }

  function paragraph(label: string, value: string) {
    ensureSpace(28);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(label, margin, y);
    y += 14;
    doc.setFont("helvetica", "normal");
    const wrapped = doc.splitTextToSize(value || "—", maxWidth);
    ensureSpace(wrapped.length * 13 + 8);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 13 + 8;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(51, 125, 209);
  doc.text("D&D Character Forge", margin, y);
  y += 28;

  doc.setFontSize(16);
  doc.setTextColor(20, 20, 20);
  doc.text(draft.name || t.name, margin, y);
  y += 10;
  doc.setDrawColor(224, 221, 142);
  doc.setLineWidth(2);
  doc.line(margin, y, margin + maxWidth, y);
  y += 22;

  heading(t.sectionIdentity);
  line(t.race, findLabel(races, draft.raceId, locale, ""));
  line(
    t.subrace,
    subrace ? labelOf(subrace, locale) : t.noSubrace,
  );
  line(t.class, findLabel(classes, draft.classId, locale, ""));
  line(
    t.subclass,
    subclass ? labelOf(subclass, locale) : "—",
  );
  line(t.level, String(draft.level));
  line(t.background, findLabel(backgrounds, draft.backgroundId, locale, ""));
  line(t.alignment, findLabel(alignments, draft.alignmentId, locale, ""));
  line(t.experience, String(draft.experiencePoints));
  line(t.proficiencyBonus, `+${proficiencyBonus(draft.level)}`);

  heading(t.sectionAbilities);
  for (const ability of abilityScores) {
    const score =
      draft.abilities[ability.id as keyof CharacterDraft["abilities"]];
    line(
      `${ability[locale]} (${ability.abbr[locale]})`,
      `${score} (${t.modifier} ${formatMod(score)})`,
    );
  }

  heading(t.sectionCombat);
  line(t.hitPoints, String(draft.hitPointsMax));
  line(t.armorClass, String(draft.armorClass));
  line(t.speed, String(draft.speed));
  line(t.initiative, String(draft.initiative));

  heading(t.sectionAppearance);
  line(t.age, draft.age);
  line(t.height, draft.height);
  line(t.weight, draft.weight);
  line(t.eyes, draft.eyes);
  line(t.skin, draft.skin);
  line(t.hair, draft.hair);

  heading(t.sectionPersonality);
  paragraph(t.personalityTraits, draft.personalityTraits);
  paragraph(t.ideals, draft.ideals);
  paragraph(t.bonds, draft.bonds);
  paragraph(t.flaws, draft.flaws);

  const safeName = (draft.name || "character")
    .trim()
    .replace(/[^\w\-]+/g, "_")
    .slice(0, 40);
  doc.save(`${safeName || "character"}.pdf`);
}
