import { useEffect, useState } from "react";
import { ArrowUpRightIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useI18n } from "../context/I18nContext";
import { useActiveSection, SECTION_IDS } from "../hooks/useActiveSection";
import { BackToTop } from "./ui/ScrollExtras";
import DarkModeToggle from "./DarkModeToggle";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const { active, scrolled, showTop } = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[1200] focus:bg-brand-600 focus:p-3 focus:text-white">
        {t("common.skipToContent")}
      </a>
      <header className={`masthead ${scrolled || open ? "solid" : ""}`}>
        <a href="#home" aria-label={t("hero.name")} onClick={() => setOpen(false)}>
          <svg className="wordmark" viewBox="0 0 99 40" aria-hidden="true" fill="currentColor" fillRule="evenodd">
            <path d="M0 1H14Q20 1 20 7V14Q20 18 16 19Q20 20 20 24V31Q20 37 14 37L0 39ZM8 7V16H10Q12 16 12 14V9Q12 7 10 7ZM8 22V31L10 30.7Q12 30.5 12 29V24Q12 22 10 22Z" />
            <path d="M23 1H31V35.6L23 36.2Z M34 1H42V29H51V35L34 35.4Z M52 35L59 1H70L77 36.3L69 35.8L68 30H61L60 35.2ZM62 24H67L64.5 9Z M79 1H87V30L98 31.5V39L79 36.5Z" />
          </svg>
        </a>
        <nav id="site-nav" className={open ? "expanded" : ""} aria-label={t("nav.menu")}>
          {SECTION_IDS.filter((id) => id !== "contact").map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
               onClick={() => setOpen(false)}>
              {t(`nav.${id}`)}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageToggle />
          <DarkModeToggle />
          <a href="#contact" aria-current={active === "contact" ? "location" : undefined} onClick={() => setOpen(false)}>
            {t("nav.cta")}
            <ArrowUpRightIcon className="size-4 rtl:-scale-x-100" aria-hidden />
          </a>
          <button type="button" className="menu-toggle" aria-expanded={open}
            aria-controls="site-nav" aria-label={open ? t("nav.close") : t("nav.menu")}
            onClick={() => setOpen((o) => !o)}>
            {open ? <XMarkIcon className="size-6" /> : <Bars3Icon className="size-6" />}
          </button>
        </div>
      </header>
      <BackToTop show={showTop} />
    </>
  );
}
