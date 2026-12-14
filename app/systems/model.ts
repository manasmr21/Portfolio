export type Icon =
  | "screen"
  | "shield"
  | "code"
  | "store"
  | "compute"
  | "receipt"
  | "person"
  | "printer"
  | "port"
  | "queue"
  | "route"
  | "clock"
  | "mail"
  | "signal"
  | "chat"
  | "check";

// Row-major grid. Most operations follow the perimeter. The middle row
// leaves room for independent reads that run together.
export type Slot = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export function node(
  id: Slot,
  icon: Icon,
  name: string,
  tech: string,
  role: string,
) {
  return { id, icon, name, tech, role };
}
export type SystemNode = ReturnType<typeof node>;

export function step(at: Slot | Slot[], log: string, failed = false) {
  return { targets: Array.isArray(at) ? at : [at], log, failed };
}
export type EventStep = ReturnType<typeof step>;

export type Scenario = {
  name: string;
  events: EventStep[];
  outcome: string;
  input?: object;
  output?: object;
  sql?: string;
};

export type Operation = {
  name: string;
  method: string;
  nodes: SystemNode[];
  scenarios: Scenario[];
};

export type Edge = { from: Slot; to: Slot };
export function edgesFor(events: EventStep[], index: number): Edge[] {
  if (index < 1) return [];
  return events[index - 1].targets.flatMap((from) =>
    events[index].targets
      .filter((to) => to !== from)
      .map((to) => ({ from, to })),
  );
}

export function diagramEdges(operation: Operation, scenario: Scenario) {
  // Keep the default route for context when a branch stops early. Only
  // include alternate paths (such as rollback) in scenarios that take them.
  const edges = new Map<string, Edge & { skipped: boolean }>();
  for (const route of new Set([operation.scenarios[0], scenario])) {
    route.events.forEach((_, index) => {
      for (const edge of edgesFor(route.events, index)) {
        edges.set(edge.from + "-" + edge.to, {
          ...edge,
          skipped: route !== scenario,
        });
      }
    });
  }
  return [...edges.values()];
}
