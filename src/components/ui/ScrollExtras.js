import { ArrowUpIcon } from "@heroicons/react/24/outline";
import { useI18n } from "../../context/I18nContext";

// Decorative counterpart to the full skills list below.
const tools = ["TypeScript", "Next.js", "Redux", "React", "Tailwind CSS", "JavaScript"];

export function ToolStrip() {
  return (
    <div className="tool-strip" aria-hidden="true" dir="ltr">
      <div>
        {tools.map((tool) => (
          <span key={tool}>
            <svg viewBox="0 0 40 40" fill="currentColor">
              <path d="M20 0C22 15 25 18 40 20C25 22 22 25 20 40C18 25 15 22 0 20C15 18 18 15 20 0Z" />
            </svg>
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Appears after the first screen; one tap back to the top. */
export function BackToTop({ show }) {
  const { t } = useI18n();

  return (
    <a
      href="#home"
      aria-label={t("hero.backToTop")}
      title={t("hero.backToTop")}
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-5 end-5 z-[900] flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-900 shadow-card transition-[opacity,transform] duration-300 motion-reduce:transition-none motion-safe:hover:-translate-y-0.5 hover:border-ink-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:shadow-card-dark ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg className="scroll-dial" aria-hidden="true" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="22" pathLength="1" />
      </svg>
      <ArrowUpIcon className="h-5 w-5" />
    </a>
  );
}
