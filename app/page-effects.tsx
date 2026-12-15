"use client";

import { useEffect, useRef } from "react";

function observeSections() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );

  document
    .querySelectorAll(".reveal")
    .forEach((element) => observer.observe(element));
  document.documentElement.classList.add("js");
  return () => {
    observer.disconnect();
    document.documentElement.classList.remove("js");
  };
}

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

function followPointer(follower: HTMLDivElement) {
  const media = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  const controller = new AbortController();
  const { signal } = controller;
  let x = 0,
    y = 0,
    targetX = 0,
    targetY = 0;
  let frame = 0;
  let visible = false;
  let magnetic: HTMLElement | null = null;
  let bounds: DOMRect | undefined;

  function resetMagnet() {
    magnetic?.style.removeProperty("--mag-x");
    magnetic?.style.removeProperty("--mag-y");
    magnetic?.classList.remove("is-magnetic");
    magnetic = null;
    bounds = undefined;
  }

  function hide() {
    visible = false;
    follower.className = "cursor-follower";
    resetMagnet();
    cancelAnimationFrame(frame);
    frame = 0;
  }

  // Only schedule frames while the ring is catching up with the pointer.
  function paint() {
    frame = 0;
    x += (targetX - x) * 0.22;
    y += (targetY - y) * 0.22;
    follower.style.transform = `translate3d(${x - 17}px,${y - 17}px,0)`;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.15)
      frame = requestAnimationFrame(paint);
  }

  function move(event: PointerEvent) {
    const target = event.target;
    if (
      !media.matches ||
      event.pointerType !== "mouse" ||
      !(target instanceof Element) ||
      target.closest(
        'dialog, input, textarea, select, [contenteditable="true"]',
      )
    ) {
      if (visible) hide();
      return;
    }

    targetX = event.clientX;
    targetY = event.clientY;
    if (!visible) {
      x = targetX;
      y = targetY;
      visible = true;
      follower.classList.add("is-visible");
    }

    const project = target.closest(".project-button");
    follower.classList.toggle("is-project", !!project);
    follower.classList.toggle(
      "is-link",
      !project && !!target.closest("a, button:enabled"),
    );

    const next = target.closest<HTMLElement>(".primary, .run:enabled, .resume");
    if (next !== magnetic) {
      resetMagnet();
      magnetic = next;
      bounds = next?.getBoundingClientRect();
      magnetic?.classList.add("is-magnetic");
    }
    if (magnetic && bounds) {
      const dx = targetX - bounds.left - bounds.width / 2;
      const dy = targetY - bounds.top - bounds.height / 2;
      magnetic.style.setProperty("--mag-x", clamp(dx * 0.18, 9) + "px");
      magnetic.style.setProperty("--mag-y", clamp(dy * 0.2, 7) + "px");
    }
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function press(event: PointerEvent) {
    if (!visible || event.pointerType !== "mouse" || event.button !== 0) return;
    follower.classList.add("is-pressed");
    const ripple = document.createElement("span");
    ripple.className = "cursor-ripple";
    ripple.setAttribute("aria-hidden", "true");
    ripple.style.left = event.clientX + "px";
    ripple.style.top = event.clientY + "px";
    document.body.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), {
      once: true,
    });
    ripple.addEventListener("animationcancel", () => ripple.remove(), {
      once: true,
    });
  }

  document.addEventListener("pointermove", move, { passive: true, signal });
  document.addEventListener("pointerdown", press, { passive: true, signal });
  window.addEventListener(
    "pointerup",
    () => follower.classList.remove("is-pressed"),
    { signal },
  );
  window.addEventListener("pointercancel", hide, { signal });
  document.documentElement.addEventListener("pointerleave", hide, { signal });
  window.addEventListener("blur", hide, { signal });
  window.addEventListener("scroll", hide, { passive: true, signal });
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Tab") hide();
    },
    { signal },
  );
  document.addEventListener("visibilitychange", hide, { signal });
  document.addEventListener(
    "focusin",
    (event) => {
      if (event.target instanceof Element && event.target.closest("dialog"))
        hide();
    },
    { signal },
  );
  media.addEventListener("change", hide, { signal });

  return () => {
    controller.abort();
    hide();
  };
}

export default function PageEffects() {
  const follower = useRef<HTMLDivElement>(null);
  useEffect(observeSections, []);
  useEffect(() => {
    if (follower.current) return followPointer(follower.current);
  }, []);

  return (
    <div ref={follower} className="cursor-follower" aria-hidden="true">
      <span className="cursor-shape">
        <span className="cursor-label">VIEW ↗</span>
      </span>
    </div>
  );
}
