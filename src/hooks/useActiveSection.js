import { useEffect, useState } from "react";

export const SECTION_IDS = [
  "home",
  "projects",
  "about",
  "experience",
  "expertise",
  "skills",
  "contact",
];

export function useActiveSection(ids = SECTION_IDS) {
  const [navigation, setNavigation] = useState({
    active: ids[0],
    scrolled: false,
    showTop: false,
  });

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    let offsets, bottom, height, previous;

    // Only update React when a threshold changes. Scrolling never measures layout.
    const update = () => {
      const y = window.scrollY;
      let index = offsets.length - 1;
      if (bottom <= 0 || y < bottom - 4) {
        while (index > 0 && offsets[index] > y + height * 0.3) index--;
      }
      const active = sections[index]?.id || ids[0];
      const scrolled = y > 8;
      const showTop = y > height * 1.2;
      if (previous?.active === active &&
          previous.scrolled === scrolled &&
          previous.showTop === showTop) return;

      previous = { active, scrolled, showTop };
      setNavigation(previous);
    };

    // Recalculate after font loads, language switches and responsive layout changes.
    const measure = () => {
      height = window.innerHeight;
      bottom = document.documentElement.scrollHeight - height;
      offsets = sections.map((section) => section.getBoundingClientRect().top + window.scrollY);
      update();
    };

    measure();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(document.body);
    sections.forEach((section) => observer?.observe(section));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, [ids]);

  return navigation;
}
