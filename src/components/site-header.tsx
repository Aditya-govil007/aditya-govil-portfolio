"use client";

import { Asterisk, Menu, X } from "lucide-react";
import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";

type NavigationItem = {
  label: string;
  href: string;
  relatedHrefs?: readonly string[];
};

const navigationId = "primary-navigation-links";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function SiteHeader({ items }: { items: readonly NavigationItem[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const home = items[0].href;
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const activeHref = items.find(({ href, relatedHrefs }) => href === hash || relatedHrefs?.includes(hash))?.href ?? home;

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="shell site-header__inner">
        <a href={home} className="wordmark" onClick={() => setIsOpen(false)}>
          <Asterisk size={25} strokeWidth={2.5} aria-hidden="true" />
          <span>Aditya Govil</span>
        </a>
        <nav
          aria-label="Primary"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsOpen(false);
            }
          }}
        >
          <button
            ref={menuButton}
            className="action action--outline menu-toggle"
            type="button"
            aria-expanded={isOpen}
            aria-controls={navigationId}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? "Close" : "Menu"}
            {isOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
          <ul id={navigationId} className="site-nav__links" data-open={isOpen}>
            {items.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  aria-current={href === activeHref ? "location" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

