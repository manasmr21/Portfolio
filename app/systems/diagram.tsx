import { useEffect, useRef, type RefObject } from "react";
import { Icon } from "./icons";
import {
  diagramEdges,
  edgesFor,
  type Edge,
  type Operation,
  type Scenario,
  type Slot,
  type SystemNode,
} from "./model";

const center = (id: Slot, parallel: boolean) => ({
  x: 72 + 168 * (id % 3),
  y: 132 + (Math.floor(id / 3) - 1) * (parallel ? 90 : 64),
});

// Paths terminate at the node borders, including the split and join
// between concurrent reads and the service that consumes their results.
function pathFor({ from, to }: Edge, parallel: boolean) {
  const a = center(from, parallel),
    b = center(to, parallel);
  const dx = Math.sign(b.x - a.x),
    dy = Math.sign(b.y - a.y);
  const half = parallel ? 31 : 40;
  if (!dy) {
    if (Math.abs(a.x - b.x) > 168) {
      return `M${a.x} ${a.y + half}v6q0 10 -10 10H${b.x + 10}q-10 0 -10 -10v-6`;
    }
    return `M${a.x + dx * 65} ${a.y}H${b.x - dx * 65}`;
  }
  if (!dx) return `M${a.x} ${a.y + dy * half}V${b.y - dy * half}`;
  const bend = (a.y + b.y) / 2;
  const x1 = a.x + dx * 22,
    x2 = b.x - dx * 22;
  return `M${x1} ${a.y + half}V${bend - 7}q0 7 ${dx * 7} 7H${x2 - dx * 7}q${dx * 7} 0 ${dx * 7} 7V${b.y - half}`;
}

type ViewProps = {
  operation: Operation;
  scenario: Scenario;
  index: number;
  inspect: (node: SystemNode) => void;
};

export function Diagram({
  operation,
  scenario,
  index,
  inspect,
  svgRef,
  finished,
}: ViewProps & {
  svgRef: RefObject<SVGSVGElement | null>;
  finished: boolean;
}) {
  const { events } = scenario;
  const parallel = operation.nodes.some((n) => n.id >= 3 && n.id <= 5);
  const travel = edgesFor(events, index);
  const past = events.slice(0, index + 1);
  return (
    <div className={"flow-map" + (parallel ? " branched" : "")}>
      <svg
        ref={svgRef}
        className="flow-wires"
        viewBox="0 0 480 264"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="flow-arrow"
            markerWidth="6"
            markerHeight="8"
            refX="5"
            refY="4"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path d="M0 0L6 4L0 8Z" fill="currentColor" />
          </marker>
        </defs>
        {diagramEdges(operation, scenario).map((edge) => {
          const { from, to } = edge;
          const matches = (e: Edge) => e.from === from && e.to === to;
          const moving = !finished && travel.some(matches);
          const used = past.some((_, i) => edgesFor(events, i).some(matches));
          return (
            <g
              key={from + "-" + to}
              className={moving ? "travel" : used ? "traced" : ""}
              strokeDasharray={edge.skipped ? "3 4" : undefined}
              opacity={edge.skipped ? 0.55 : 1}
            >
              <path
                d={pathFor(edge, parallel)}
                fill="none"
                stroke="currentColor"
                vectorEffect="non-scaling-stroke"
                markerEnd="url(#flow-arrow)"
              />
              {moving && (
                <circle className="packet" r="4.3" visibility="hidden" />
              )}
            </g>
          );
        })}
      </svg>
      {operation.nodes.map((node, i) => {
        const { x, y } = center(node.id, parallel);
        const hit = past.filter((event) => event.targets.includes(node.id));
        const failed = hit.some((event) => event.failed);
        const active = events[index]?.targets.includes(node.id);
        return (
          <button
            type="button"
            key={node.id}
            className="flow-node"
            style={{ left: x / 4.8 + "%", top: y / 2.64 + "%" }}
            data-state={
              failed
                ? "failed"
                : active
                  ? "active"
                  : hit.length
                    ? "passed"
                    : "waiting"
            }
            aria-label={"Inspect " + node.name + " · " + node.tech}
            aria-haspopup="dialog"
            onClick={() => inspect(node)}
          >
            <span className="node-number" aria-hidden="true">
              {failed ? "!" : String(i + 1).padStart(2, "0")}
            </span>
            <Icon name={node.icon} size={19} />
            <strong>{node.name}</strong>
            <small>{node.tech}</small>
          </button>
        );
      })}
      {!parallel && <span className="flow-method">{operation.method}</span>}
    </div>
  );
}

export function Timeline({ operation, scenario, index, inspect }: ViewProps) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const row = list.current?.children[index] as HTMLElement | undefined;
    if (!list.current) return;
    list.current.scrollTop = row
      ? row.offsetTop - list.current.clientHeight / 2 + row.offsetHeight / 2
      : 0;
  }, [index, scenario]);
  return (
    <ol className="flow-timeline" ref={list} aria-label="Request timeline">
      {scenario.events.map((event, i) => {
        const targets = event.targets.map((id) =>
          operation.nodes.find((n) => n.id === id)!,
        );
        return (
          <li
            key={i}
            data-state={
              i > index
                ? "waiting"
                : event.failed
                  ? "failed"
                  : i === index
                    ? "active"
                    : "passed"
            }
            aria-current={i === index ? "step" : undefined}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            <div>
              {targets.map((node) => (
                <button
                  key={node.id}
                  aria-haspopup="dialog"
                  onClick={() => inspect(node)}
                >
                  {node.name} ↗
                </button>
              ))}
              <p>{event.log}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
