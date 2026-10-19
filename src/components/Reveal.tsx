"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fades content up as it nears the viewport. The content is visible by default:
 * it is only hidden once JS has run (`html.js`) and the visitor allows motion,
 * so no-JS visitors, link previews, print and find-in-page always see it.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      // Fire a little before the element scrolls in, so fast scrolling never shows blanks
      { rootMargin: "0px 0px 15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
