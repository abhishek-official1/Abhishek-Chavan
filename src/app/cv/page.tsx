import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { ArrowUpRight, Download } from "lucide-react";
import type { Metadata } from "next";

import { profile } from "@/content/profile";
import { withBasePath } from "@/lib/paths";

import styles from "./cv.module.css";

export const metadata: Metadata = {
  title: "CV",
  description: `View or download ${profile.name}'s curriculum vitae.`,
};

function getCvFilename() {
  const directory = join(process.cwd(), "public", "documents", "CV");
  if (!existsSync(directory)) return undefined;

  const pdfs = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.pdf$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort();

  return pdfs.find((name) => name.toLowerCase() === "cv.pdf") ?? pdfs[0];
}

export default function CvPage() {
  const filename = getCvFilename();
  const pdfUrl = filename && withBasePath(`/documents/CV/${encodeURIComponent(filename)}`);

  return (
    <main id="main-content" className={`shell ${styles.page}`}>
      <header className={styles.header}>
        <div>
          <h1 className="heading-1">Curriculum vitae</h1>
          <p className={styles.name}>{profile.name}</p>
        </div>
        {pdfUrl && (
          <div className={styles.actions}>
            <a className="btn" href={pdfUrl} download={filename}>
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
            <a className="btn btn-outline" href={pdfUrl} target="_blank" rel="noreferrer">
              Open PDF
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        )}
      </header>

      {pdfUrl ? (
        <object
          className={styles.preview}
          data={pdfUrl}
          type="application/pdf"
          aria-label={`${profile.name}'s CV preview`}
        >
          <p className={styles.fallback}>
            <a className="text-link" href={pdfUrl} target="_blank" rel="noreferrer">
              Open the CV as a PDF
            </a>
          </p>
        </object>
      ) : (
        <p className={styles.fallback}>The CV is currently unavailable.</p>
      )}
    </main>
  );
}
