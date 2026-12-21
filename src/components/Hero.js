import { useRef } from "react";
import { ArrowDownIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import Showreel from "./Showreel";
import { useI18n } from "../context/I18nContext";
import Portrait from "./Portrait";
import Social from "./Social";

export default function Hero() {
  const { t, isRTL } = useI18n();
  const light = useRef(null);
  const motion = useRef(null);

  // Only the decorative layer moves. Keep the portrait and links steady.
  const follow = (event) => {
    if (event.pointerType !== "mouse") return;
    if (!motion.current) {
      motion.current = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    }
    if (!motion.current.matches) return;
    const x = (event.clientX / window.innerWidth - 0.5) * (isRTL ? -1 : 1);
    const y = event.clientY / window.innerHeight - 0.5;
    light.current.style.transform = `translate3d(${x * 60}px, ${y * 40}px, 0)`;
  };

  return (
    <section id="home" className="billboard" onPointerMove={follow}
      onPointerLeave={() => { light.current.style.transform = ""; }}>
      <div className="backdrop" aria-hidden="true">
        <div className="beams" />
        <div className="haze" />
        <div className="atmosphere" ref={light}>
          <div className="embers" />
          <div className="orbit"><i /><i /><i /></div>
        </div>
        <Portrait />
      </div>
      <div className="billboard-copy">
        <p className="credit">{t("hero.role")}</p>
        <h1>
          <span>{t("hero.firstName")}</span>{" "}
          <span>{t("hero.lastName")}</span>
        </h1>
        <p className="synopsis">{t("hero.tagline")}</p>
        <div className="hero-actions">
          <a href="#projects">
            <ArrowDownIcon aria-hidden />
            {t("hero.ctaPrimary")}
          </a>
          <a href={t("about.resumeHref")} download>
            <ArrowDownTrayIcon aria-hidden />
            {t("hero.cv")}
          </a>
        </div>
      </div>
      <Showreel />
      <div className="hero-social">
        <Social variant="hero" />
      </div>
    </section>
  );
}
