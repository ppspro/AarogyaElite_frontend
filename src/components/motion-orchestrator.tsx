"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const STAGGER_SELECTOR = [
  ".service-card",
  ".wg-card",
  ".figma-spec-card",
  ".figma-journey-card",
  ".hospital-logo-tile",
  ".network-box",
  ".feature-card",
  ".tr-suite-card",
  ".tr-phase-card",
  ".tr-surgery-card",
  ".tr-stat-item",
  ".ips-mini",
  ".faq-list details",
  ".ips-benefit-grid > div",
  ".ips-experience-card",
  ".ips-hosp-card",
  ".ips-hosp-wide",
  ".ips-desk-card",
  ".why-bento-card",
  ".why-wellness-card",
  ".why-tech-card",
  ".why-sanctuary-card",
  ".why-logistics-card",
  ".wellness-day-step",
  ".wellness-landscape",
  ".section-heading",
  ".center-heading",
  ".wellness-heading",
].join(", ");

const DIRECTIONAL_SELECTOR = [
  ".split > *",
  ".ips-sanctuary-grid > *",
  ".ips-desks-grid > *",
  ".wellness-clinical-grid > *",
  ".why-sanctuary-card",
].join(", ");

export function MotionOrchestrator() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progressEl = document.getElementById("scroll-progress-bar");
    const headerEl = document.querySelector(".site-header");

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressEl) {
        progressEl.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
      }
      if (headerEl) {
        headerEl.classList.toggle("is-scrolled", y > 24);
      }
      if (!reduced) {
        document.documentElement.style.setProperty("--hero-shift", `${Math.min(70, y * 0.14).toFixed(1)}px`);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (reduced) {
      return () => {
        window.removeEventListener("scroll", onScroll);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const targets = Array.from(new Set([
      ...document.querySelectorAll<HTMLElement>(
        `main > section:not(:first-child), .records-banner, .cta-band, ${STAGGER_SELECTOR}`
      ),
      ...document.querySelectorAll<HTMLElement>(DIRECTIONAL_SELECTOR),
    ]));

    // Assign stagger index within each parent grid so cards cascade smoothly
    const parentCounts = new Map<Element | null, number>();
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
        return;
      }
      el.classList.add("reveal-ready");
      const parent = el.parentElement;
      const idx = parentCounts.get(parent) ?? 0;
      parentCounts.set(parent, idx + 1);
      el.style.setProperty("--stagger", `${Math.min(idx, 7) * 65}ms`);
      if (el.matches(DIRECTIONAL_SELECTOR)) {
        el.classList.add("reveal-directional");
        el.style.setProperty("--reveal-x", `${idx % 2 === 0 ? -34 : 34}px`);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.classList.remove("reveal-ready");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((el) => {
      if (el.classList.contains("reveal-ready")) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [pathname]);

  return <div id="scroll-progress-bar" className="scroll-progress-bar" aria-hidden="true" />;
}
