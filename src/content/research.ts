export type ResearchTopic =
  | "Genomics"
  | "Microbiomics"
  | "Medical imaging"
  | "Scientific AI"
  | "Bioinformatics"
  | "Biomedical engineering";

export type ResearchStatus =
  | "Research experience"
  | "Under review"
  | "Project"
  | "Exploratory project";

export type EvidenceLink = {
  label: string;
  type: "Repository" | "Manuscript" | "Poster" | "Dataset" | "Demo" | "Document" | "DOI";
  url: string;
};

export const datahubSources: readonly EvidenceLink[] = [
  {
    label: "Microbiome Datahub platform paper",
    type: "DOI",
    url: "https://doi.org/10.1186/s40168-026-02385-x",
  },
  {
    label: "Microbiome Datahub MAG metadata on Zenodo",
    type: "Dataset",
    url: "https://doi.org/10.5281/zenodo.16963986",
  },
  {
    label: "Genome Diversity Lab at the National Institute of Genetics",
    type: "Document",
    url: "https://www.nig.ac.jp/en/researchers/laboratories/mori/",
  },
];

export const proteinstellarSources: readonly EvidenceLink[] = [
  {
    label: "Proteinstellar on GitHub",
    type: "Repository",
    url: "https://github.com/abhishek-official1/Proteinstellar",
  },
];

export type ResearchItem = {
  slug: string;
  title: string;
  shortTitle: string;
  kind: "Research experience" | "Manuscript" | "Project";
  status: ResearchStatus;
  date: string;
  summary: string;
  question: string;
  role: string;
  methods: readonly string[];
  outcome: string;
  limitations: string;
  topics: readonly ResearchTopic[];
  evidence: readonly EvidenceLink[];
  featured: boolean;
  published: boolean;
};

export const researchItems: readonly ResearchItem[] = [
  {
    slug: "microbiome-datahub-analysis",
    title: "Grounded Natural-Language Analysis for the Microbiome Datahub",
    shortTitle: "Microbiome Datahub analysis",
    kind: "Research experience",
    status: "Research experience",
    date: "June – July 2026",
    summary:
      "An on-premises system that turns natural-language questions into queries and statistical workflows for microbiome researchers.",
    question:
      "Can researchers interrogate integrated MAG, functional, quality, and environmental metadata through natural-language questions while retaining traceable outputs?",
    role:
      "Contributed to the Genome Diversity Lab under Prof. Hiroshi Mori; developed the analysis workflow and investigated the Datahub annotation model.",
    methods: ["PySpark", "Delta Lake", "KEGG", "CheckM", "RAG", "Locally served 70B LLM", "Sandboxed Python"],
    outcome:
      "Made 214,427 metagenome-assembled genomes and 807 KEGG modules queryable, with citations attached to the outputs.",
    limitations:
      "Exploratory pathway and resistance observations are candidate questions, not validated biological findings; they require gene-level, taxonomic, and genome-quality validation.",
    topics: ["Microbiomics", "Bioinformatics", "Scientific AI"],
    evidence: datahubSources,
    featured: true,
    published: true,
  },
  {
    slug: "federated-cancer-gene-panels",
    title: "A Federated Learning Framework for Heterogeneous Cancer Gene Panels",
    shortTitle: "Federated cancer gene panels",
    kind: "Manuscript",
    status: "Under review",
    date: "2026",
    summary:
      "A federated learning framework for institutions that measure different cancer gene panels and cannot pool patient-level molecular data.",
    question:
      "How can federated models learn across heterogeneous cancer gene panels without discarding client-specific molecular information?",
    role:
      "Co-authored the manuscript and designed the experimental framework, architecture, comparisons, and ablation studies using TCGA-derived data.",
    methods: ["Federated learning", "PyTorch", "TCGA", "KEGG pathways", "Ablation analysis", "Panel-overlap experiments"],
    outcome:
      "In ablation tests, retaining genes unique to each site was the main contributor to model performance.",
    limitations:
      "The implemented pathway topology did not provide a consistent predictive benefit, and the manuscript remains under review.",
    topics: ["Genomics", "Bioinformatics", "Scientific AI"],
    evidence: [],
    featured: true,
    published: true,
  },
  {
    slug: "ecg-image-digitization",
    title: "Reliability-Aware ECG Image Digitization and Selective Prediction",
    shortTitle: "ECG image digitization",
    kind: "Project",
    status: "Project",
    date: "2026",
    summary:
      "A benchmark that tests whether rhythms can be classified reliably after reconstructing ECG signals from scans and photographs.",
    question:
      "Do ECG signals reconstructed from paper images preserve enough information for rhythm classification, and can unreliable reconstructions be detected?",
    role:
      "Built the benchmark on PTB-XL and ECG-Image-Kit, compared digitizers across capture artifacts, and tested whether a quality estimate could flag unreliable predictions.",
    methods: ["PTB-XL", "ECG-Image-Kit", "Signal reconstruction", "Selective prediction", "Artifact-stratified testing"],
    outcome:
      "The rule-based pipeline outperformed the learned digitizers evaluated in this benchmark. Reliability fell under distribution shift.",
    limitations:
      "Reliability degraded under distribution shift; external generalization remains a key limitation.",
    topics: ["Medical imaging", "Scientific AI", "Biomedical engineering"],
    evidence: [],
    featured: true,
    published: true,
  },
  {
    slug: "lentil-spoilage-detection",
    title: "Colour-Based Spoilage Detection in Cooked Lentils",
    shortTitle: "Lentil spoilage detection",
    kind: "Manuscript",
    status: "Under review",
    date: "2025 – 2026",
    summary:
      "A leakage-aware computer-vision study of apparent spoilage classification across 1,608 images from 89 cooked-lentil batches.",
    question:
      "How reliably do colour features classify apparent spoilage when validation respects batches and acquisition conditions?",
    role:
      "Co-authored the study and contributed to leakage-safe validation, batch-confounding analysis, and acquisition-condition experiments.",
    methods: ["Leave-One-Batch-Out validation", "Random Forest", "Colour features", "MCC", "Domain-shift analysis"],
    outcome:
      "Random Forest achieved 96.8% ± 2.1% accuracy in batch-aware validation. Warm LED lighting lowered accuracy by 18.6 percentage points.",
    limitations:
      "Results describe apparent spoilage in the collected image batches and acquisition conditions; they do not establish microbiological safety.",
    topics: ["Scientific AI", "Biomedical engineering"],
    evidence: [],
    featured: false,
    published: true,
  },
  {
    slug: "proteinstellar-p53",
    title: "Proteinstellar — Exploratory p53 Computational Drug Discovery",
    shortTitle: "Proteinstellar",
    kind: "Project",
    status: "Exploratory project",
    date: "2025",
    summary:
      "An exploratory structural-bioinformatics study of p53 models, sequence and secondary structure, and candidate ligand docking poses.",
    question:
      "What candidate interaction regions emerge when predicted p53 structures and docking poses are compared with available structural evidence?",
    role:
      "Conducted sequence, secondary-structure, structural comparison, and docking analyses.",
    methods: ["AlphaFold-derived models", "BLAST", "DSSP", "AutoDock Vina", "ChimeraX"],
    outcome:
      "Compared predicted structures and docking poses with available structural and literature evidence.",
    limitations:
      "The work is exploratory and computational; docking results do not demonstrate binding, efficacy, or clinical relevance.",
    topics: ["Bioinformatics", "Scientific AI"],
    evidence: proteinstellarSources,
    featured: false,
    published: true,
  },
];
