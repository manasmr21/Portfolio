import { useEffect, useRef, useState } from "react";

const stepMs = 1650;

export function usePlayback(length: number) {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const autoplay = useRef(true);
  const elapsed = useRef(0);
  const [index, setIndex] = useState(-1);
  const [speed, setSpeed] = useState(1);
  const [state, setState] = useState<
    "ready" | "running" | "paused" | "finished"
  >("ready");

  function start() {
    autoplay.current = false;
    elapsed.current = 0;
    setIndex(0);
    setState("running");
  }

  function reset() {
    autoplay.current = false;
    elapsed.current = 0;
    setIndex(-1);
    setState("ready");
  }

  function pause() {
    autoplay.current = false;
    setState((s) => (s === "running" ? "paused" : s));
  }

  useEffect(() => {
    const element = root.current;
    if (!element || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          !entries.some(
            (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.35,
          )
        )
          return;
        observer.disconnect();
        if (
          autoplay.current &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          start();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // One clock governs packet travel, logs and the timeline. Only commit
  // React updates at step boundaries. Keep partial progress through pauses.
  useEffect(() => {
    if (state !== "running") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let last = performance.now(),
      frame = 0;
    function tick(now: number) {
      elapsed.current += Math.max(0, Math.min(now - last, 100)) * speed;
      last = now;
      if (elapsed.current >= stepMs) {
        elapsed.current = 0;
        if (index + 1 === length) setState("finished");
        else setIndex(index + 1);
        return;
      }
      const t = elapsed.current / (stepMs * 0.63);
      if (t < 1 && !reduce.matches) {
        svg.current
          ?.querySelectorAll<SVGCircleElement>(".packet")
          .forEach((dot) => {
            const path = dot.previousElementSibling as SVGPathElement;
            const p = path.getPointAtLength(path.getTotalLength() * t);
            dot.setAttribute("cx", String(p.x));
            dot.setAttribute("cy", String(p.y));
            dot.setAttribute("visibility", "visible");
          });
      } else {
        svg.current
          ?.querySelectorAll('.packet[visibility="visible"]')
          .forEach((dot) => dot.setAttribute("visibility", "hidden"));
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [state, index, length, speed]);

  function toggle() {
    if (state === "running") pause();
    else if (state === "paused") setState("running");
    else start();
  }
  return {
    root,
    svg,
    index,
    state,
    speed,
    setSpeed,
    start,
    pause,
    toggle,
    reset,
  };
}
