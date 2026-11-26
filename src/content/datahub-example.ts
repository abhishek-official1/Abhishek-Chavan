const records = [
  { id: "MAG-01", environment: "Soil", completeness: 74 },
  { id: "MAG-02", environment: "Soil", completeness: 84 },
  { id: "MAG-03", environment: "Soil", completeness: 91 },
  { id: "MAG-04", environment: "Soil", completeness: 94 },
  { id: "MAG-05", environment: "Soil", completeness: null },
  { id: "MAG-06", environment: "Marine", completeness: 79 },
  { id: "MAG-07", environment: "Marine", completeness: 80 },
  { id: "MAG-08", environment: "Marine", completeness: 87 },
  { id: "MAG-09", environment: "Marine", completeness: 89 },
  { id: "MAG-10", environment: "Marine", completeness: null },
  { id: "MAG-11", environment: "Marine", completeness: null },
] as const;

export const datahubViews = [
  { label: "All environments", description: "Compare the completeness distribution across all example records." },
  { label: "Soil", description: "Filter to soil records and inspect which values contribute to the chart." },
  { label: "Marine", description: "Filter to marine records and compare the distribution and missing values with Soil." },
] as const;

const binDefinitions = [
  { label: "Below 80%", min: 0, max: 80, color: "#3157c9" },
  { label: "80–<90%", min: 80, max: 90, color: "#2d7781" },
  { label: "90–100%", min: 90, max: 101, color: "#176b58" },
] as const;

export function getDatahubExample(view: number) {
  const environment = datahubViews[view]?.label ?? datahubViews[0].label;
  const rows = records.filter((row) => environment === "All environments" || row.environment === environment);
  const bins = binDefinitions.map((bin) => ({
    ...bin,
    count: rows.filter(({ completeness }) => completeness !== null && completeness >= bin.min && completeness < bin.max).length,
  }));
  const missing = rows.filter((row) => row.completeness === null).length;

  return { rows, bins, missing, plotted: rows.length - missing, environment };
}
