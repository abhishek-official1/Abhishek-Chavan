import { getDatahubExample } from "@/content/datahub-example";

type Example = ReturnType<typeof getDatahubExample>;

export function DatahubFlatChart({ example }: { example: Example }) {
  return (
    <div className="datahub-flat-chart" aria-hidden="true">
      {example.bins.map(({ label, count, color }) => (
        <div className="datahub-flat-bin" key={label}>
          <div style={{ height: `${count * 25}%`, backgroundColor: color }} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function DatahubFigureResults({ example }: { example: Example }) {
  const { rows, bins, plotted, missing, environment } = example;
  const query = [
    "SELECT mag_id, environment, completeness_pct",
    "FROM example_genome_metadata",
    ...(environment === "All environments" ? [] : [`WHERE environment = '${environment}'`]),
    "ORDER BY mag_id;",
  ].join("\n");

  return (
    <div className="datahub-figure-results">
      <div role="status">
        <p><strong>{rows.length} rows selected · {plotted} plotted · {missing} missing</strong></p>
        <ul className="datahub-figure-legend" aria-label="Completeness bins">
          {bins.map(({ label, count, color }) => (
            <li key={label}>
              <span className="datahub-figure-key" style={{ backgroundColor: color }} aria-hidden="true" />
              {label} <strong>{count}</strong>
            </li>
          ))}
        </ul>
      </div>
      <details className="datahub-query-inspector">
        <summary>Inspect query and rows</summary>
        <pre><code>{query}</code></pre>
        <p>Rows with a missing estimate stay in the query result and contribute no block to the chart.</p>
        <div className="datahub-query-table">
          <table aria-label="Example query result">
            <thead><tr><th scope="col">Genome</th><th scope="col">Environment</th><th scope="col">Completeness</th></tr></thead>
            <tbody>
              {rows.map(({ id, environment: source, completeness }) => (
                <tr key={id}><td>{id}</td><td>{source}</td><td>{completeness === null ? "Missing" : `${completeness}%`}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
