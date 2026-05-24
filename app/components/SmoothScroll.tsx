"use client";

import { useEffect } from "react";

const DURATION_MS = 5000;
const HEADER_OFFSET = 80;

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export default function SmoothScroll() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const id = href.slice(1);
      const dest = document.getElementById(id);
      if (!dest) return;

      e.preventDefault();

      const startY = window.scrollY;
      const targetY =
        dest.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      const diff = targetY - startY;

      if (Math.abs(diff) < 2) return;

      const startTime = performance.now();
      let raf = 0;

      const cancel = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("wheel", cancel, { passive: true } as never);
        window.removeEventListener("touchstart", cancel, {
          passive: true,
        } as never);
        window.removeEventListener("keydown", cancel);
      };

      const step = (now: number) => {
        const t = Math.min((now - startTime) / DURATION_MS, 1);
        window.scrollTo(0, startY + diff * easeOutQuart(t));
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          cancel();
          history.replaceState(null, "", href);
        }
      };

      window.addEventListener("wheel", cancel, { passive: true });
      window.addEventListener("touchstart", cancel, { passive: true });
      window.addEventListener("keydown", cancel);

      raf = requestAnimationFrame(step);
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return null;
}
