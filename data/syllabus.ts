export const courseMeta = {
  title: "Human-Centred Artificial Intelligence",
  term: "Summer Semester 2026 (SoSe 26)",
  level: "Master",
  language: "English",
  website: "https://hcai.ovgu.de/",
  attendance: "75% lectures + 75% exercises required for exam eligibility",
  grading: {
    writtenExam: 40,
    project: 60,
  },
  examDates: {
    paperDeadline: "2026-07-10",
    presentation: "2026-07-16 — 2026-07-17",
    writtenExam: "2026-07-24",
  },
  books: [
    {
      title: "Human-Centered Artificial Intelligence",
      author: "Ben Shneiderman",
      publisher: "Oxford University Press",
      year: 2022,
    },
    {
      title: "Responsible Artificial Intelligence",
      author: "Virginia Dignum",
      publisher: "Springer",
      year: 2019,
    },
  ],
  mainTopics: [
    "HCAI principles",
    "Responsible AI principles",
    "Explainable AI",
    "Algorithmic Fairness",
    "AI Ethics",
    "Research Methods for Human-Centred Computing",
  ],
};

export type ScheduleEntry = {
  id: string;
  date: string;
  type: "lecture" | "practice" | "exam" | "no-class";
  title: string;
  lecturers: string[];
  notes?: string;
  slides?: string[];
};

export const schedule: ScheduleEntry[] = [
  {
    id: "intro",
    date: "2026-04-17",
    type: "lecture",
    title: "Course overview & Introduction to HCAI",
    lecturers: ["Ernesto W. De Luca", "Het Mehta"],
    notes: "Lecture instead of exercise. Room G16-H5, 13:00–15:00",
    slides: ["HCAI-01_course_overview_intro_hcai"],
  },
  {
    id: "what-is-hcai",
    date: "2026-04-20",
    type: "lecture",
    title: "What is HCAI? & AI vs HCAI",
    lecturers: ["Ernesto W. De Luca"],
    slides: ["HCAI-02-1_what_is_hcai", "HCAI-02-2_ai_vs_hcai"],
  },
  {
    id: "research-methods",
    date: "2026-04-24",
    type: "practice",
    title: "Project Topics & Research Methods for Human-Centred Computing",
    lecturers: ["Het Mehta"],
    slides: ["HCAI-U-01_research_methods", "HCAI-U-01_organisation"],
  },
  {
    id: "hcai-framework",
    date: "2026-04-27",
    type: "lecture",
    title: "HCAI Framework & Human-Centred Design",
    lecturers: ["Ernesto W. De Luca"],
    notes: "Deadline to create project groups (email het.mehta@ovgu.de)",
    slides: ["HCAI-03_hcai_framework"],
  },
  {
    id: "design-metaphors",
    date: "2026-05-18",
    type: "lecture",
    title: "Design Metaphors & Applications in HCAI",
    lecturers: ["Ernesto W. De Luca"],
    slides: ["HCAI-04_design_metaphors"],
  },
  {
    id: "fairness",
    date: "2026-06-01",
    type: "lecture",
    title: "Algorithmic Fairness",
    lecturers: ["Het Mehta"],
    slides: ["HCAI26_algorithmic_fairness"],
  },
  {
    id: "governance",
    date: "2026-06-12",
    type: "lecture",
    title: "Governance Structures and Regulations",
    lecturers: ["Ernesto W. De Luca"],
    slides: ["HCAI-07_governance_structures"],
  },
  {
    id: "ethics",
    date: "2026-06-15",
    type: "lecture",
    title: "AI Ethics and Responsible AI",
    lecturers: ["Ernesto W. De Luca", "Het Mehta"],
    slides: ["HCAI-06_ai_ethics_responsible_ai"],
  },
  {
    id: "hc-nlp",
    date: "2026-06-22",
    type: "lecture",
    title: "Human-Centred Natural Language Processing",
    lecturers: ["Het Mehta", "Marco Polignano"],
    notes: "Online lecture — attendance not counted",
    slides: ["Language-Models-for-Innovation"],
  },
  {
    id: "paper",
    date: "2026-07-10",
    type: "exam",
    title: "Research Paper Submission",
    lecturers: ["Het Mehta"],
  },
  {
    id: "presentation",
    date: "2026-07-16",
    type: "exam",
    title: "HCAI Project Presentation",
    lecturers: ["Ernesto W. De Luca", "Het Mehta"],
  },
  {
    id: "written-exam",
    date: "2026-07-24",
    type: "exam",
    title: "Written Exam (planned)",
    lecturers: ["Ernesto W. De Luca", "Het Mehta"],
  },
];

