import { ArrowDown, ArrowUpRight, Bike, CreditCard, Store } from "lucide-react";
import Link from "next/link";
import { supportingProjects, zwigato } from "@/content/projects";
import { ProjectArtwork } from "./project-artwork";
import { ProjectLinks } from "./project-links";

const stepIcons = { payment: CreditCard, restaurant: Store, rider: Bike };

function TechnologyStack({ stack }: { stack: readonly string[] }) {
  return (
    <ul className="project-stack" aria-label="Technology stack">
      {stack.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
  );
}

export function FeaturedProjects() {
  return (
    <section className="work-section" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="work-section__heading">
        <h2 className="section-title" id="work-title">Featured work<span aria-hidden="true">.</span></h2>
      </div>

      <div className="featured-projects">
        <article className="featured-project" aria-labelledby="project-zwigato">
          <div className="featured-project__content">
            <p className="micro section-kicker">{zwigato.field}</p>
            <h3 id="project-zwigato">{zwigato.name}</h3>
            <p>{zwigato.summary}</p>
            <TechnologyStack stack={zwigato.stack} />
            <ProjectLinks projectName={zwigato.name} slug={zwigato.slug} urls={zwigato.urls}>
              <Link className="action action--primary" href="/work/zwigato">
                Read the case study <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </ProjectLinks>
          </div>
          <div className="featured-project__visual" aria-hidden="true">
            <p className="micro">Order lifecycle</p>
            {zwigato.previewSteps.map(({ label, icon }, index) => {
              const Icon = stepIcons[icon];
              return (
                <div className="featured-project__stage" key={label}>
                  {index > 0 && <ArrowDown className="featured-project__connector" size={16} />}
                  <div><Icon size={18} /><span>{label}</span></div>
                </div>
              );
            })}
          </div>
        </article>

        <div className="supporting-projects">
          {supportingProjects.map((project) => (
            <article className="supporting-project" aria-labelledby={`project-${project.slug}`} key={project.slug}>
              <ProjectArtwork motif={project.motif} />
              <div className="supporting-project__body">
                <p className="micro">{project.field}</p>
                <h3 id={`project-${project.slug}`}>{project.name}</h3>
                <p className="supporting-project__summary">{project.summary}</p>
                <TechnologyStack stack={project.stack} />
                <ProjectLinks projectName={project.name} slug={project.slug} urls={project.urls} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

