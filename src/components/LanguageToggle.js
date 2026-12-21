import { GlobeAltIcon } from "@heroicons/react/24/outline";
import { useI18n } from "../context/I18nContext";

/**
 * Shows the language you'll switch TO, written in that language
 * ("العربية" / "English") — the convention people recognise instantly.
 */
export default function LanguageToggle() {
  const { locale, setLocale, t } = useI18n();
  const next = locale === "en" ? "ar" : "en";
  const nextLabel = next === "ar" ? "العربية" : "English";

  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      lang={next}
      title={t("common.language")}
      aria-label={`${t("common.language")}: ${nextLabel}`}
      className="inline-flex items-center gap-1.5"
    >
      <GlobeAltIcon aria-hidden className="size-5" />
      {nextLabel}
    </button>
  );
}
