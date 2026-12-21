import { useState } from "react";
import {
  CodeBracketIcon,
  Squares2X2Icon,
  CircleStackIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import { useI18n } from "../context/I18nContext";
import { SKILL_GROUPS } from "../data/skillsStructure";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const GROUP_ICONS = {
  languages: CodeBracketIcon,
  frameworks: Squares2X2Icon,
  databases: CircleStackIcon,
  tools: WrenchScrewdriverIcon,
};

const chipBase = "inline-flex items-center rounded-lg px-3 py-1.5 text-sm transition-colors";
const chipCore =
  "border border-brand-500/30 bg-brand-500/[0.07] font-semibold text-ink-950 dark:border-brand-400/30 dark:bg-brand-500/10 dark:text-white";
const chipOther =
  "border border-ink-200 bg-white font-medium text-ink-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300";

export default function Skills() {
  const { t } = useI18n();
  const [coreOnly, setCoreOnly] = useState(false);

  return (
    <section id="skills" className="scroll-mt-16 bg-white py-20 md:py-28 dark:bg-zinc-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t("skills.kicker")}
            title={t("skills.title")}
            subtitle={t("skills.subtitle")}
          />
        </Reveal>

        <Reveal>
          <div className="skill-switch" role="group" aria-label={t("skills.title")}>
            {[false, true].map((daily) => (
              <button key={String(daily)} type="button" aria-pressed={daily === coreOnly}
                onClick={() => setCoreOnly(daily)}>
                {t(daily ? "skills.coreOnly" : "skills.all")}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, gi) => {
            const items = group.items.filter((item) => !coreOnly || item.core);
            if (!items.length) return null;
            const Icon = GROUP_ICONS[group.id] || Squares2X2Icon;
            return (
              <Reveal key={group.id} delay={(gi % 2) * 0.08}>
                <div className="skill-card h-full rounded-2xl border border-ink-200/80 bg-ink-50/70 p-6 dark:border-zinc-800 dark:bg-zinc-950/50">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-600 ring-1 ring-ink-200 dark:bg-zinc-900 dark:text-brand-400 dark:ring-zinc-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink-950 dark:text-white">
                      {t(group.categoryKey)}
                    </h3>
                  </div>
                  <ul key={String(coreOnly)} className="mt-5 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item.itemKey} className={`${chipBase} ${item.core ? chipCore : chipOther}`}>
                        <span dir="auto">{t(`skills.items.${item.itemKey}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
