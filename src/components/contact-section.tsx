import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { getContactDeliveryConfig } from "@/lib/contact-delivery";
import { ContactForm } from "./contact-form";
import { ContactIntro } from "./contact-intro";

export function ContactSection() {
  const { email, github, linkedin } = portfolio.contact;

  return (
    <section className="contact-section editorial-grid" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <ContactIntro>
        <p className="micro section-kicker">Contact</p>
        <h2 className="section-title contact-section__title" id="contact-title">
          Let’s talk <em>opportunities.</em>
        </h2>
        <p className="contact-section__intro-text">
          I’m open to software development roles and collaborations. Tell me what you’re building or what your team needs.
        </p>
        <address className="contact-section__address">
          <a className="contact-section__email" href={`mailto:${email}`}>
            {email} <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <div className="contact-section__profiles">
            <a className="section-link" href={github}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            {linkedin && (
              <a className="section-link" href={linkedin}>LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
            )}
          </div>
        </address>
      </ContactIntro>
      <ContactForm configured={Boolean(getContactDeliveryConfig())} email={email} />
    </section>
  );
}

