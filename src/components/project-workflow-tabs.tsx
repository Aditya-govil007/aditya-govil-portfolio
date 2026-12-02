"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { zwigatoWorkflows } from "@/content/projects";

export function ProjectWorkflowTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = zwigatoWorkflows.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }

    event.preventDefault();
    setActiveIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="workflow-tabs">
      <div className="workflow-tabs__list" role="tablist" aria-label="ZWIGATO roles">
        {zwigatoWorkflows.map(({ id, label }, index) => (
          <button
            key={id}
            ref={(element) => { tabs.current[index] = element; }}
            type="button"
            id={`${baseId}-tab-${id}`}
            aria-controls={`${baseId}-panel-${id}`}
            aria-selected={activeIndex === index}
            role="tab"
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {label}
          </button>
        ))}
      </div>
      {zwigatoWorkflows.map(({ id, title, description }, index) => (
        <div
          className="workflow-tabs__panel"
          id={`${baseId}-panel-${id}`}
          key={id}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${id}`}
          tabIndex={0}
          hidden={activeIndex !== index}
        >
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      ))}
    </div>
  );
}

