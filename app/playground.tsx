"use client";

import { useEffect, useRef, useState } from "react";
import Dropdown from "./dropdown";
import { Diagram, Timeline } from "./systems/diagram";
import { Icon } from "./systems/icons";
import { kojin } from "./systems/kojin";
import { grievance } from "./systems/grievance";
import type { SystemNode } from "./systems/model";
import { usePlayback } from "./systems/use-playback";
import "./systems/playground.css";

const projects = [
  { label: "Kojjin POS", operations: kojin },
  { label: "Grievance", operations: grievance },
];
const number = (value: number) => String(value).padStart(2, "0");

const speeds = [0.5, 1, 1.5, 2];

export default function Playground({
  fixedProject,
  initialOperation,
  initialScenario,
  onOperationChange,
}: {
  fixedProject?: "pos" | "grievance";
  initialOperation?: string;
  initialScenario?: string;
  onOperationChange?: (name: string) => void;
}) {
  const [project, setProject] = useState(fixedProject === "grievance" ? 1 : 0);
  const [choice, setChoice] = useState(() =>
    Math.max(
      0,
      projects[project].operations.findIndex(
        (op) => op.name === initialOperation,
      ),
    ),
  );
  const { operations } = projects[project];
  const operation = operations[choice];
  const [branch, setBranch] = useState(() =>
    Math.max(
      0,
      operation.scenarios.findIndex((item) => item.name === initialScenario),
    ),
  );
  const [timeline, setTimeline] = useState(false);
  const [inspector, setInspector] = useState<{ node?: SystemNode }>();
  const selected = inspector?.node;
  const dialog = useRef<HTMLDialogElement>(null);
  const scenario = operation.scenarios[branch];
  const { events } = scenario;
  const player = usePlayback(events.length);
  const { state, index } = player;
  const running = state === "running",
    finished = state === "finished";
  const failed = events.slice(0, index + 1).some((e) => e.failed);
  const status = finished ? scenario.outcome : state;
  const playLabel = running
    ? "Pause"
    : state === "paused"
      ? "Resume"
      : finished
        ? "Replay"
        : "Run";

  function chooseProject(i: number) {
    if (i === project) return;
    setProject(i);
    chooseOperation(0);
  }
  function chooseOperation(i: number) {
    setChoice(i);
    setBranch(0);
    player.reset();
  }
  function inspect(node?: SystemNode) {
    player.pause();
    setInspector({ node });
  }

  // Focus the dialog only after its accessible name matches the selection.
  useEffect(() => {
    if (!inspector || !dialog.current) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }, [inspector]);

  const view = { operation, scenario, index, inspect };
  return (
    <section
      ref={player.root}
      className="lab"
      aria-label="System architecture playground"
      data-failed={failed}
    >
      <div className="flow-heading">
        <h2>
          <Icon name="architecture" size={17} />
          Systems playground
        </h2>
        <span className="flow-status" role="status">
          {status}
        </span>
      </div>
      {!fixedProject && (
        <div className="flow-projects" role="group" aria-label="Select project">
          {projects.map(({ label }, i) => (
            <button
              key={label}
              aria-pressed={project === i}
              onClick={() => chooseProject(i)}
            >
              <span>{number(i + 1)} /</span> {label}
            </button>
          ))}
        </div>
      )}
      <div className="flow-settings">
        <div className="flow-picker">
          <span>Operation</span>
          <Dropdown
            label="Operation"
            items={operations.map((op) => op.name)}
            value={choice}
            change={(i) => {
              chooseOperation(i);
              onOperationChange?.(operations[i].name);
            }}
          />
        </div>
        <div className="flow-picker">
          <span>Scenario</span>
          <Dropdown
            label="Scenario"
            items={operation.scenarios.map((s) => s.name)}
            value={branch}
            change={(i) => {
              setBranch(i);
              player.reset();
            }}
          />
        </div>
      </div>
      <div className="flow-view">
        <div role="group" aria-label="Select view">
          <button aria-pressed={!timeline} onClick={() => setTimeline(false)}>
            <Icon name="architecture" size={14} />
            Architecture
          </button>
          <button aria-pressed={timeline} onClick={() => setTimeline(true)}>
            <Icon name="timeline" size={14} />
            Timeline
          </button>
        </div>
        <button aria-haspopup="dialog" onClick={() => inspect()}>
          <Icon name="code" size={15} />
          Details
        </button>
      </div>
      <div key={operation.name} className="flow-stage">
        {timeline ? (
          <Timeline {...view} />
        ) : (
          <Diagram {...view} finished={finished} svgRef={player.svg} />
        )}
      </div>
      <div className="flow-console">
        <div className="flow-caption">
          <span>
            <Icon name="terminal" size={14} />
            Simulated log
          </span>
          <span>
            {number(index + 1)} / {number(events.length)}
          </span>
        </div>
        <div
          className="flow-lines"
          role="log"
          aria-label="Simulated execution"
          aria-relevant="additions"
        >
          {index < 0 ? (
            <span>Ready. Run the simulation or inspect a node.</span>
          ) : (
            events.slice(Math.max(0, index - 1), index + 1).map((e, i) => (
              <div key={e.log} data-error={e.failed}>
                <span>{number(Math.max(0, index - 1) + i + 1)}</span>
                {e.log}
              </div>
            ))
          )}
        </div>
      </div>
      <div className="flow-steps" aria-hidden="true">
        {events.map((e, i) => (
          <i
            key={i}
            data-state={i > index ? "waiting" : e.failed ? "failed" : "passed"}
          />
        ))}
      </div>
      <div className="flow-controls">
        <button id="run" className="run" onClick={player.toggle}>
          <Icon
            name={running ? "pause" : finished ? "replay" : "play"}
            size={14}
          />
          {playLabel}
        </button>
        <button
          title="Replay from start"
          aria-label="Replay from start"
          onClick={player.start}
        >
          <Icon name="replay" />
        </button>
        <button title="Reset" aria-label="Reset" onClick={player.reset}>
          <Icon name="reset" />
        </button>
        <Dropdown
          label="Simulation speed"
          items={speeds.map((speed) => speed + "×")}
          value={speeds.indexOf(player.speed)}
          change={(i) => player.setSpeed(speeds[i])}
        />
      </div>

      <dialog
        ref={dialog}
        className="flow-inspector"
        aria-labelledby="inspect-title"
        onClose={() => setInspector(undefined)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="dialog-inner" key={inspector ? "open" : "closed"}>
          <div className="dialog-top">
            <span className="mono accent">
              {projects[project].label} / {scenario.name}
            </span>
            <button
              className="close"
              aria-label="Close details"
              onClick={() => dialog.current?.close()}
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <h2 id="inspect-title">{selected?.name ?? operation.name}</h2>
          {selected && (
            <>
              <strong>{selected.tech}</strong>
              <p>{selected.role}</p>
              {!events.some((event) => event.targets.includes(selected.id)) && (
                <p className="inspect-note">
                  This scenario skips {selected.name}.
                </p>
              )}
            </>
          )}
          <div className="inspect-method">{operation.method}</div>
          <p className="inspect-note">
            Local simulation · Sample values and abbreviated payloads. No
            external requests.
          </p>
          <details open={!selected}>
            <summary>Execution · {scenario.outcome}</summary>
            <ol>
              {events.map((event, i) => (
                <li
                  key={i}
                  data-error={event.failed}
                  data-match={selected && event.targets.includes(selected.id)}
                >
                  {event.log}
                </li>
              ))}
            </ol>
          </details>
          {scenario.input && (
            <details>
              <summary>Example input</summary>
              <pre>{JSON.stringify(scenario.input, null, 2)}</pre>
            </details>
          )}
          {scenario.output && (
            <details>
              <summary>Example response</summary>
              <pre>{JSON.stringify(scenario.output, null, 2)}</pre>
            </details>
          )}
          {scenario.sql && (
            <details>
              <summary>Parameterized SQL</summary>
              <pre>{scenario.sql}</pre>
            </details>
          )}
        </div>
      </dialog>
    </section>
  );
}
