import { ArrowLeft, ArrowRight, Asterisk } from "lucide-react";
import Link from "next/link";
import { ProjectLinks } from "@/components/project-links";
import { ProjectWorkflowTabs } from "@/components/project-workflow-tabs";
import { deliveryStages, zwigato } from "@/content/projects";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  path: "/work/zwigato",
  title: "ZWIGATO Food Delivery Case Study | Aditya Govil",
  description: "See how ZWIGATO uses Node.js microservices, RabbitMQ messaging, and Socket.IO to coordinate food orders and show live delivery updates.",
});

export default function ZwigatoCaseStudy() {
  return (
    <>
      <header className="site-header case-header">
        <div className="shell site-header__inner">
          <Link href="/#home" className="wordmark">
            <Asterisk size={25} strokeWidth={2.5} aria-hidden="true" />
            <span>Aditya Govil</span>
          </Link>
          <Link href="/#work" className="section-link">
            <ArrowLeft size={17} aria-hidden="true" /> Back to work
          </Link>
        </div>
      </header>

      <main className="shell case-study" id="main-content" tabIndex={-1}>
        <header className="editorial-grid case-intro">
          <div>
            <p className="micro section-kicker">{zwigato.field}</p>
            <h1 className="display-title">{zwigato.name}<span aria-hidden="true">.</span></h1>
          </div>
          <div className="case-intro__aside">
            <p>{zwigato.summary}</p>
            <ProjectLinks projectName={zwigato.name} slug={zwigato.slug} urls={zwigato.urls} />
          </div>
        </header>

        <section className="case-section" aria-labelledby="architecture-title">
          <div className="case-section__heading">
            <h2 className="section-title" id="architecture-title">How orders move</h2>
            <p>RabbitMQ moves business events between services. Socket.IO carries updates to connected dashboards and the customer’s order view.</p>
          </div>
          <ol className="delivery-trace">
            {deliveryStages.map(({ title, channel, description }, index) => (
              <li key={title}>
                <div className="delivery-trace__channel micro">
                  <span>{channel}</span>
                  {index < deliveryStages.length - 1 && <ArrowRight size={17} aria-hidden="true" />}
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="editorial-grid case-section case-section--split" aria-labelledby="workflow-title">
          <div className="case-section__heading">
            <h2 className="section-title" id="workflow-title">Four roles</h2>
            <p>Google sign-in establishes identity. JWT-authenticated routes and sockets, together with role checks, support distinct workflows in the React and TypeScript frontend.</p>
          </div>
          <ProjectWorkflowTabs />
        </section>

        <section className="editorial-grid case-section case-section--split" aria-labelledby="stack-title">
          <div className="case-section__heading">
            <h2 className="section-title" id="stack-title">Service boundaries</h2>
          </div>
          <dl className="service-boundaries">
            <div><dt>Node.js microservices</dt><dd>Auth, Restaurant, Rider, Admin, Realtime, and Utils have separate entry points. The Utils service handles Razorpay and Stripe checkout and verification.</dd></div>
            <div><dt>MongoDB</dt><dd>Stores application records including users, restaurants, carts, orders, and rider profiles. The rider service uses geospatial queries for nearby dispatch.</dd></div>
            <div><dt>Docker</dt><dd>Service Dockerfiles define the container packaging for the Node.js services.</dd></div>
          </dl>
        </section>
      </main>
    </>
  );
}

