import { useEffect, useRef } from "react";

let observer;

// One shared observer for sections, cards and horizontally scrolled posters.
// Content remains visible without observer support or when motion is disabled.
function observeOnce(element) {
  if (typeof IntersectionObserver === "undefined") return;

  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("in-view");
        observer.unobserve(target);
      }
    }, { rootMargin: "24px 0px" });
  }
  observer.observe(element);
  return () => observer.unobserve(element);
}

export default function Reveal({ as: Tag = "div", children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => observeOnce(ref.current), []);

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--delay": `${delay}s` }}>
      {children}
    </Tag>
  );
}
