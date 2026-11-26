import { ChevronDown } from "lucide-react";

const examples = [
  {
    question: "Plot genome completeness",
    steps: [
      ["Find the quality field", "Retrieve the definition of the CheckM completeness estimate and identify the genome identifier and completeness fields."],
      ["Prepare the plot", "Select genome identifiers and completeness estimates with SparkSQL. Pass the saved query result to Python to count missing estimates and draw a histogram of the available values."],
      ["Review the distribution", "Inspect the selected field, the number of genomes with usable estimates, and the histogram. Its shape describes the records returned by the query."],
    ],
  },
  {
    question: "Compare genome quality across environments",
    steps: [
      ["Define the groups", "Look up the environmental labels and quality fields. Decide which environment categories and quality measure the comparison should use."],
      ["Summarize each group", "Extract the environment and genome-quality fields, then use Python to summarize the completeness distribution and the number of usable records in each group."],
      ["Review group sizes and missing values", "Check how many genomes contribute to each group and how many values are missing. Differences can reflect assembly quality or sampling, so treat them as a starting point for investigation."],
    ],
  },
] as const;

export function DatahubWalkthrough() {
  return (
    <div className="datahub-walkthrough">
      {examples.map(({ question, steps }, index) => (
        <details name="datahub-query" key={question} open={index === 0}>
          <summary>
            {question}
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <ol className="datahub-steps">
            {steps.map(([title, description]) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </div>
  );
}
