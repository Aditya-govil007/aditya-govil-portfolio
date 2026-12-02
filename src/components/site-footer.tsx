import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { portfolio } from "@/content/portfolio";
import { CopyrightYear } from "./copyright-year";

export function SiteFooter() {
  const { github, linkedin } = portfolio.contact;

  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p>© <CopyrightYear initialYear={new Date().getFullYear()} /> Aditya Govil</p>
        <nav aria-label="Footer" className="site-footer__links">
          <a className="section-link" href={github}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          {linkedin && (
            <a className="section-link" href={linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          )}
          <Link className="section-link" href="/#home">Back to top <ArrowUp size={15} aria-hidden="true" /></Link>
        </nav>
      </div>
    </footer>
  );
}