export const prerequisites = [
  {
    id: "ml",
    title: "Machine Learning",
    summary:
      "Supervised/unsupervised learning, train/validation/test splits, overfitting, and model evaluation metrics.",
    keyConcepts: [
      "Bias-variance tradeoff",
      "Classification vs regression",
      "Feature engineering",
      "Cross-validation",
      "Precision, recall, F1, ROC-AUC",
    ],
    hcaiLink:
      "ML models are the substrate of most HCAI systems — fairness, explainability, and human oversight all assume you understand what a model optimizes.",
  },
  {
    id: "ir",
    title: "Information Retrieval",
    summary:
      "Indexing, ranking, relevance, and search over large document collections.",
    keyConcepts: [
      "TF-IDF and vector space models",
      "BM25 ranking",
      "Precision@k and recall@k",
      "Inverted indexes",
      "Query expansion",
    ],
    hcaiLink:
      "IR powers retrieval-augmented systems and enterprise search — central to human-guided lead discovery in your project.",
  },
  {
    id: "recommenders",
    title: "Recommenders",
    summary:
      "Systems that predict user preferences and rank items (collaborative, content-based, hybrid).",
    keyConcepts: [
      "Collaborative filtering",
      "Content-based filtering",
      "Cold-start problem",
      "Popularity bias",
      "Diversity vs accuracy",
    ],
    hcaiLink:
      "Recommenders are a classic fairness and transparency case study — filter bubbles and disparate impact appear often in exams.",
  },
  {
    id: "data-science",
    title: "Data Science",
    summary:
      "End-to-end pipeline from raw data to insights: cleaning, exploration, modeling, communication.",
    keyConcepts: [
      "EDA and visualization",
      "Missing data handling",
      "Hypothesis testing",
      "Pipelines and reproducibility",
      "Stakeholder communication",
    ],
    hcaiLink:
      "HCAI projects need traceable data pipelines — your Intelligent Sales Funnel stores run configs and provenance for exactly this reason.",
  },
  {
    id: "data-mining",
    title: "Data Mining",
    summary:
      "Discovering patterns in large datasets: clustering, association rules, anomaly detection.",
    keyConcepts: [
      "K-means / hierarchical clustering",
      "Association rules (Apriori)",
      "Outlier detection",
      "Pattern evaluation",
      "Scalability",
    ],
    hcaiLink:
      "Segment clustering in lead generation (e.g. industry clusters) uses mining-style thinking to group companies meaningfully.",
  },
  {
    id: "nlp",
    title: "Fundamentals of NLP",
    summary:
      "Tokenization, embeddings, sequence models, and text classification basics.",
    keyConcepts: [
      "Tokenization and stemming",
      "Word embeddings (Word2Vec, GloVe)",
      "Sequence labeling",
      "Text classification",
      "Attention mechanism (intro)",
    ],
    hcaiLink:
      "Human-centred NLP lecture extends this with transparency, controllability, and appropriate reliance on language models.",
  },
  {
    id: "dl",
    title: "Introduction to Deep Learning",
    summary:
      "Neural networks, backpropagation, CNNs/RNNs/Transformers at a conceptual level.",
    keyConcepts: [
      "Perceptrons and MLPs",
      "Activation functions",
      "Gradient descent",
      "CNNs for vision",
      "Transformers and LLMs (overview)",
    ],
    hcaiLink:
      "Deep models drive modern AI but increase opacity — XAI and human oversight become essential as complexity grows.",
  },
];
