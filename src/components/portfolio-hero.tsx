import { ArrowDownRight, Download } from "lucide-react";
import { HeroGraphic } from "./hero-graphic";
import { HeroIntro } from "./hero-intro";

export function PortfolioHero({ resumeHref }: { resumeHref?: string }) {
  return (
    <section className="editorial-grid hero" id="home" tabIndex={-1} aria-labelledby="hero-title">
      <HeroIntro>
        <p className="micro hero__role">
          <span>Software Developer / <span className="whitespace-nowrap">Full Stack Developer</span></span>
        </p>
        <h1 className="display-title hero__title" id="hero-title">
          <span>Aditya</span>{" "}
          <span>Govil<span className="hero__period" aria-hidden="true">.</span></span>
        </h1>
        <p className="hero__headline">
          Building digital experiences through code, creativity and engineering.
        </p>
        <div className="hero__actions">
          <a className="action action--primary" href="#work">
            Explore My Work <ArrowDownRight size={18} aria-hidden="true" />
          </a>
          {resumeHref ? (
            <a className="action action--outline" href={resumeHref} download="Aditya-Govil-Resume.pdf">
              Download Resume <Download size={17} aria-hidden="true" />
            </a>
          ) : (
            <button className="action action--outline" type="button" disabled aria-describedby="resume-status">
              Download Resume <Download size={17} aria-hidden="true" />
            </button>
          )}
        </div>
        {!resumeHref && <p className="hero__resume-status" id="resume-status">Updated resume coming soon.</p>}
      </HeroIntro>
      <HeroGraphic />
    </section>
  );
}

