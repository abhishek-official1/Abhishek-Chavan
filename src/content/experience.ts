export type ExperienceItem = {
  slug: string;
  organization: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: readonly string[];
  researchSlug?: string;
};

export const experienceItems: readonly ExperienceItem[] = [
  {
    slug: "national-institute-of-genetics",
    organization: "National Institute of Genetics",
    role: "Research Intern · Genome Diversity Lab",
    location: "Mishima, Japan",
    period: "June – July 2026",
    summary:
      "Built an on-premises analysis interface for the Microbiome Datahub during a research placement with Prof. Hiroshi Mori.",
    highlights: [
      "Integrated taxonomy, genome-quality metrics, KEGG functional annotations, and environmental metadata.",
      "Built a natural-language interface spanning 214,427 metagenome-assembled genomes and 807 KEGG modules.",
      "Connected schema and document retrieval to PySpark and Delta Lake queries, isolated Python analysis, and outputs with source citations.",
    ],
    researchSlug: "microbiome-datahub-analysis",
  },
  {
    slug: "fossee-iit-bombay",
    organization: "FOSSEE, IIT Bombay",
    role: "Python Intern · Educational AI",
    location: "Mumbai, India",
    period: "October 2025 – April 2026",
    summary:
      "Designed ways to evaluate AI-generated Python tutoring hints and adapt exercise sequences to learners.",
    highlights: [
      "Built an analyzer that scored tutoring hints across six dimensions, including code structure, pedagogy, readability, and relevance.",
      "Evaluated error classification on 55 labeled student submissions. Adding code execution feedback improved accuracy from 63.6% to 92.7% on that set.",
      "Used the evaluation to design a three-stage hint pipeline for error analysis, strategy selection, and student-facing feedback.",
      "Built an adaptive exercise-sequencing prototype for Yaksh with FastAPI, PostgreSQL, and Pyodide.",
    ],
  },
  {
    slug: "mgm-new-bombay-hospital",
    organization: "MGM New Bombay Hospital",
    role: "Biomedical Engineering Trainee",
    location: "Navi Mumbai, India",
    period: "November – December 2025",
    summary:
      "Supported preventive maintenance and equipment documentation in critical-care departments.",
    highlights: [
      "Performed preventive maintenance on ventilators, defibrillators, and patient monitors across the ICU, Cath Lab, and other departments.",
      "Designed a QR-based equipment tracker to centralize calibration and maintenance records.",
      "Assisted with equipment troubleshooting and coordinated with vendors on critical-care devices.",
    ],
  },
];
