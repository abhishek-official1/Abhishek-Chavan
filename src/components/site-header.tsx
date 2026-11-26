"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { profile } from "@/content/profile";
import { SceneMotionToggle } from "./scene-motion";

const navigation = [
  { href: "/research/", label: "Research" },
  { href: "/projects/", label: "Projects" },
  { href: "/experience/", label: "Experience" },
  { href: "/about/", label: "About" },
  { href: "/credentials/", label: "Education" },
  { href: "/notes/", label: "Notes" },
  { href: "/contact/", label: "Contact" },
  { href: "/cv/", label: "CV" },
] as const;

function NavigationLinks({
  pathname,
  mobile,
  onNavigate,
}: {
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <ul className={mobile ? "nav-mobile-links" : "nav-links"}>
      {navigation.map(({ href, label }) => {
        const route = href.slice(0, -1);
        const currentPath = pathname.replace(/\/$/, "");
        const exact = currentPath === route;
        const active = exact || currentPath.startsWith(href);

        return (
          <li key={href}>
            <Link
              className={`${mobile ? "nav-mobile-link" : "nav-link"}${active ? " nav-link-active" : ""}`}
              href={href}
              aria-current={exact ? "page" : active ? "location" : undefined}
              onClick={onNavigate}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Navigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell site-nav-shell">
        <div className="nav-inner">
          <Link href="/" className="nav-name" onClick={() => setOpen(false)}>
            {profile.name}
          </Link>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <NavigationLinks pathname={pathname} />
          </nav>

          <div className="nav-actions">
            <SceneMotionToggle />
            <button
              ref={toggle}
              className="nav-toggle"
              type="button"
              onClick={() => setOpen((current) => !current)}
              aria-controls="mobile-navigation"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`hamburger${open ? " hamburger-open" : ""}`} aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav id="mobile-navigation" className="nav-disclosure" aria-label="Primary navigation" hidden={!open}>
          <NavigationLinks pathname={pathname} mobile onNavigate={() => setOpen(false)} />
        </nav>
      </div>
    </header>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}
