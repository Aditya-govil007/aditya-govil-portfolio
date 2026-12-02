import { ArrowDownRight } from "lucide-react";

export function AboutSection() {
  return (
    <section className="editorial-grid about-section" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="about-section__lead section-enter">
        <h2 className="micro section-kicker" id="about-title">About me</h2>
        <p className="section-title about-section__statement">
          I like solving problems <em>across the stack.</em>
        </p>
      </div>
      <div className="about-section__body section-enter">
        <p>
          I’m Aditya, a full-stack software developer. I’m drawn to problems that
          start in the interface and follow you into the backend. An order update,
          for example, has to make sense on screen and reach the right people
          when the underlying state changes.
        </p>
        <p>
          I’m interested in how applications scale as more people rely on them.
          That means thinking about where a responsibility belongs, how services
          communicate, and how the next change will fit.
        </p>
        <a className="section-link" href="#skills">
          Explore technical skills <ArrowDownRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

