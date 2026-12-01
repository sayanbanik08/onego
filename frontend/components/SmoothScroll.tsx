"use client";

import { ReactLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

const landingSections = [
  { path: "/home", id: "home-section" },
  { path: "/about", id: "login-about" },
  { path: "/login", id: "login-section" },
  { path: "/tools", id: "login-tools" },
] as const;

const subscribeToReducedMotion = (onChange: () => void) => {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const scrollUpdatedPath = useRef<string | null>(null);
  const pendingPath = useRef<string | null>(null);
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    prefersReducedMotion,
    () => true,
  );

  useEffect(() => {
    document.documentElement.classList.add("login-page-scrollbar-hidden");

    return () => {
      document.documentElement.classList.remove("login-page-scrollbar-hidden");
    };
  }, []);

  useEffect(() => {
    const section = landingSections.find((item) => item.path === pathname);
    if (!section) return;

    const wasUpdatedByScroll = scrollUpdatedPath.current === pathname;
    scrollUpdatedPath.current = null;
    if (wasUpdatedByScroll) return;

    pendingPath.current = pathname;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(section.id)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, reduceMotion]);

  useEffect(() => {
    let frame = 0;

    const updatePathFromScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const marker = window.innerHeight * 0.35;
        let activeSection: (typeof landingSections)[number] = landingSections[0];

        for (const section of landingSections) {
          const element = document.getElementById(section.id);
          if (element && element.getBoundingClientRect().top <= marker) {
            activeSection = section;
          }
        }

        if (pendingPath.current) {
          if (pendingPath.current !== activeSection.path) return;
          pendingPath.current = null;
        }

        if (window.location.pathname === activeSection.path) return;

        scrollUpdatedPath.current = activeSection.path;
        window.history.replaceState(
          window.history.state,
          "",
          activeSection.path,
        );
      });
    };

    const cancelPendingNavigation = () => {
      pendingPath.current = null;
    };

    window.addEventListener("scroll", updatePathFromScroll, { passive: true });
    window.addEventListener("wheel", cancelPendingNavigation, { passive: true });
    window.addEventListener("touchstart", cancelPendingNavigation, { passive: true });
    updatePathFromScroll();

    return () => {
      window.removeEventListener("scroll", updatePathFromScroll);
      window.removeEventListener("wheel", cancelPendingNavigation);
      window.removeEventListener("touchstart", cancelPendingNavigation);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  if (reduceMotion) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.12,
        wheelMultiplier: 1.0,
        smoothWheel: true,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}