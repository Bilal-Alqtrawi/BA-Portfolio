import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
  KeyIcon,
} from "@heroicons/react/24/outline";
import { useI18n } from "../context/I18nContext";
import useRailDrag from "../hooks/useRailDrag";
import { imageFor, PROJECTS } from "../data/projects";
import Dialog from "./ui/Dialog";
import Reveal from "./ui/Reveal";

function ProjectRail({ onOpen }) {
  const { t, locale, isRTL } = useI18n();
  const rail = useRef(null);
  const drag = useRailDrag();
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const list = rail.current;
    let previous;
    const update = () => {
      const offset = Math.abs(list.scrollLeft);
      const start = offset < 1;
      const end = offset + list.clientWidth >= list.scrollWidth - 1;
      if (previous?.start === start && previous.end === end) return;
      previous = { start, end };
      setEdges(previous);
    };
    update();
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      list.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [locale]);

  const slide = (direction) => {
    const list = rail.current;
    if (list.children.length < 2) return;
    const step = Math.abs(list.children[1].offsetLeft - list.children[0].offsetLeft);
    list.scrollBy({ left: direction * step * (isRTL ? -1 : 1) });
  };

  const moveFocus = (event, index) => {
    const step = isRTL ? -1 : 1;
    const destinations = {
      ArrowRight: index + step,
      ArrowLeft: index - step,
      Home: 0,
      End: PROJECTS.length - 1,
    };
    const next = destinations[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    const card = rail.current.children[next];
    if (!card) return;
    card.querySelector("button").focus({ preventScroll: true });
    card.scrollIntoView({ inline: "nearest", block: "nearest" });
  };

  return (
    <div className="showcase">
      <div className="rail-header">
        <h2>{t("projects.title")}</h2>
        <div className="rail-controls">
          <div className="rail-meter" aria-hidden="true" />
          <button type="button" disabled={edges.start} onClick={() => slide(-1)} aria-label={t("projects.prev")}>
            <ChevronLeftIcon className="size-5 rtl:-scale-x-100" aria-hidden />
          </button>
          <button type="button" disabled={edges.end} onClick={() => slide(1)} aria-label={t("projects.next")}>
            <ChevronRightIcon className="size-5 rtl:-scale-x-100" aria-hidden />
          </button>
        </div>
      </div>
      <ul ref={rail} className="project-rail" {...drag}>
        {PROJECTS.map((project, i) => (
          <Reveal as="li" key={project.id} delay={i < 4 ? i * 0.065 : 0}>
            <button className="project-poster" type="button" onKeyDown={(event) => moveFocus(event, i)}
              onClick={() => onOpen(project)} aria-haspopup="dialog">
              <img src={imageFor(project, locale)} alt="" draggable={false} loading="lazy" decoding="async" width="1600" height="1000" />
              <span>{t(project.titleKey)}</span>
              <bdi dir="ltr" className="poster-tech" aria-hidden="true">
                {project.tech.slice(0, 3).join("  ·  ")}
              </bdi>
              <ArrowUpRightIcon className="size-5 rtl:-scale-x-100" aria-hidden />
            </button>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

const linkBtn =
  "inline-flex items-center gap-1.5 rounded-lg border border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-ink-950 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-300";

export default function Projects() {
  const { t, locale } = useI18n();
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="scroll-mt-20">
      <ProjectRail onOpen={setSelected} />

      <Dialog isOpen={Boolean(selected)} onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <div className="relative aspect-[16/10] overflow-hidden bg-ink-100 dark:bg-zinc-800">
              <img
                src={imageFor(selected, locale)}
                alt={t(selected.titleKey)}
                decoding="async"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t("projects.dialog.closeAria")}
                className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink-900 shadow-sm transition hover:bg-white dark:bg-zinc-900/95 dark:text-zinc-100"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h2
                id="project-dialog-title"
                className="font-display text-2xl font-bold text-ink-950 sm:text-3xl dark:text-white"
              >
                {t(selected.titleKey)}
              </h2>

              {selected.inDevelopment && (
                <p className="mt-2 text-sm font-bold text-brand-700 dark:text-brand-400">
                  {t("projects.inDevelopment")}
                </p>
              )}
              <p className="mt-4 text-base leading-relaxed text-ink-700 dark:text-zinc-300">
                {t(selected.longDescriptionKey)}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {selected.tech.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-lg border border-ink-200 bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {selected.authNote ? (
                <div className="mt-6 flex gap-3 rounded-xl border border-ink-200 bg-ink-50 p-4 text-sm text-ink-700 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300">
                  <KeyIcon aria-hidden className="mt-0.5 h-4 w-4 flex-none text-ink-500" />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink-900 dark:text-zinc-100">
                      {t("projects.guestAccess")}
                    </p>
                    <p className="mt-0.5 break-words">
                      {t(selected.authNote).replace(/^💡\s*/u, "")}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="mt-8 flex flex-wrap gap-3">
                {selected.demoUrl && (
                  <a
                    href={selected.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
                  >
                    {t("projects.visit")}
                    <ArrowUpRightIcon aria-hidden className="h-4 w-4 rtl:-scale-x-100" />
                  </a>
                )}
                {selected.dashboardUrl && (
                  <a href={selected.dashboardUrl} target="_blank" rel="noreferrer" className={linkBtn}>
                    {t("common.dashboard")}
                    <ArrowUpRightIcon aria-hidden className="h-4 w-4 rtl:-scale-x-100" />
                  </a>
                )}
                {selected.repoUrl && (
                  <a href={selected.repoUrl} target="_blank" rel="noreferrer" className={linkBtn}>
                    {t("projects.code")}
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
