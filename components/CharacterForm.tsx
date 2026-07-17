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
  formatSigned,
  labelOf,
  proficiencyBonus,
  races,
  savingThrowBonus,
  skillBonus,
  skillsForAbility,
  type AbilityId,
} from "@/lib/dnd5e/data";
import {
  applyFixedRacialSkills,
  buildSavingThrowsForClass,
  getAncestryNotes,
  getClassSkillHint,
  getRacialAbilityBonuses,
  getRaceSpeed,
  getSubclassNotes,
  getTotalAbilityScore,
  isClassSkillOption,
  suggestedHitPoints,
} from "@/lib/dnd5e/modifiers";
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

  const racialBonuses = useMemo(
    () => getRacialAbilityBonuses(draft.raceId, draft.subraceId),
    [draft.raceId, draft.subraceId],
  );

  const ancestryNotes = useMemo(
    () => getAncestryNotes(draft.raceId, draft.subraceId, locale),
    [draft.raceId, draft.subraceId, locale],
  );

  const classSkillHint = useMemo(
    () => getClassSkillHint(draft.classId, locale),
    [draft.classId, locale],
  );

  const subclassNote = useMemo(
    () => getSubclassNotes(draft.subclassId, locale),
    [draft.subclassId, locale],
  );

  const suggestedHp = useMemo(() => {
    if (!draft.classId) return null;
    return suggestedHitPoints(
      draft.classId,
      getTotalAbilityScore(draft, "constitution"),
      draft.level,
    );
  }, [draft]);

  const bonus = proficiencyBonus(draft.level);

  function syncDerivedStats(
    next: CharacterDraft,
    options?: { refreshHp?: boolean },
  ): CharacterDraft {
    const dexTotal = getTotalAbilityScore(next, "dexterity");
    const conTotal = getTotalAbilityScore(next, "constitution");
    return {
      ...next,
      speed: next.raceId
        ? getRaceSpeed(next.raceId, next.subraceId)
        : next.speed,
      initiative: abilityModifier(dexTotal),
      hitPointsMax:
        options?.refreshHp && next.classId
          ? suggestedHitPoints(next.classId, conTotal, next.level)
          : next.hitPointsMax,
    };
  }

  function updateField<K extends keyof CharacterDraft>(
    key: K,
    value: CharacterDraft[K],
  ) {
    setStatus("idle");
    setDraft((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "level") {
        return syncDerivedStats(next, { refreshHp: Boolean(next.classId) });
      }
      return next;
    });
  }

  function updateAbility(
    key: keyof CharacterDraft["abilities"],
    value: number,
  ) {
    setStatus("idle");
    setDraft((prev) =>
      syncDerivedStats({
        ...prev,
        abilities: {
          ...prev.abilities,
          [key]: value,
        },
      }),
    );
  }

  function toggleSkillProficiency(skillId: string) {
    setStatus("idle");
    setDraft((prev) => {
      const proficient = !prev.skillProficiencies[skillId];
      return {
        ...prev,
        skillProficiencies: {
          ...prev.skillProficiencies,
          [skillId]: proficient,
        },
        skillExpertise: {
          ...prev.skillExpertise,
          [skillId]: proficient ? prev.skillExpertise[skillId] : false,
        },
      };
    });
  }

  function toggleSkillExpertise(skillId: string) {
    setStatus("idle");
    setDraft((prev) => {
      const expertise = !prev.skillExpertise[skillId];
      return {
        ...prev,
        skillExpertise: {
          ...prev.skillExpertise,
          [skillId]: expertise,
        },
        skillProficiencies: {
          ...prev.skillProficiencies,
          [skillId]: expertise ? true : prev.skillProficiencies[skillId],
        },
      };
    });
  }

  function toggleSavingThrow(abilityId: AbilityId) {
    setStatus("idle");
    setDraft((prev) => ({
      ...prev,
      savingThrowProficiencies: {
        ...prev.savingThrowProficiencies,
        [abilityId]: !prev.savingThrowProficiencies[abilityId],
      },
    }));
  }

  function handleRaceChange(raceId: string) {
    setStatus("idle");
    setDraft((prev) =>
      syncDerivedStats({
        ...prev,
        raceId,
        subraceId: "",
        skillProficiencies: applyFixedRacialSkills(
          prev.skillProficiencies,
          raceId,
          "",
          prev.raceId,
          prev.subraceId,
        ),
      }),
    );
  }

  function handleSubraceChange(subraceId: string) {
    setStatus("idle");
    setDraft((prev) =>
      syncDerivedStats({
        ...prev,
        subraceId,
        skillProficiencies: applyFixedRacialSkills(
          prev.skillProficiencies,
          prev.raceId,
          subraceId,
          prev.raceId,
          prev.subraceId,
        ),
      }),
    );
  }

  function handleClassChange(classId: string) {
    setStatus("idle");
    setDraft((prev) =>
      syncDerivedStats(
        {
          ...prev,
          classId,
          subclassId: "",
          savingThrowProficiencies: buildSavingThrowsForClass(classId),
        },
        { refreshHp: true },
      ),
    );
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
    setDraft(syncDerivedStats(loaded));
    setStatus("loaded");
  }

  function handleExportPdf() {
    downloadCharacterPdf(draft, locale);
  }

  function applySuggestedHp() {
    if (suggestedHp == null) return;
    setStatus("idle");
    setDraft((prev) => ({ ...prev, hitPointsMax: suggestedHp }));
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
                  onChange={(e) => handleSubraceChange(e.target.value)}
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
                <p className="mt-1 text-xs text-black/50">{t.alignmentNote}</p>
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

            {(ancestryNotes.length > 0 || classSkillHint || subclassNote) && (
              <div className="mt-4 space-y-2 rounded-lg border border-[#03AACD]/20 bg-[#03AACD]/5 px-4 py-3 text-sm text-black/75">
                {ancestryNotes.length > 0 ? (
                  <div>
                    <p className="mb-1 font-bold text-[#337DD1]">
                      {t.ancestryNotesTitle}
                    </p>
                    <ul className="list-disc space-y-1 pl-5">
                      {ancestryNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {classSkillHint ? <p>{classSkillHint}</p> : null}
                {subclassNote ? <p>{subclassNote}</p> : null}
              </div>
            )}
          </section>

          <section className={sectionClass} style={{ animationDelay: "80ms" }}>
            <h2 className="mb-2 text-lg font-black text-[#C60A04]">
              {t.sectionAbilities}
            </h2>
            <p className="mb-4 text-sm text-black/60">{t.abilitiesBaseHint}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {abilityScores.map((ability) => {
                const base = draft.abilities[ability.id];
                const racial = racialBonuses[ability.id];
                const total = base + racial;
                const mod = abilityModifier(total);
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
                      value={base}
                      onChange={(e) =>
                        updateAbility(ability.id, Number(e.target.value) || 0)
                      }
                      className={`${fieldClass} text-center text-lg font-black`}
                    />
                    <p className="mt-2 text-xs font-bold text-[#02B9CC]">
                      {t.racialBonus} {formatSigned(racial)}
                    </p>
                    <p className="text-sm font-black text-black">
                      {t.totalScore} {total}
                    </p>
                    <p className="text-sm font-bold text-black/70">
                      {t.modifier} {formatSigned(mod)}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className={sectionClass} style={{ animationDelay: "100ms" }}>
            <h2 className="mb-2 text-lg font-black text-[#C60A04]">
              {t.sectionSavingThrows}
            </h2>
            <p className="mb-4 text-sm text-black/60">{t.savingThrowsHint}</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {abilityScores.map((ability) => {
                const score = getTotalAbilityScore(draft, ability.id);
                const proficient = draft.savingThrowProficiencies[ability.id];
                const total = savingThrowBonus(score, draft.level, proficient);
                return (
                  <label
                    key={`save-${ability.id}`}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#03AACD]/25 bg-white px-3 py-2.5"
                  >
                    <span className="flex items-center gap-2 text-sm font-bold text-black/80">
                      <input
                        type="checkbox"
                        checked={proficient}
                        onChange={() => toggleSavingThrow(ability.id)}
                        className="size-4 accent-[#C60A04]"
                      />
                      {ability[locale]}
                    </span>
                    <span className="font-black text-[#337DD1]">
                      {formatSigned(total)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          <section className={sectionClass} style={{ animationDelay: "110ms" }}>
            <h2 className="mb-2 text-lg font-black text-[#C60A04]">
              {t.sectionSkills}
            </h2>
            <p className="mb-4 text-sm text-black/60">{t.skillsHint}</p>
            <div className="grid gap-4 lg:grid-cols-2">
              {abilityScores.map((ability) => {
                const linked = skillsForAbility(ability.id);
                return (
                  <div
                    key={`skills-${ability.id}`}
                    className="rounded-lg border border-[#337DD1]/15 bg-gradient-to-b from-white to-[#E0DD8E]/15 p-4"
                  >
                    <h3 className="mb-3 text-sm font-black uppercase tracking-wide text-[#337DD1]">
                      {ability[locale]} ({ability.abbr[locale]})
                    </h3>
                    {linked.length === 0 ? (
                      <p className="text-sm text-black/50">
                        {t.noSkillsForAbility}
                      </p>
                    ) : (
                      <ul className="flex flex-col gap-2">
                        {linked.map((skill) => {
                          const score = getTotalAbilityScore(
                            draft,
                            skill.abilityId,
                          );
                          const proficient =
                            !!draft.skillProficiencies[skill.id];
                          const expertise = !!draft.skillExpertise[skill.id];
                          const total = skillBonus(
                            score,
                            draft.level,
                            proficient,
                            expertise,
                          );
                          const classOption = isClassSkillOption(
                            draft.classId,
                            skill.id,
                          );
                          return (
                            <li
                              key={skill.id}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-black/5 bg-white/80 px-2.5 py-2"
                            >
                              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
                                <label className="flex items-center gap-1.5 text-xs font-bold text-black/70">
                                  <input
                                    type="checkbox"
                                    checked={proficient}
                                    onChange={() =>
                                      toggleSkillProficiency(skill.id)
                                    }
                                    className="size-3.5 accent-[#C60A04]"
                                  />
                                  {t.proficient}
                                </label>
                                <label className="flex items-center gap-1.5 text-xs font-bold text-black/70">
                                  <input
                                    type="checkbox"
                                    checked={expertise}
                                    onChange={() =>
                                      toggleSkillExpertise(skill.id)
                                    }
                                    className="size-3.5 accent-[#03AACD]"
                                  />
                                  {t.expertise}
                                </label>
                                <span className="text-sm font-bold text-black">
                                  {labelOf(skill, locale)}
                                  {classOption ? (
                                    <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-[#337DD1]">
                                      {t.classSkillOption}
                                    </span>
                                  ) : null}
                                </span>
                              </div>
                              <span className="font-black text-[#C60A04]">
                                {formatSigned(total)}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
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
                {suggestedHp != null ? (
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-black/55">
                    <span>
                      {t.autoHpHint}: {suggestedHp}
                    </span>
                    <button
                      type="button"
                      onClick={applySuggestedHp}
                      className="font-bold text-[#337DD1] underline underline-offset-2 hover:text-[#C60A04]"
                    >
                      {t.applySuggestedHp}
                    </button>
                  </div>
                ) : null}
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
                  readOnly
                  value={draft.speed}
                  className={`${fieldClass} bg-black/5`}
                />
              </div>
              <div>
                <label htmlFor="initiative" className={labelClass}>
                  {t.initiative}
                </label>
                <input
                  id="initiative"
                  type="number"
                  readOnly
                  value={draft.initiative}
                  className={`${fieldClass} bg-black/5`}
                  title={t.initiativeAuto}
                />
                <p className="mt-1 text-xs text-black/50">{t.initiativeAuto}</p>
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
