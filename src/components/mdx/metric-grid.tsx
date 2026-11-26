export type Metric = {
  value: string;
  label: string;
  context?: string;
};

export function MetricGrid({ metrics }: { metrics: readonly Metric[] }) {
  return (
    <dl className="my-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric) => (
        <div
          className="card"
          key={`${metric.value}-${metric.label}`}
          style={{ padding: "1.25rem" }}
        >
          <dt style={{ fontSize: "0.8125rem", fontWeight: 700, color: "var(--ink-soft)" }}>
            {metric.label}
          </dt>
          <dd
            className="accent-text"
            style={{
              marginTop: "0.5rem",
              fontSize: "1.5rem",
              fontWeight: 800,
              letterSpacing: "-0.035em",
            }}
          >
            {metric.value}
          </dd>
          {metric.context ? (
            <p className="muted" style={{ marginTop: "0.5rem", fontSize: "0.8125rem", lineHeight: 1.6 }}>
              {metric.context}
            </p>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
