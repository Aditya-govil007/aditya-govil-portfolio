import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { ProjectUrls } from "@/content/projects";

type ProjectLinksProps = {
  projectName: string;
  slug: string;
  urls: ProjectUrls;
  children?: ReactNode;
};

export function ProjectLinks({ projectName, slug, urls, children }: ProjectLinksProps) {
  const demoNoteId = urls.liveDemo?.note ? `demo-access-${slug}` : undefined;

  return (
    <div className="project-links">
      <div className="project-links__actions">
        {children}
        {urls.liveDemo && (
          <a
            className={`action ${children ? "action--outline" : "action--primary"}`}
            href={urls.liveDemo.href}
            aria-label={`Live Demo for ${projectName}`}
            aria-describedby={demoNoteId}
          >
            Live Demo <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
        <a
          className="action action--outline"
          href={urls.repository}
          aria-label={`GitHub Repository for ${projectName}`}
        >
          GitHub Repository <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        {urls.apiDocumentation && (
          <a
            className="action action--outline"
            href={urls.apiDocumentation}
            aria-label={`API Documentation for ${projectName}`}
          >
            API Documentation <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
      {demoNoteId && <small className="project-links__note" id={demoNoteId}>{urls.liveDemo?.note}</small>}
    </div>
  );
}

