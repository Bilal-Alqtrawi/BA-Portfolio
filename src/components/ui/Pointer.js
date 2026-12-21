import { useEffect, useRef } from "react";
import "./pointer.css";

// The browser positions the center dot. Only the decorative ring trails it.
export default function Pointer() {
  const ring = useRef(null);

  useEffect(() => {
    if (!window.matchMedia) return;
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)"
    );
    const node = ring.current;
    let target = null;
    let listeners;

    function hide() {
      target = null;
      node.removeAttribute("data-mode");
      node.classList.remove("pressed");
    }

    function track(event) {
      if (event.pointerType !== "mouse") return hide();
      if (event.target !== target) {
        target = event.target;
        if (target.closest("input, textarea, select, [contenteditable], :disabled, dialog, iframe")) {
          node.removeAttribute("data-mode");
          return;
        }
        node.dataset.mode = target.closest(".project-rail") ? "drag"
          : target.closest("a[href], button, [role='button']") ? "link" : "idle";
      }
      if (node.dataset.mode) {
        node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
    }

    function press(event) {
      track(event);
      node.classList.toggle("pressed", event.type === "pointerdown" && event.button === 0);
    }

    function listen() {
      listeners?.abort();
      hide();
      if (!media.matches) return;
      listeners = new AbortController();
      const { signal } = listeners;
      document.addEventListener("pointermove", track, { capture: true, signal });
      document.addEventListener("pointerover", track, { capture: true, signal });
      document.addEventListener("pointerdown", press, { capture: true, signal });
      document.addEventListener("pointerup", press, { capture: true, signal });
      document.addEventListener("pointercancel", hide, { signal });
      document.addEventListener("pointerleave", hide, { signal });
      document.addEventListener("keydown", hide, { signal });
      window.addEventListener("blur", hide, { signal });
    }

    listen();
    media.addEventListener("change", listen);
    return () => {
      media.removeEventListener("change", listen);
      listeners?.abort();
    };
  }, []);

  return (
    <div ref={ring} className="pointer-halo" aria-hidden="true">
      <span><i /><i /></span>
    </div>
  );
}
