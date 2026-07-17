"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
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
import { downloadCharacterPdf } from "@/lib/dnd5e/pdf";
import {
  loadCharacterDraft,
  saveCharacterDraft,
} from "@/lib/dnd5e/storage";
import {
  emptyCharacterDraft,
  type CharacterDraft,
} from "@/lib/dnd5e/types";

const fieldClass =
  "w-full rounded-md border border-[#03AACD]/35 bg-white px-3 py-2.5 text-sm text-black outline-none transition focus:border-[#337DD1] focus:ring-2 focus:ring-[#03AACD]/25";

const labelClass = "mb-1.5 block text-sm font-bold text-black/80";

const sectionClass =
  "animate-fade-up rounded-xl border border-[#03AACD]/20 bg-white/80 p-5 shadow-sm backdrop-blur-sm sm:p-6";

const secondaryBtnClass =
  "rounded-md border border-[#337DD1] bg-white px-6 py-3 text-base font-bold text-[#337DD1] shadow-sm transition hover:border-[#C60A04] hover:text-[#C60A04] active:scale-[0.98]";

export default function CharacterForm() {
  const { locale, t, toggleLocale } = useLocale();
  const [draft, setDraft] = useState<CharacterDraft>(emptyCharacterDraft);
  const [status, setStatus] = useState<"idle" | "saved" | "loaded" | "missing">(
    "idle",
  );

  const selectedRace = useMemo(
    () => races.find((race) => race.id === draft.raceId),
    [draft.raceId],
  );

  const selectedClass = useMemo(
    () => classes.find((dndClass) => dndClass.id === draft.classId),
    [draft.classId],
  );

  const bonus = proficiencyBonus(draft.level);

  function updateField<K extends keyof CharacterDraft>(
    key: K,
    value: CharacterDraft[K],
  ) {
    setStatus("idle");
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function updateAbility(
    key: keyof CharacterDraft["abilities"],
    value: number,
  ) {
    setStatus("idle");
    setDraft((prev) => ({
      ...prev,
      abilities: {
        ...prev.abilities,
        [key]: value,
      },
    }));
  }

  function handleRaceChange(raceId: string) {
    setStatus("idle");
    setDraft((prev) => ({
      ...prev,
      raceId,
      subraceId: "",
    }));
  }

  function handleClassChange(classId: string) {
    setStatus("idle");
    setDraft((prev) => ({
      ...prev,
      classId,
      subclassId: "",
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveCharacterDraft(draft);
    setStatus("saved");
  }

  function handleLoad() {
    const loaded = loadCharacterDraft();
    if (!loaded) {
      setStatus("missing");
      return;
    }
    setDraft(loaded);
    setStatus("loaded");
  }

  function handleExportPdf() {
    downloadCharacterPdf(draft, locale);
  }

  const statusMessage =
    status === "saved"
      ? t.savedDraft
      : status === "loaded"
        ? t.loadedDraft
        : status === "missing"
          ? t.noSavedDraft
          : null;

  return (
    <div className="relative min-h-full flex-1 bg-gradient-to-br from-white via-[#E0DD8E]/20 to-[#02B9CC]/15 font-sans">
      <header className="sticky top-0 z-30 border-b border-[#03AACD]/15 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <Link
              href="/"
              className="text-sm font-bold text-[#337DD1] transition hover:text-[#C60A04]"
            >
              ← {t.backHome}
            </Link>
            <h1 className="truncate text-xl font-black tracking-tight text-black sm:text-2xl">
              {t.createTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.langAria}
            className="shrink-0 rounded-md border border-[#03AACD]/40 bg-white px-4 py-2 text-sm font-bold tracking-wide text-[#337DD1] shadow-sm transition hover:border-[#C60A04] hover:text-[#C60A04] active:scale-[0.98]"
          >
            {t.langLabel}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <p className="animate-fade-in mb-8 max-w-2xl text-base text-black/70">
          {t.createSubtitle}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <section className={sectionClass}>
            <h2 className="mb-4 text-lg font-black text-[#C60A04]">
              {t.sectionIdentity}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className={labelClass}>
                  {t.name}
                </label>
                <input
                  id="name"
                  required
                  value={draft.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className={fieldClass}
                  placeholder="..."
                />
              </div>

              <div>
                <label htmlFor="race" className={labelClass}>
                  {t.race}
                </label>
                <select
                  id="race"
                  required
                  value={draft.raceId}
                  onChange={(e) => handleRaceChange(e.target.value)}
                  className={fieldClass}
                >
                  <option value="">{t.selectPlaceholder}</option>
                  {races.map((race) => (
                    <option key={race.id} value={race.id}>
                      {labelOf(race, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="subrace" className={labelClass}>
                  {t.subrace}
                </label>
                <select
                  id="subrace"
                  value={draft.subraceId}
                  onChange={(e) => updateField("subraceId", e.target.value)}
                  disabled={!selectedRace || selectedRace.subraces.length === 0}
                  className={`${fieldClass} disabled:cursor-not-allowed disabled:bg-black/5`}
                >
                  <option value="">
                    {!selectedRace || selectedRace.subraces.length === 0
                      ? t.noSubrace
                      : t.selectPlaceholder}
                  </option>
                  {selectedRace?.subraces.map((subrace) => (
                    <option key={subrace.id} value={subrace.id}>
                      {labelOf(subrace, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="class" className={labelClass}>
                  {t.class}
                </label>
                <select
                  id="class"
                  required
                  value={draft.classId}
                  onChange={(e) => handleClassChange(e.target.value)}
                  className={fieldClass}
                >
                  <option value="">{t.selectPlaceholder}</option>
                  {classes.map((dndClass) => (
                    <option key={dndClass.id} value={dndClass.id}>
                      {labelOf(dndClass, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="subclass" className={labelClass}>
                  {t.subclass}
                </label>
                <select
                  id="subclass"
                  required
                  value={draft.subclassId}
                  onChange={(e) => updateField("subclassId", e.target.value)}
                  disabled={!selectedClass}
                  className={`${fieldClass} disabled:cursor-not-allowed disabled:bg-black/5`}
                >
                  <option value="">
                    {selectedClass ? t.selectPlaceholder : t.selectClassFirst}
                  </option>
                  {selectedClass?.subclasses.map((subclass) => (
                    <option key={subclass.id} value={subclass.id}>
                      {labelOf(subclass, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="level" className={labelClass}>
                  {t.level}
                </label>
                <input
                  id="level"
                  type="number"
                  min={1}
                  max={20}
                  required
                  value={draft.level}
                  onChange={(e) =>
                    updateField("level", Number(e.target.value) || 1)
                  }
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="background" className={labelClass}>
                  {t.background}
                </label>
                <select
                  id="background"
                  required
                  value={draft.backgroundId}
                  onChange={(e) => updateField("backgroundId", e.target.value)}
                  className={fieldClass}
                >
                  <option value="">{t.selectPlaceholder}</option>
                  {backgrounds.map((background) => (
                    <option key={background.id} value={background.id}>
                      {labelOf(background, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="alignment" className={labelClass}>
                  {t.alignment}
                </label>
                <select
                  id="alignment"
                  required
                  value={draft.alignmentId}
                  onChange={(e) => updateField("alignmentId", e.target.value)}
                  className={fieldClass}
                >
                  <option value="">{t.selectPlaceholder}</option>
                  {alignments.map((alignment) => (
                    <option key={alignment.id} value={alignment.id}>
                      {labelOf(alignment, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="xp" className={labelClass}>
                  {t.experience}
                </label>
                <input
                  id="xp"
                  type="number"
                  min={0}
                  value={draft.experiencePoints}
                  onChange={(e) =>
                    updateField("experiencePoints", Number(e.target.value) || 0)
                  }
                  className={fieldClass}
                />
              </div>

              <div className="flex items-end">
                <p className="w-full rounded-md border border-[#E0DD8E] bg-[#E0DD8E]/30 px-3 py-2.5 text-sm font-bold text-black">
                  {t.proficiencyBonus}: +{bonus}
                </p>
              </div>
            </div>
          </section>

          <section className={sectionClass} style={{ animationDelay: "80ms" }}>
            <h2 className="mb-4 text-lg font-black text-[#C60A04]">
              {t.sectionAbilities}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {abilityScores.map((ability) => {
                const score =
                  draft.abilities[
                    ability.id as keyof CharacterDraft["abilities"]
                  ];
                const mod = abilityModifier(score);
                return (
                  <div
                    key={ability.id}
                    className="rounded-lg border border-[#337DD1]/20 bg-gradient-to-b from-white to-[#03AACD]/5 p-3 text-center"
                  >
                    <label
                      htmlFor={ability.id}
                      className="mb-2 block text-xs font-black uppercase tracking-wide text-[#337DD1]"
                    >
                      {ability.abbr[locale]}
                    </label>
                    <input
                      id={ability.id}
                      type="number"
                      min={1}
                      max={30}
                      value={score}
                      onChange={(e) =>
                        updateAbility(
                          ability.id as keyof CharacterDraft["abilities"],
                          Number(e.target.value) || 0,
                        )
                      }
                      className={`${fieldClass} text-center text-lg font-black`}
                    />
                    <p className="mt-2 text-sm font-bold text-black/70">
                      {t.modifier} {mod >= 0 ? `+${mod}` : mod}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className={sectionClass} style={{ animationDelay: "120ms" }}>
            <h2 className="mb-4 text-lg font-black text-[#C60A04]">
              {t.sectionCombat}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="hp" className={labelClass}>
                  {t.hitPoints}
                </label>
                <input
                  id="hp"
                  type="number"
                  min={0}
                  value={draft.hitPointsMax}
                  onChange={(e) =>
                    updateField("hitPointsMax", Number(e.target.value) || 0)
                  }
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="ac" className={labelClass}>
                  {t.armorClass}
                </label>
                <input
                  id="ac"
                  type="number"
                  min={0}
                  value={draft.armorClass}
                  onChange={(e) =>
                    updateField("armorClass", Number(e.target.value) || 0)
                  }
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="speed" className={labelClass}>
                  {t.speed}
                </label>
                <input
                  id="speed"
                  type="number"
                  min={0}
                  value={draft.speed}
                  onChange={(e) =>
                    updateField("speed", Number(e.target.value) || 0)
                  }
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="initiative" className={labelClass}>
                  {t.initiative}
                </label>
                <input
                  id="initiative"
                  type="number"
                  value={draft.initiative}
                  onChange={(e) =>
                    updateField("initiative", Number(e.target.value) || 0)
                  }
                  className={fieldClass}
                />
              </div>
            </div>
          </section>

          <section className={sectionClass} style={{ animationDelay: "160ms" }}>
            <h2 className="mb-4 text-lg font-black text-[#C60A04]">
              {t.sectionAppearance}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(
                [
                  ["age", t.age],
                  ["height", t.height],
                  ["weight", t.weight],
                  ["eyes", t.eyes],
                  ["skin", t.skin],
                  ["hair", t.hair],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label htmlFor={key} className={labelClass}>
                    {label}
                  </label>
                  <input
                    id={key}
                    value={draft[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                    className={fieldClass}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className={sectionClass} style={{ animationDelay: "200ms" }}>
            <h2 className="mb-4 text-lg font-black text-[#C60A04]">
              {t.sectionPersonality}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["personalityTraits", t.personalityTraits],
                  ["ideals", t.ideals],
                  ["bonds", t.bonds],
                  ["flaws", t.flaws],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label htmlFor={key} className={labelClass}>
                    {label}
                  </label>
                  <textarea
                    id={key}
                    rows={3}
                    value={draft[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                    className={`${fieldClass} resize-y`}
                  />
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-col items-start gap-3 pb-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="submit"
                className="rounded-md bg-[#C60A04] px-8 py-3 text-base font-bold text-white shadow-[0_8px_24px_rgba(198,10,4,0.28)] transition hover:bg-[#a30803] active:scale-[0.98]"
              >
                {t.saveDraft}
              </button>
              <button
                type="button"
                onClick={handleLoad}
                className={secondaryBtnClass}
              >
                {t.loadDraft}
              </button>
              <button
                type="button"
                onClick={handleExportPdf}
                className={secondaryBtnClass}
              >
                {t.exportPdf}
              </button>
            </div>
            {statusMessage ? (
              <p
                className={`animate-fade-in text-sm font-bold ${
                  status === "missing" ? "text-[#C60A04]" : "text-[#02B9CC]"
                }`}
              >
                {statusMessage}
              </p>
            ) : null}
          </div>
        </form>
      </main>
    </div>
  );
}
