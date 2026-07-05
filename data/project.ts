export const projectContent = {
  title: "Intelligent Sales Funnel",
  subtitle: "IBM CIC Germany — Human-Centred AI Lead Pipeline",
  description:
    "A traceable, human-guided lead generation system for small marketing teams. Every run saves config, filters, and per-company qualification reasons. Humans approve before export; GDPR fields are enforced.",
  hcaiMapping: [
    {
      task: "Task 1 — Lead generation",
      hcaiPrinciple: "Transparency & traceability",
      implementation:
        "Runs store config, dataset source, filters, and per-company 'Why' signals. You can audit any run months later.",
    },
    {
      task: "Task 2 — Human-guided recommendations",
      hcaiPrinciple: "Human control & meaningful oversight",
      implementation:
        "Approve/reject workflow; optional team-learning model never auto-approves. Shortlist target 30–80 companies.",
    },
    {
      task: "Task 3 — Contact identification (GDPR)",
      hcaiPrinciple: "Privacy & accountability",
      implementation:
        "Contact fetch + manual entry; export blocked until verified. CSV includes lawful basis and data source.",
    },
  ],
  pipeline: [
    { step: 1, name: "Discover", detail: "Crunchbase CSV or uploaded marketing data + cluster/geo filters" },
    { step: 2, name: "Score", detail: "Rules → segment fit → IBM offering fit → optional team-learned preferences" },
    { step: 3, name: "Explain", detail: "Signal lines + optional LLM narrative (OpenRouter) — never replaces scores" },
    { step: 4, name: "Review", detail: "Marketer approves/rejects; reads Why column and Insights panel" },
    { step: 5, name: "Contact", detail: "Fetch or enter contact; verify email/role" },
    { step: 6, name: "Export", detail: "GDPR-ready CSV only after human approval + complete contacts" },
  ],
  examAngles: [
    "Explain how the project implements HCAI principles (not just 'we used AI').",
    "Describe the human-in-the-loop pattern and why auto-export is blocked.",
    "Link fairness/transparency: rule-based signals vs ML learn scores — what is explainable?",
    "GDPR: lawful basis, data minimization, purpose limitation in export.",
    "Research methods: how would you evaluate marketer trust in AI explanations?",
  ],
  techStack: ["Next.js", "JSON file storage", "Python ML (team learn)", "OpenRouter LLM (optional narratives)"],
};
