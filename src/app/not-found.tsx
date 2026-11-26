import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PageArt } from "@/components/page-art";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="shell relative overflow-hidden flex flex-col items-center justify-center min-h-[80vh]"
      style={{
        paddingTop: "clamp(6rem,12vw,10rem)",
        paddingBottom: "clamp(6rem,12vw,10rem)",
        textAlign: "center",
      }}
    >
      <PageArt motif="lost" compact />

      <p
        className="gradient-text relative z-10"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "clamp(6rem,20vw,16rem)",
          fontWeight: 900,
          letterSpacing: "-0.04em",
          lineHeight: 0.9,
          marginBlock: "1rem",
          textShadow: "0 0 40px var(--accent-soft)",
        }}
        aria-hidden="true"
      >
        404
      </p>

      <h1 className="heading-2 relative z-10" style={{ maxWidth: "32rem", marginInline: "auto" }}>
        Page not found
      </h1>
      <p
        className="muted relative z-10"
        style={{
          maxWidth: "28rem",
          marginInline: "auto",
          marginTop: "1.5rem",
          fontSize: "1.0625rem",
          lineHeight: 1.7,
        }}
      >
        You can return home or browse the research archive from the navigation.
      </p>
      <Link className="btn relative z-10" href="/" style={{ marginTop: "3rem" }}>
        <ArrowLeft size={16} aria-hidden="true" /> Return home
      </Link>
    </main>
  );
}
