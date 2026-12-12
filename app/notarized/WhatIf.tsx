"use client";

import { useState } from "react";

type Outcome = { covered: boolean; text: string };

type Scenario = {
  id: string;
  label: string;
  today: Outcome;
  sello: Outcome;
};

const SCENARIOS: Scenario[] = [
  {
    id: "rewrite",
    label: "The agent's log gets edited",
    today: { covered: false, text: "The log is the only record, so the edited version is the one you read." },
    sello: {
      covered: true,
      text: "You read receipts signed by the services, so an edited log stands out against them.",
    },
  },
  {
    id: "forge",
    label: "The agent reports something that never happened",
    today: { covered: false, text: "A line in the trace looks like any other. Nothing checks it against the outside world." },
    sello: {
      covered: true,
      text: "A real action comes with a receipt signed by the service. A made-up one has none.",
    },
  },
  {
    id: "tamper",
    label: "A logged receipt is changed later",
    today: { covered: false, text: "The records live on servers the operator controls." },
    sello: {
      covered: true,
      text: "Changing an entry changes the Merkle root, and independent witnesses already cosigned the old one.",
    },
  },
  {
    id: "read",
    label: "Someone else reads your receipts",
    today: { covered: false, text: "Traces sit on the operator's infrastructure in plain text." },
    sello: {
      covered: true,
      text: "Receipts are sealed to your key. Others see only which service signed and when.",
    },
  },
  {
    id: "swap",
    label: "Receipts get sealed to the wrong key",
    today: { covered: false, text: "Nothing is sealed to you in the first place." },
    sello: {
      covered: true,
      text: "Your key is a claim inside the signed token, so changing it breaks the signature.",
    },
  },
  {
    id: "silence",
    label: "The agent acts without calling any service",
    today: { covered: false, text: "No trace, no evidence." },
    sello: {
      covered: false,
      text: "No call means no receipt. The paper lists this as an open problem.",
    },
  },
];

function Verdict({ title, outcome }: { title: string; outcome: Outcome }) {
  return (
    <div className={`nz-verdict ${outcome.covered ? "is-covered" : "is-open"}`}>
      <div className="nz-verdict-head">
        {title} · <strong>{outcome.covered ? "covered" : "not covered"}</strong>
      </div>
      <p>{outcome.text}</p>
    </div>
  );
}

export function WhatIf() {
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const selected = SCENARIOS.find((scenario) => scenario.id === selectedId) ?? SCENARIOS[0];

  return (
    <div className="nz-whatif">
      <div className="nz-whatif-list" role="radiogroup" aria-label="Pick a scenario">
        {SCENARIOS.map((scenario) => (
          <button
            key={scenario.id}
            type="button"
            role="radio"
            aria-checked={scenario.id === selectedId}
            className="nz-whatif-option"
            onClick={() => setSelectedId(scenario.id)}
          >
            {scenario.label}
          </button>
        ))}
      </div>
      <div className="nz-whatif-results" aria-live="polite">
        <Verdict title="Today" outcome={selected.today} />
        <Verdict title="With Sello" outcome={selected.sello} />
      </div>
    </div>
  );
}
