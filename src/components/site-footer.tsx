import Link from "next/link";

import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer portfolio-footer">
      <div className="shell portfolio-footer-inner">
        <div>
          <p className="portfolio-footer-name">{profile.name}</p>
          <p className="meta">Biomedical engineering and computational biology</p>
        </div>
        <div className="portfolio-footer-links">
          <a className="text-link" href={`mailto:${profile.email}`}>Email</a>
          <a className="text-link" href={profile.github}>GitHub</a>
          <Link className="text-link" href="/contact/">Contact</Link>
          <Link className="text-link" href="/cv/">CV</Link>
        </div>
      </div>
    </footer>
  );
}
