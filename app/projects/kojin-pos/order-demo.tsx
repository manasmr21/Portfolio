"use client";

import { useState } from "react";
import Playground from "../../playground";

const examples = [
  [
    "Create order",
    "Price an order",
    "Two items at ₹120 each, with a ₹20 variant and a ₹10 extra per item, come to ₹300. The server checks the catalog before saving the order.",
  ],
  [
    "Look up customer",
    "Find a customer",
    "The register looks up a phone number after typing pauses. Compare a returning customer’s points balance with an unknown number.",
  ],
  [
    "Redeem loyalty points",
    "Apply loyalty points",
    "The server checks the balance and redemption rules before applying a discount. Try an account with too few points.",
  ],
  [
    "Print kitchen ticket",
    "Send a kitchen ticket",
    "The browser sends preparation instructions to a thermal printer. Try the disconnected printer scenarios to see how the queue responds.",
  ],
  [
    "Complete order",
    "Close the order",
    "The register updates immediately. If the server cannot find the order, the interface restores the previous list and detail views.",
  ],
  [
    "Print receipt",
    "Print the bill",
    "The receipt includes prices and totals. Follow the print job through the serial connection, or try an interrupted write.",
  ],
];

export default function OrderDemo({
  initialOperation,
  initialScenario,
}: {
  initialOperation?: string;
  initialScenario?: string;
}) {
  const [selected, setSelected] = useState(() =>
    Math.max(
      0,
      examples.findIndex(([op]) => op === initialOperation),
    ),
  );
  const [run, setRun] = useState(0);
  return (
    <section className="study-demo" aria-label="Café order simulation">
      <div>
        <h2 className="mono accent">Order walkthrough / simulation</h2>
        <ol className="study-steps">
          {examples.map(([operation, title, text], i) => (
            <li key={operation}>
              <button
                aria-current={selected === i ? "step" : undefined}
                onClick={() => {
                  setSelected(i);
                  setRun(run + 1);
                }}
              >
                {title}
              </button>
              {selected === i && <p>{text}</p>}
            </li>
          ))}
        </ol>
      </div>
      <Playground
        key={run}
        fixedProject="pos"
        initialOperation={examples[selected][0]}
        initialScenario={run === 0 ? initialScenario : undefined}
        onOperationChange={(op) => {
          const index = examples.findIndex(([name]) => name === op);
          if (index >= 0) setSelected(index);
        }}
      />
    </section>
  );
}
