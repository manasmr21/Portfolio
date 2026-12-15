"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Dropdown from "../dropdown";
import Playground from "../playground";
import type { Workflow } from "./workflows";
import OrderDemo from "./kojin-pos/order-demo";

const number = (n: number) => String(n).padStart(2, "0");

export default function Walkthrough({
  project,
  flows,
}: {
  project: "kojin" | "grievance";
  flows: Workflow[];
}) {
  const [flowIndex, setFlow] = useState(0);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [demo, setDemo] = useState({ step: flows[0].steps[0], run: 0 });
  const dialog = useRef<HTMLDialogElement>(null);
  const simulation = useRef<HTMLDivElement>(null);
  const { name, steps } = flows[flowIndex];
  const step = steps[index];
  const src = "/" + project + "/" + step.image + ".webp";
  const fullMenu = step.image === "menu-preview";
  const alt = step.role + " — " + step.title + ". " + step.caption;

  function choose(i: number) {
    setIndex(i);
    setZoom(false);
  }
  function move(delta: number) {
    choose((index + delta + steps.length) % steps.length);
  }
  const controls = (
    <div className="shot-controls">
      <button aria-label="Previous step" onClick={() => move(-1)}>
        ←
      </button>
      <span className="mono">
        {number(index + 1)} / {number(steps.length)}
      </span>
      <button aria-label="Next step" onClick={() => move(1)}>
        →
      </button>
    </div>
  );

  return (
    <>
      <section
        className="tour"
        aria-label={
          project === "kojin" ? "Kojjin workflows" : "Grievance workflows"
        }
        data-project-name={project}
        onKeyDown={(event) => {
          if (
            (event.target instanceof Element &&
              event.target.closest(".dropdown")) ||
            (zoom &&
              event.target instanceof Element &&
              event.target.closest(".shot-viewport")) ||
            event.altKey ||
            event.metaKey ||
            event.ctrlKey
          )
            return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="tour-menu">
          <div className="tour-select">
            <span className="mono accent">
              Explore {flows.length} workflows
            </span>
            <Dropdown
              label="Workflow"
              items={flows.map((flow) => flow.name)}
              value={flowIndex}
              change={(i) => {
                setFlow(i);
                choose(0);
              }}
            />
          </div>
          <ol className="study-steps">
            {steps.map((item, i) => (
              <li key={item.title}>
                <button
                  aria-current={i === index ? "step" : undefined}
                  onClick={() => choose(i)}
                >
                  {item.title}
                </button>
                {i === index && <p>{item.caption}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div className="tour-screen">
          <div className="shot-bar">
            <span className="mono" aria-live="polite">
              {step.role}
            </span>
            {controls}
          </div>
          <button
            className="shot"
            data-menu={fullMenu}
            aria-label={"Enlarge screenshot — " + step.title}
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <Image
              key={src}
              src={src}
              alt={alt}
              fill
              unoptimized
              loading="eager"
            />
            <span aria-hidden="true">Expand ↗</span>
          </button>
          <div className="tour-mobile">
            <Dropdown
              label="Workflow step"
              items={steps.map((item, i) => number(i + 1) + " / " + item.title)}
              value={index}
              change={choose}
            />
            <p aria-live="polite">{step.caption}</p>
          </div>
          <div className="shot-note">
            <span>
              {fullMenu
                ? "Expand to scroll the full menu"
                : "Personal details masked"}
            </span>
            {step.operation && (
              <button
                onClick={() => {
                  setDemo({ step, run: demo.run + 1 });
                  simulation.current?.focus({ preventScroll: true });
                  simulation.current?.scrollIntoView();
                }}
              >
                Simulate · {step.operation} ↓
              </button>
            )}
          </div>
        </div>
        <dialog
          className="shot-dialog"
          aria-label={name + " — " + step.title}
          ref={dialog}
          onClose={() => setZoom(false)}
        >
          <div className="shot-bar">
            <strong aria-live="polite">{step.title}</strong>
            {controls}
            <button
              className="zoom"
              aria-pressed={zoom}
              onClick={() => setZoom(!zoom)}
            >
              {zoom ? "Fit" : "Zoom in"}
            </button>
            <button
              className="close"
              aria-label="Close screenshot"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          <div className="shot-viewport" key={src} data-menu={fullMenu}>
            <button
              className={zoom ? "zoomed" : ""}
              aria-label={zoom ? "Fit to screen" : "Zoom screenshot"}
              onClick={() => setZoom(!zoom)}
            >
              <Image key={src} src={src} alt={alt} fill unoptimized />
            </button>
          </div>
          <p>{step.caption}</p>
        </dialog>
      </section>
      <div id="simulation" ref={simulation} tabIndex={-1}>
        {project === "kojin" ? (
          <OrderDemo
            key={demo.run}
            initialOperation={demo.step.operation}
            initialScenario={demo.step.scenario}
          />
        ) : (
          <section className="study-demo" aria-labelledby="simulation-title">
            <div className="study-copy">
              <div className="mono accent">System architecture</div>
              <h2 id="simulation-title">
                Behind a request<span className="accent">.</span>
              </h2>
              <p>
                Follow an operation from the interface to the database. Select a
                node to inspect its job, or switch scenarios to see what happens
                when a routing rule is missing or a deadline passes.
              </p>
              <p>
                These simulations use sample data. No live tickets or emails are
                created.
              </p>
            </div>
            <Playground
              key={demo.run}
              fixedProject="grievance"
              initialOperation={demo.step.operation}
              initialScenario={demo.step.scenario}
            />
          </section>
        )}
      </div>
    </>
  );
}
