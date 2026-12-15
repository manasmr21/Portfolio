"use client";

import { useEffect, useRef, useState } from "react";
import { resumeUrl } from "./contact";
import SectionLink, { useSectionNavigation } from "./section-link";

const sections = ["Work", "Experience", "Stack", "About", "Contact"];

export default function Header() {
  useSectionNavigation();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("");
  const progress = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const targets = document.querySelectorAll("main section[id], footer[id]");
    function updateScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) {
        progress.current.style.width =
          (max ? (window.scrollY / max) * 100 : 0) + "%";
      }
      let current = "";
      for (const section of targets) {
        if (section.getBoundingClientRect().top <= window.innerHeight / 3)
          current = section.id;
      }
      setActive(max > 0 && window.scrollY >= max - 1 ? "contact" : current);
    }
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  function toggleTheme() {
    const enabled = document.documentElement.classList.toggle("dark");
    setDark(enabled);
    try {
      localStorage.setItem("mmr-theme", enabled ? "dark" : "light");
    } catch {
      // The current page still works when browser storage is disabled.
    }
  }

  return (
    <>
      <div className="progress" ref={progress} aria-hidden="true" />
      <header>
        <nav
          className="wrap"
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              setOpen(false);
              menu.current?.focus();
            }
          }}
        >
          <SectionLink
            className="brand"
            section="home"
            aria-label="Home"
            onClick={() => setOpen(false)}
          >
            mmr<span>.</span>
          </SectionLink>
          <div className={open ? "navlinks open" : "navlinks"} id="navlinks">
            {sections.map((label) => {
              const id = label.toLowerCase();
              return (
                <SectionLink
                  key={id}
                  section={id}
                  local={id === "contact"}
                  className={active === id ? "active" : undefined}
                  aria-current={active === id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </SectionLink>
              );
            })}
          </div>
          <div className="navright">
            <a className="resume" href={resumeUrl} download>
              Résumé ↗
            </a>
            <button
              className="theme"
              aria-label="Toggle dark mode"
              title="Toggle theme"
              aria-pressed={dark}
              onClick={toggleTheme}
            >
              ◐
            </button>
            <button
              className="menu"
              ref={menu}
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="navlinks"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
