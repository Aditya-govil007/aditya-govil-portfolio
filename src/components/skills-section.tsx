import { Braces, ChevronDown, Cloud, Database, PanelsTopLeft, Server, Wrench } from "lucide-react";
import { skillCategories } from "@/content/skills";

const categoryIcons = {
  languages: Braces,
  frontend: PanelsTopLeft,
  backend: Server,
  databases: Database,
  cloud: Cloud,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section className="editorial-grid skills-section" id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <header className="skills-section__heading section-enter">
        <h2 className="section-title" id="skills-title">Technical skills<span aria-hidden="true">.</span></h2>
        <p>Explore the technologies by category and see where I’ve used them.</p>
      </header>
      <div className="skills-accordion">
        {skillCategories.map(({ id, label, skills }, index) => {
          const Icon = categoryIcons[id];
          return (
            <details className="skills-accordion__item" name="technical-skills" key={id} open={index === 0}>
              <summary>
                <span className="skills-accordion__icon"><Icon size={18} aria-hidden="true" /></span>
                <span>{label}</span>
                <ChevronDown className="skills-accordion__chevron" size={17} aria-hidden="true" />
              </summary>
              <dl className="skills-accordion__entries">
                {skills.map(({ name, use }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{use}</dd>
                  </div>
                ))}
              </dl>
            </details>
          );
        })}
      </div>
    </section>
  );
}

