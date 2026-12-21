import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowPathIcon, ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, XMarkIcon,
} from "@heroicons/react/24/outline";
import { PauseIcon, PlayIcon } from "@heroicons/react/24/solid";
import { useI18n } from "../context/I18nContext";
import { imageFor, PROJECTS } from "../data/projects";
import "./showreel.css";

const seconds = 6;
const pad = (n) => String(n).padStart(2, "0");
const duration = PROJECTS.length * seconds;
const last = PROJECTS.length - 1;

function Player({ onClose }) {
  const { locale, isRTL, t } = useI18n();
  const dialog = useRef(null);
  const touch = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [ended, setEnded] = useState(false);
  const project = PROJECTS[index];
  const action = ended ? "replay" : paused ? "play" : "pause";
  const PlaybackIcon = ended ? ArrowPathIcon : paused ? PlayIcon : PauseIcon;

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const suspend = () => { if (document.hidden) setPaused(true); };
    document.addEventListener("visibilitychange", suspend);
    return () => {
      document.removeEventListener("visibilitychange", suspend);
      root.style.overflow = previous;
      element.close();
    };
  }, []);

  const goTo = (next) => {
    if (next < 0 || next > last || next === index) return;
    setIndex(next);
    setEnded(false);
  };

  const toggle = () => {
    if (ended) {
      setIndex(0);
      setEnded(false);
      setPaused(false);
    } else setPaused(!paused);
  };

  const handleKeys = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + ((event.key === "ArrowRight") !== isRTL ? 1 : -1));
    }
  };

  return (
    <dialog ref={dialog} className="reel" aria-label={t("reel.title")}
      onPointerMove={(event) => event.stopPropagation()} onCancel={onClose} onKeyDown={handleKeys}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ "--scene-duration": `${seconds}s`, "--play-state": paused ? "paused" : "running" }}>
      <div className="reel-inner">
        <div className="reel-bar">
          <p className="credit">{t("reel.title")}</p>
          <button onClick={onClose} aria-label={t("projects.dialog.closeAria")}>
            <XMarkIcon aria-hidden />
          </button>
        </div>
        <div className="reel-scene" key={project.id} aria-live={paused ? "polite" : "off"}
          onTouchStart={(e) => { touch.current = e.touches[0]; }}
          onTouchEnd={(e) => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.clientX;
            const dy = e.changedTouches[0].clientY - touch.current.clientY;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) {
              goTo(index + ((dx < 0) !== isRTL ? 1 : -1));
            }
            touch.current = null;
          }}>
          <div className="reel-screen">
            <img src={imageFor(project, locale)} alt={t(project.titleKey)} width="1600" height="1000" />
          </div>
          <div className="reel-caption">
            <bdi dir="ltr">{pad(index + 1)} / {pad(PROJECTS.length)}</bdi>
            <h2 className="section-title">{t(project.titleKey)}</h2>
            <p>{t(project.shortDescriptionKey)}</p>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" onClick={() => setPaused(true)}>
                {t("projects.visit")} <ArrowUpRightIcon className="rtl:-scale-x-100" aria-hidden />
              </a>
            )}
          </div>
        </div>
        <div className="reel-controls">
          <button onClick={toggle} aria-label={t(`reel.${action}`)} title={t(`reel.${action}`)}>
            <PlaybackIcon aria-hidden />
          </button>
          <div className="reel-track">
            {PROJECTS.map((item, i) => (
              <button key={item.id} onClick={() => goTo(i)} aria-label={t(item.titleKey)}
                title={t(item.titleKey)} aria-current={i === index ? "step" : undefined}
                className={i < index || ended ? "played" : undefined}>
                {i === index && !ended && (
                  <span onAnimationEnd={() => {
                    if (index === last) setEnded(true);
                    else goTo(index + 1);
                  }} />
                )}
              </button>
            ))}
          </div>
          <button disabled={index === 0} onClick={() => goTo(index - 1)} aria-label={t("projects.prev")}>
            <ChevronLeftIcon className="rtl:-scale-x-100" aria-hidden />
          </button>
          <button disabled={index === last} onClick={() => goTo(index + 1)} aria-label={t("projects.next")}>
            <ChevronRightIcon className="rtl:-scale-x-100" aria-hidden />
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default function Showreel() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="reel-launch" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span><PlayIcon aria-hidden /></span>
        <strong>{t("reel.watch")}</strong>
        <bdi dir="ltr">{pad(Math.floor(duration / 60))}:{pad(duration % 60)}</bdi>
      </button>
      {open && <Player onClose={() => setOpen(false)} />}
    </>
  );
}
