"use client";

import { useState } from "react";
import { directoryNodes, lifecycleNodes } from "@/data/iam";

const scenarios = [
  { name: "Oracle offboarding", instruction: "Trace an HR termination through the Oracle leaver workflow.", stages: lifecycleNodes },
  { name: "Active Directory via LDAPS", instruction: "Trace how directory access reaches IdentityIQ for review.", stages: directoryNodes },
];

export default function LifecycleExplorer() {
  const [selected, setSelected] = useState(0);
  const [activeScenario, setActiveScenario] = useState(0);
  const { instruction, stages } = scenarios[activeScenario];
  const node = stages[selected];

  return (
    <figure className="architecture" aria-labelledby="architecture-title">
      <figcaption className="architecture-header">
        <div>
          <p className="eyebrow"><span className="signal-dot" /> Interactive architecture</p>
          <h2 id="architecture-title">Enterprise IAM Lifecycle Lab</h2>
        </div>
        <span className="chip">Independent lab</span>
      </figcaption>
      <div className="architecture-scenarios" role="group" aria-label="Architecture scenario">
        {scenarios.map((scenario, index) => (
          <button key={scenario.name} type="button" aria-pressed={activeScenario === index} aria-controls="architecture-stages architecture-detail" onClick={() => {
            if (index !== activeScenario) {
              setActiveScenario(index);
              setSelected(0);
            }
          }}>{scenario.name}</button>
        ))}
      </div>
      <p className="architecture-instruction">{instruction}</p>
      <ol className="architecture-flow" id="architecture-stages">
        {stages.map((stage, index) => (
          <li key={stage.name}>
            {index > 0 && <span className="flow-arrow" aria-hidden="true" />}
            <button
              type="button"
              aria-pressed={index === selected}
              aria-controls="architecture-detail"
              onClick={() => setSelected(index)}
            >
              <span className="node-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <strong>{stage.name}</strong>
              <span>{stage.subtitle}</span>
            </button>
          </li>
        ))}
      </ol>
      <div id="architecture-detail" className="architecture-detail">
        <div aria-live="polite" aria-atomic="true">
          <h3>{node.name}</h3>
          <p>{node.description}</p>
          <p className="architecture-evidence">{node.evidence}</p>
        </div>
        <a className="text-link" href={node.href}>{node.linkLabel} <span aria-hidden="true">↗</span></a>
      </div>
    </figure>
  );
}
