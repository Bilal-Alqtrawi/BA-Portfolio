import { useRef } from "react";

// Leave touch, trackpads and vertical wheel scrolling to the browser.
export default function useRailDrag() {
  const pointer = useRef(null);
  const dragged = useRef(false);

  function finish(event) {
    if (pointer.current?.id !== event.pointerId) return;
    pointer.current = null;
    const rail = event.currentTarget;
    if (!dragged.current) return;
    const offset = rail.scrollLeft;
    const step = Math.abs(rail.children[1].offsetLeft - rail.children[0].offsetLeft);
    rail.classList.remove("dragging");
    rail.scrollTo({ left: Math.round(offset / step) * step });
  }

  return {
    onPointerDown(event) {
      dragged.current = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      const rail = event.currentTarget;
      if (rail.scrollWidth <= rail.clientWidth || rail.children.length < 2) return;
      pointer.current = { id: event.pointerId, x: event.clientX, start: rail.scrollLeft };
    },
    onPointerMove(event) {
      const start = pointer.current;
      if (!start || start.id !== event.pointerId || !event.buttons) return;
      const rail = event.currentTarget;
      const dx = event.clientX - start.x;
      if (!dragged.current) {
        if (Math.abs(dx) < 6) return;
        rail.setPointerCapture(event.pointerId);
        rail.classList.add("dragging");
        dragged.current = true;
      }
      rail.scrollLeft = start.start - dx;
    },
    onPointerUp: finish,
    onPointerCancel: finish,
    onLostPointerCapture: finish,
    onClickCapture(event) {
      if (dragged.current && event.detail > 0) event.stopPropagation();
    },
  };
}
