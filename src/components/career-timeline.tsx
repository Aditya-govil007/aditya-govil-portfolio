import { ArrowDownRight, ArrowUpRight, Award, BriefcaseBusiness, GraduationCap } from "lucide-react";
import Link from "next/link";
import { careerSections } from "@/content/career";
import { CareerReveal } from "./career-reveal";

const sectionIcons = {
  experience: BriefcaseBusiness,
  education: GraduationCap,
  achievements: Award,
};

export function CareerTimeline() {
  return (
    <section className="editorial-grid career" id="career" tabIndex={-1} aria-labelledby="career-title">
      <header className="career__heading">
        <h2 className="section-title" id="career-title">Career timeline<span aria-hidden="true">.</span></h2>
        <nav className="career__index" aria-label="Career timeline">
          <ul>
            {careerSections.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="section-link">
                  {title} <ArrowDownRight size={15} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="career__track">
        {careerSections.map(({ id, title, entries }) => {
          const Icon = sectionIcons[id];

          return (
            <section className="career__section" id={id} tabIndex={-1} aria-labelledby={`${id}-title`} key={id}>
              <CareerReveal>
                <h3 className="career__section-title" id={`${id}-title`}>
                  <Icon size={19} aria-hidden="true" />
                  <span>{title}</span>
                </h3>
                <ol className="career__entries">
                  {entries.map(({ title, organization, period, description, highlights, metric, topics, link }) => (
                    <li className="panel career__entry" data-section={id} key={JSON.stringify([title, organization, period])}>
                      {period && <p className="micro career__period">{period}</p>}
                      <h4>
                        {metric && <><span className="career__metric">{metric}</span>{" "}</>}
                        <span>{title}</span>
                      </h4>
                      {organization && <p className="career__organization">{organization}</p>}
                      {description && <p className="career__description">{description}</p>}
                      {highlights && (
                        <dl className="career__highlights">
                          {highlights.map(({ label, description }) => (
                            <div key={label}>
                              <dt>{label}</dt>
                              <dd>{description}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      {topics && (
                        <ul className="career__topics" aria-label="Problem-solving topics">
                          {topics.map((topic) => <li key={topic}>{topic}</li>)}
                        </ul>
                      )}
                      {link && (
                        <Link className="section-link" href={link.href}>
                          {link.label} <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      )}
                    </li>
                  ))}
                </ol>
              </CareerReveal>
            </section>
          );
        })}
      </div>
    </section>
  );
}

