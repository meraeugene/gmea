"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RouteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }, [pathname]);

  return null;
}
