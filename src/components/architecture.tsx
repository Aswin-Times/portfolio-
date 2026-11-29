"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { DiagramNode } from "@/content/projects";

const stateLabels = { unverified: "Integration unverified", planned: "Planned" };

export function Architecture({ nodes, note }: { nodes: DiagramNode[]; note?: string }) {
  const [active, setActive] = useState(0);
  const selected = nodes[active];
  return (
    <div className="architecture">
      <ol className="architecture-nodes" aria-label="Architecture steps">
        {nodes.map((node, index) => (
          <li key={node.label}>
            <button type="button" aria-pressed={index === active} aria-controls="architecture-detail" onClick={() => setActive(index)}>
              <span className="node-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="node-label">{node.label}</span>
              {node.state && <span className="node-state">{stateLabels[node.state]}</span>}
            </button>
            {index < nodes.length - 1 && <ArrowRight className="node-arrow" size={14} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="architecture-detail" id="architecture-detail" aria-live="polite" aria-atomic="true">
        <span className="eyebrow">Step {String(active + 1).padStart(2, "0")}</span>
        <h3>{selected.label}</h3>
        <p>{selected.description}</p>
      </div>
      {note && <p className="architecture-note">{note}</p>}
    </div>
  );
}
