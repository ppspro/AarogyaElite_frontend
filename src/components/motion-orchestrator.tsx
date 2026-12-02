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

const MOBILE_MARQUEE_SELECTOR = [
  ".service-cards",
  ".wg-grid",
  ".figma-spec-grid",
  ".figma-journey-grid",
  ".hospital-logo-grid",
  ".feature-grid",
  ".ips-hosp-top",
  ".ips-desks-cards",
  ".ips-experience-grid",
  ".ips-benefit-grid",
  ".why-wellness-grid",
  ".why-infra-grid",
  ".why-sanctuary-grid",
  ".why-logistics-grid",
  ".wellness-landscapes-grid",
  ".tr-suite-grid",
  ".tr-phase-grid",
  ".tr-surgery-grid",
  ".tr-surgeries-grid",
  ".explore-grid",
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

    // Infinite medium-pace horizontal marquee for card grids on mobile viewports
    type MarqueeState = {
      grid: HTMLElement;
      pos: number;
      paused: boolean;
      resumeTimer: number | null;
      cleanups: Array<() => void>;
    };
    const marquees: MarqueeState[] = [];
    let marqueeRaf = 0;

    const cleanupMarquees = () => {
      if (marqueeRaf) {
        window.cancelAnimationFrame(marqueeRaf);
        marqueeRaf = 0;
      }
      marquees.forEach((m) => {
        if (m.resumeTimer) window.clearTimeout(m.resumeTimer);
        m.cleanups.forEach((fn) => fn());
        m.grid.classList.remove("mobile-marquee-active");
        m.grid.querySelectorAll('[data-marquee-clone="true"]').forEach((n) => n.remove());
      });
      marquees.length = 0;
    };

    const setupMobileMarquees = () => {
      cleanupMarquees();
      if (!window.matchMedia("(max-width: 768px)").matches) return;

      const grids = Array.from(document.querySelectorAll<HTMLElement>(MOBILE_MARQUEE_SELECTOR));
      grids.forEach((grid) => {
        if (grid.closest("form, .drawer-panel, .chat-panel")) return;
        const originals = Array.from(grid.children).filter(
          (el): el is HTMLElement => el instanceof HTMLElement && !el.hasAttribute("data-marquee-clone")
        );
        if (originals.length < 2) return;

        const cleanups: Array<() => void> = [];
        originals.forEach((orig) => {
          orig.classList.add("is-visible");
          orig.classList.remove("reveal-ready");
          const clone = orig.cloneNode(true) as HTMLElement;
          clone.setAttribute("data-marquee-clone", "true");
          clone.setAttribute("aria-hidden", "true");
          clone.classList.add("is-visible");
          clone.classList.remove("reveal-ready");

          const onCloneClick = (e: Event) => {
            const target = e.target as HTMLElement | null;
            const clickable = target?.closest("a, button");
            if (clickable) {
              e.preventDefault();
              const cloneClickables = Array.from(clone.querySelectorAll("a, button"));
              const idx = cloneClickables.indexOf(clickable);
              const origClickables = orig.querySelectorAll<HTMLElement>("a, button");
              if (idx >= 0 && origClickables[idx]) {
                origClickables[idx].click();
                return;
              }
            }
            orig.click();
          };
          clone.addEventListener("click", onCloneClick);
          cleanups.push(() => clone.removeEventListener("click", onCloneClick));
          grid.appendChild(clone);
        });

        grid.classList.add("mobile-marquee-active");
        const state: MarqueeState = {
          grid,
          pos: grid.scrollLeft,
          paused: false,
          resumeTimer: null,
          cleanups,
        };

        const pause = () => {
          state.paused = true;
          if (state.resumeTimer) {
            window.clearTimeout(state.resumeTimer);
            state.resumeTimer = null;
          }
        };
        const scheduleResume = () => {
          if (state.resumeTimer) window.clearTimeout(state.resumeTimer);
          state.resumeTimer = window.setTimeout(() => {
            state.pos = grid.scrollLeft;
            state.paused = false;
          }, 1400);
        };

        grid.addEventListener("pointerdown", pause, { passive: true });
        grid.addEventListener("touchstart", pause, { passive: true });
        grid.addEventListener("pointerup", scheduleResume, { passive: true });
        grid.addEventListener("touchend", scheduleResume, { passive: true });
        grid.addEventListener("touchcancel", scheduleResume, { passive: true });
        cleanups.push(() => {
          grid.removeEventListener("pointerdown", pause);
          grid.removeEventListener("touchstart", pause);
          grid.removeEventListener("pointerup", scheduleResume);
          grid.removeEventListener("touchend", scheduleResume);
          grid.removeEventListener("touchcancel", scheduleResume);
        });

        marquees.push(state);
      });

      if (marquees.length > 0) {
        const tick = () => {
          marquees.forEach((m) => {
            if (m.paused) return;
            const half = m.grid.scrollWidth / 2;
            if (half <= m.grid.clientWidth + 8) return;
            m.pos += 0.65;
            if (m.pos >= half) m.pos -= half;
            m.grid.scrollLeft = m.pos;
          });
          marqueeRaf = window.requestAnimationFrame(tick);
        };
        marqueeRaf = window.requestAnimationFrame(tick);
      }
    };

    setupMobileMarquees();
    const mq = window.matchMedia("(max-width: 768px)");
    const onMqChange = () => setupMobileMarquees();
    mq.addEventListener("change", onMqChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      mq.removeEventListener("change", onMqChange);
      cleanupMarquees();
    };
  }, [pathname]);

  return <div id="scroll-progress-bar" className="scroll-progress-bar" aria-hidden="true" />;
}
