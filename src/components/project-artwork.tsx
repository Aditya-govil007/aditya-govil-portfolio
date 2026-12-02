import type { CSSProperties } from "react";
import type { ProjectMotif } from "@/content/projects";

const waveform = [12, 20, 34, 50, 30, 64, 88, 48, 66, 98, 74, 42, 58, 88, 66, 36, 52, 24, 36, 18, 12];
const shelves = [[2, 3, 2], [3, 2, 2], [2, 2, 3]];
const lanes = [2, 3, 1];

export function ProjectArtwork({ motif }: { motif: ProjectMotif }) {
  return (
    <div className={`project-art project-art--${motif}`} aria-hidden="true">
      {motif === "shelves" && (
        <div className="project-art__shelves">
          {shelves.map((shelf, rowIndex) => (
            <div key={rowIndex}>
              {shelf.map((size, index) => <span key={index} style={{ flexGrow: size }} />)}
            </div>
          ))}
        </div>
      )}
      {motif === "waveform" && (
        <div className="project-art__waveform">
          {waveform.map((height, index) => (
            <span key={index} style={{ "--wave-height": `${height}%` } as CSSProperties} />
          ))}
        </div>
      )}
      {motif === "kanban" && (
        <div className="project-art__lanes">
          {lanes.map((cards, laneIndex) => (
            <div key={laneIndex}>
              {Array.from({ length: cards }, (_, index) => <span key={index} />)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

