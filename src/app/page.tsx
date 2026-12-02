import { AboutSection } from "@/components/about-section";
import { CareerTimeline } from "@/components/career-timeline";
import { ContactSection } from "@/components/contact-section";
import { FeaturedProjects } from "@/components/featured-projects";
import { MotionFeatures } from "@/components/motion-features";
import { PortfolioHero } from "@/components/portfolio-hero";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { portfolio } from "@/content/portfolio";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  path: "/",
  title: "Aditya Govil | Full-Stack Developer Portfolio",
  description: "Explore Aditya Govil’s full-stack portfolio, featuring ZWIGATO’s food delivery microservices and projects in inventory, AI interviews, and team task management.",
});

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about", relatedHrefs: ["#skills"] },
  { label: "Work", href: "#work" },
  { label: "Career", href: "#career", relatedHrefs: ["#experience", "#education", "#achievements"] },
  { label: "Contact", href: "#contact" },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader items={navigation} />
      <main className="shell" id="main-content" tabIndex={-1}>
        <MotionFeatures>
          <PortfolioHero resumeHref={portfolio.resumeHref} />
          <AboutSection />
          <SkillsSection />
          <FeaturedProjects />
          <CareerTimeline />
          <ContactSection />
        </MotionFeatures>
      </main>
    </>
  );
}

