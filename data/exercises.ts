export type SolutionStep = {
  title: string;
  content: string;
  formula?: string;
  result?: string;
};

export type Exercise = {
  id: string;
  topicId: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  given?: string[];
  steps: SolutionStep[];
  finalAnswer: string;
  examRelevance: string;
};

export const exercises: Exercise[] = [
  {
    id: "ex-fairness-dp",
    topicId: "fairness",
    difficulty: "medium",
    question:
      "A loan approval model predicts approval (Ŷ=1) for 40% of Group A applicants and 25% of Group B applicants. Calculate the demographic parity difference. Is demographic parity satisfied if the threshold is ≤ 0.10?",
    given: [
      "P(Ŷ=1 | Group A) = 0.40",
      "P(Ŷ=1 | Group B) = 0.25",
      "Demographic parity threshold = 0.10",
    ],
    steps: [
      {
        title: "Step 1 — Recall the demographic parity definition",
        content:
          "Demographic parity requires equal positive prediction rates across groups: P(Ŷ=1|A=a) = P(Ŷ=1|A=b) for all groups a, b.",
      },
      {
        title: "Step 2 — Compute the demographic parity difference (DPD)",
        content:
          "DPD measures the absolute gap between group approval rates.",
        formula: "DPD = |P(Ŷ=1|A) − P(Ŷ=1|B)|",
      },
      {
        title: "Step 3 — Substitute values",
        content: "Plug in the given approval rates.",
        formula: "DPD = |0.40 − 0.25| = 0.15",
        result: "DPD = 0.15 (15 percentage points)",
      },
      {
        title: "Step 4 — Compare to threshold",
        content:
          "The policy allows at most 0.10 difference. Since 0.15 > 0.10, demographic parity is NOT satisfied.",
        result: "Violated — model favours Group A at a higher rate.",
      },
    ],
    finalAnswer:
      "DPD = 0.15. Demographic parity is violated (exceeds 0.10 threshold).",
    examRelevance:
      "Classic exam calculation — always show formula, substitution, and conclusion.",
  },
  {
    id: "ex-fairness-eo",
    topicId: "fairness",
    difficulty: "hard",
    question:
      "Given confusion matrices below for a fraud detector, compute TPR for each group and state whether equalized odds holds (TPR gap ≤ 0.05).\n\nGroup A: TP=80, FN=20, FP=10, TN=90\nGroup B: TP=60, FN=40, FP=8, TN=92",
    given: ["Equalized odds requires equal TPR and equal FPR across groups", "TPR gap threshold = 0.05"],
    steps: [
      {
        title: "Step 1 — Recall TPR formula",
        content: "True Positive Rate = TP / (TP + FN) — fraction of actual positives correctly detected.",
        formula: "TPR = TP / (TP + FN)",
      },
      {
        title: "Step 2 — Calculate TPR for Group A",
        content: "Group A has TP=80 and FN=20.",
        formula: "TPR_A = 80 / (80 + 20) = 80/100 = 0.80",
        result: "TPR_A = 0.80",
      },
      {
        title: "Step 3 — Calculate TPR for Group B",
        content: "Group B has TP=60 and FN=40.",
        formula: "TPR_B = 60 / (60 + 40) = 60/100 = 0.60",
        result: "TPR_B = 0.60",
      },
      {
        title: "Step 4 — Compute TPR gap",
        content: "Equalized odds requires TPR_A ≈ TPR_B.",
        formula: "TPR gap = |0.80 − 0.60| = 0.20",
        result: "TPR gap = 0.20",
      },
      {
        title: "Step 5 — Check FPR (complete equalized odds)",
        content:
          "FPR_A = 10/(10+90) = 0.10. FPR_B = 8/(8+92) = 0.08. FPR gap = 0.02 (OK). But TPR gap 0.20 >> 0.05, so equalized odds is violated.",
        result: "Equalized odds NOT satisfied — Group B has worse recall.",
      },
    ],
    finalAnswer:
      "TPR_A=0.80, TPR_B=0.60, gap=0.20. Equalized odds violated despite small FPR gap.",
    examRelevance: "Often requires both TPR and FPR — check both before concluding.",
  },
  {
    id: "ex-hcai-framework",
    topicId: "what-is-hcai",
    difficulty: "easy",
    question:
      "Classify each system on Shneiderman's HCAI framework (high/low human control × high/low automation):\n(a) Gmail spam filter with user override\n(b) Fully autonomous weapon with no human veto\n(c) AI writing assistant where user edits every paragraph",
    steps: [
      {
        title: "Step 1 — Understand the two axes",
        content:
          "X-axis: level of computer automation. Y-axis: level of human control. HCAI targets HIGH automation + HIGH human control.",
      },
      {
        title: "Step 2 — (a) Spam filter",
        content:
          "Automation: high (filters automatically). Control: high (user can mark not-spam, review quarantine). → High automation, High control ✓ HCAI-aligned.",
        result: "Quadrant: High automation / High control",
      },
      {
        title: "Step 3 — (b) Autonomous weapon",
        content:
          "Automation: very high. Human control: low (no veto). → Dangerous quadrant — low control with high automation.",
        result: "Quadrant: High automation / Low control — NOT HCAI",
      },
      {
        title: "Step 4 — (c) Writing assistant",
        content:
          "Automation: medium-high (generates drafts). Control: high (user edits everything). → HCAI-aligned supertool pattern.",
        result: "Quadrant: Medium-high automation / High control",
      },
    ],
    finalAnswer:
      "(a) High/High — good HCAI. (b) High/Low — avoid. (c) High/High — supertool pattern.",
    examRelevance: "Framework placement questions are very common — always justify both axes.",
  },
  {
    id: "ex-ethics-theories",
    topicId: "ethics",
    difficulty: "medium",
    question:
      "A city deploys facial recognition to reduce crime by 15%, but misidentifies minorities at 3× the rate. Compare utilitarian and deontological ethical responses.",
    steps: [
      {
        title: "Step 1 — State the ethical tension",
        content:
          "Benefit: 15% crime reduction (collective good). Harm: disparate misidentification burden on minority groups (individual rights/dignity).",
      },
      {
        title: "Step 2 — Utilitarian analysis",
        content:
          "Weigh total societal benefit vs total harm. A utilitarian might support deployment IF net welfare is positive and no alternative achieves similar benefit with less harm.",
        result:
          "Utilitarian: conditional support — requires quantifying harm to falsely accused and weighing against crime reduction.",
      },
      {
        title: "Step 3 — Deontological analysis",
        content:
          "Duty-based ethics focuses on rights: equal treatment, presumption of innocence, non-discrimination are duties regardless of aggregate utility.",
        result:
          "Deontological: likely REJECT — 3× error disparity violates duty of equal respect; ends do not justify discriminatory means.",
      },
      {
        title: "Step 4 — HCAI / Responsible AI synthesis",
        content:
          "Responsible AI demands fairness audits, human oversight, appeal mechanisms, and possibly prohibition under EU AI Act (high-risk biometric surveillance in public spaces).",
        result:
          "Deploy only with mitigation OR don't deploy — transparency and accountability required either way.",
      },
    ],
    finalAnswer:
      "Utilitarian: net-benefit calculus (conditional). Deontological: reject due to discriminatory harm. HCAI: require fairness mitigation + oversight or ban.",
    examRelevance: "Ethics case studies expect BOTH theories plus a practical recommendation.",
  },
  {
    id: "ex-xai-method",
    topicId: "xai",
    difficulty: "medium",
    question:
      "A bank denies a loan using a complex gradient boosting model. The customer asks 'Why was I denied?' Which XAI approach fits best: (A) global feature importance, (B) LIME for this applicant, (C) counterfactual explanation? Justify.",
    steps: [
      {
        title: "Step 1 — Identify the explanation need",
        content:
          "The customer needs a LOCAL explanation for THEIR specific denial — not model-wide statistics.",
        result: "Local explanation required",
      },
      {
        title: "Step 2 — Evaluate option A",
        content:
          "Global feature importance (e.g. 'income matters most overall') does not explain why THIS person was denied.",
        result: "A is insufficient alone",
      },
      {
        title: "Step 3 — Evaluate option B",
        content:
          "LIME approximates the complex model locally — shows which features pushed THIS decision toward denial (e.g. debt ratio, employment length).",
        result: "B is valid — good for understanding contributing factors",
      },
      {
        title: "Step 4 — Evaluate option C",
        content:
          "Counterfactual: 'If your income were €45k instead of €38k, you would have been approved' — most ACTIONABLE for the customer.",
        result: "C is best for user agency and recourse",
      },
      {
        title: "Step 5 — Best practice recommendation",
        content:
          "Combine B + C: LIME/SHAP for internal audit trail, counterfactual for customer-facing explanation. Aligns with GDPR transparency expectations.",
        result: "Best: (C) primary, with (B) for verification",
      },
    ],
    finalAnswer:
      "Counterfactual (C) is best for the customer; LIME (B) supports internal validation. Global importance (A) alone is insufficient.",
    examRelevance: "Match explanation type to stakeholder — regulator, developer, end-user.",
  },
  {
    id: "ex-research-method",
    topicId: "research-methods",
    difficulty: "easy",
    question:
      "You want to evaluate whether marketers trust AI-generated lead explanations more than rule-based ones. Propose a study design.",
    steps: [
      {
        title: "Step 1 — Formulate research question",
        content:
          "RQ: Do marketers report higher appropriate trust and task performance with AI narratives vs rule-based signal lines?",
      },
      {
        title: "Step 2 — Choose method",
        content:
          "Mixed-methods: within-subjects or between-subjects experiment (quantitative) + post-task interviews (qualitative).",
        result: "Quantitative experiment + qualitative follow-up",
      },
      {
        title: "Step 3 — Define measures",
        content:
          "Dependent variables: trust scale (e.g. 7-point Likert), decision accuracy, time-on-task. Independent variable: explanation type (AI vs rules).",
      },
      {
        title: "Step 4 — Procedure",
        content:
          "Recruit ~15–20 marketers. Each reviews 10 leads with either AI or rule explanations (counterbalanced). Collect SUS + trust questionnaire. Semi-structured interviews with 5 participants.",
      },
      {
        title: "Step 5 — Ethics",
        content:
          "Informed consent, debrief, no real PII in study materials, right to withdraw. Document in ethics appendix of project paper.",
      },
    ],
    finalAnswer:
      "Mixed-methods experiment: trust/performance metrics + interviews; counterbalanced conditions; ethical consent.",
    examRelevance: "Directly mirrors your Intelligent Sales Funnel project evaluation.",
  },
  {
    id: "ex-eu-ai-act",
    topicId: "governance",
    difficulty: "medium",
    question:
      "Classify these under EU AI Act risk tiers: (1) Chatbot for customer FAQ, (2) AI hiring screening tool, (3) Social scoring of citizens, (4) Spam filter.",
    steps: [
      {
        title: "Step 1 — Recall the four tiers",
        content:
          "Unacceptable (banned), High-risk (strict obligations), Limited risk (transparency duties), Minimal risk (no extra requirements).",
      },
      {
        title: "Step 2 — (1) Customer FAQ chatbot",
        content:
          "Users must know they interact with AI. Transparency obligation → Limited risk.",
        result: "Limited risk",
      },
      {
        title: "Step 3 — (2) Hiring screening",
        content:
          "Employment decisions affecting fundamental rights → Annex III high-risk category.",
        result: "High-risk",
      },
      {
        title: "Step 4 — (3) Social scoring",
        content:
          "Government social scoring of citizens is explicitly prohibited.",
        result: "Unacceptable — banned",
      },
      {
        title: "Step 5 — (4) Spam filter",
        content:
          "Low impact, no significant rights effect → Minimal risk.",
        result: "Minimal risk",
      },
    ],
    finalAnswer:
      "(1) Limited, (2) High-risk, (3) Unacceptable, (4) Minimal risk.",
    examRelevance: "EU AI Act classification is high-yield for governance lecture.",
  },
  {
    id: "ex-gdpr-project",
    topicId: "hcai-framework",
    difficulty: "medium",
    question:
      "Your Intelligent Sales Funnel exports lead contacts to CSV. List three GDPR-aligned fields/practices required before export and explain why each matters.",
    steps: [
      {
        title: "Step 1 — Lawful basis",
        content:
          "Document lawful basis (e.g. legitimate interest for B2B marketing) per contact. Without this, processing lacks legal foundation under Art. 6 GDPR.",
        result: "Field: lawful_basis — e.g. 'legitimate_interest'",
      },
      {
        title: "Step 2 — Data source & purpose limitation",
        content:
          "Record where data came from (website, LinkedIn, manual entry) and purpose (event sponsorship outreach). Supports transparency and purpose limitation (Art. 5).",
        result: "Fields: data_source, processing_purpose",
      },
      {
        title: "Step 3 — Human approval gate",
        content:
          "Export blocked until human approves each lead and contact is verified — implements data minimization and human oversight (HCAI + GDPR accountability).",
        result: "Practice: no auto-export; human-in-the-loop approval",
      },
      {
        title: "Step 4 — Additional best practice",
        content:
          "Include retention period and contact verification status so downstream CRM knows data freshness.",
        result: "Fields: verified, retention_until",
      },
    ],
    finalAnswer:
      "Lawful basis, data source/purpose, human approval before export (+ verification status).",
    examRelevance: "Connects project Task 3 (GDPR contacts) to exam ethics/governance questions.",
  },
];

export function getExercisesByTopic(topicId: string): Exercise[] {
  return exercises.filter((e) => e.topicId === topicId);
}
