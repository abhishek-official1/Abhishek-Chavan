import type { ReactNode } from "react";

export function Callout({
  children,
  label = "Research note",
  tone = "accent",
}: {
  children: ReactNode;
  label?: string;
  tone?: "accent" | "neutral" | "subtle";
}) {
  const tones = {
    accent: "border-[var(--accent)] bg-[var(--accent-soft)]",
    neutral: "border-[var(--line-strong)] bg-[var(--bg-elevated)]",
    subtle: "border-[var(--line)] bg-[var(--bg-subtle)]",
  };

  return (
    <aside className={`my-7 rounded-xl border p-5 ${tones[tone]}`}>
      <p className="eyebrow mb-2">{label}</p>
      <div className="leading-relaxed" style={{ color: "var(--ink-soft)" }}>{children}</div>
    </aside>
  );
}
