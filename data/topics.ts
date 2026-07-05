export type Topic = {
  id: string;
  slug: string;
  title: string;
  lectureDate?: string;
  icon: string;
  summary: string;
  learningObjectives: string[];
  keyConcepts: { term: string; definition: string }[];
  examTips: string[];
  visualId?: string;
  relatedTopicIds?: string[];
};

export const topics: Topic[] = [
  {
    id: "intro",
    slug: "introduction",
    title: "Introduction to HCAI",
    lectureDate: "2026-04-17",
    icon: "🎓",
    summary:
      "HCAI is an emerging discipline that creates AI systems amplifying human abilities rather than displacing them. Systems must be transparent, fair, equitable, and privacy-respecting while keeping humans in control.",
    learningObjectives: [
      "Define Human-Centred AI and contrast it with technology-centred AI",
      "Explain course structure, project weighting, and attendance requirements",
      "Identify the six main learning pillars of the module",
    ],
    keyConcepts: [
      {
        term: "Augmentation over automation",
        definition:
          "HCAI designs AI to extend human capability; full automation without oversight is avoided for high-stakes decisions.",
      },
      {
        term: "Transparency",
        definition:
          "Users can understand how and why a system produced an output — not a black box.",
      },
      {
        term: "Human control",
        definition:
          "People retain meaningful authority to accept, override, or reject AI recommendations.",
      },
    ],
    examTips: [
      "Memorize the course grading split: 40% written exam, 60% project.",
      "Know the 75% attendance rule for both lectures and exercises.",
    ],
    relatedTopicIds: ["what-is-hcai"],
  },
  {
    id: "what-is-hcai",
    slug: "what-is-hcai",
    title: "What is HCAI? & AI vs HCAI",
    lectureDate: "2026-04-20",
    icon: "🧭",
    summary:
      "Contrasts conventional AI (automation-first) with HCAI (human control + reliable/safe/trustworthy systems). Introduces Shneiderman's two-dimensional framework and levels of automation.",
    learningObjectives: [
      "Explain motivation behind the HCAI framework",
      "Describe levels of automation from manual to full autonomy",
      "Define reliable, safe, and trustworthy systems",
      "Map systems on the two-dimensional HCAI framework",
    ],
    keyConcepts: [
      {
        term: "Levels of automation",
        definition:
          "Spectrum from human-only control (L0) through shared control to high autonomy (L4–L5). HCAI typically targets L2–L3 with clear handoff.",
      },
      {
        term: "Two-dimensional framework",
        definition:
          "Axis 1: Human control vs computer automation. Axis 2: Low vs high automation. Sweet spot: high automation WITH high human control.",
      },
      {
        term: "Reliable / Safe / Trustworthy",
        definition:
          "Reliable = consistent performance; Safe = avoids harm; Trustworthy = earns justified user confidence through transparency and accountability.",
      },
    ],
    examTips: [
      "Draw the 2×2 HCAI framework and place examples (autopilot, spam filter, medical diagnosis aid).",
      "Contrast 'AI replaces humans' vs 'AI augments humans' with a concrete scenario.",
    ],
    visualId: "hcai-framework",
    relatedTopicIds: ["hcai-framework", "design-metaphors"],
  },
  {
    id: "hcai-framework",
    slug: "hcai-framework",
    title: "HCAI Framework & Human-Centred Design",
    lectureDate: "2026-04-27",
    icon: "🎯",
    summary:
      "Human-Centred Design (HCD) places users at the centre of iterative design. HCAI extends HCD with governance, oversight, and values for AI-specific risks.",
    learningObjectives: [
      "Apply HCD phases: empathize, define, ideate, prototype, test",
      "Connect design guidelines to AI interface patterns",
      "Plan human oversight in an AI workflow",
    ],
    keyConcepts: [
      {
        term: "Human-Centred Design",
        definition:
          "ISO 9241-210 process ensuring systems are usable, useful, and satisfying by involving users throughout.",
      },
      {
        term: "Meaningful human control",
        definition:
          "Humans can understand, intervene, and take responsibility — not rubber-stamping AI outputs.",
      },
      {
        term: "Oversight patterns",
        definition:
          "Review queues, explanation panels, confidence indicators, and approve/reject workflows (as in your sales funnel).",
      },
    ],
    examTips: [
      "List HCD phases and give an AI example for each.",
      "Explain why 'human in the loop' alone is insufficient without meaningful control.",
    ],
    visualId: "automation-levels",
    relatedTopicIds: ["what-is-hcai", "design-metaphors"],
  },
  {
    id: "research-methods",
    slug: "research-methods",
    title: "Research Methods for Human-Centred Computing",
    lectureDate: "2026-04-24",
    icon: "🔬",
    summary:
      "Methods to study how people interact with intelligent systems: qualitative, quantitative, mixed methods, and user studies with ethical rigour.",
    learningObjectives: [
      "Choose appropriate methods for a research question",
      "Design a user study with valid measures",
      "Apply ethical review considerations",
    ],
    keyConcepts: [
      {
        term: "Qualitative methods",
        definition:
          "Interviews, think-aloud, ethnography — rich understanding of user experience and mental models.",
      },
      {
        term: "Quantitative methods",
        definition:
          "Controlled experiments, A/B tests, surveys with scales — statistical comparison of conditions.",
      },
      {
        term: "Mixed methods",
        definition:
          "Combine qualitative depth with quantitative generalizability (e.g. usability study + SUS scores).",
      },
      {
        term: "Grounded theory / thematic analysis",
        definition:
          "Systematic coding of qualitative data to build theory from observations.",
      },
    ],
    examTips: [
      "Given a scenario, justify method choice (exploratory → qualitative; comparison → experiment).",
      "Know basic validity threats: confounds, sample bias, Hawthorne effect.",
    ],
    visualId: "research-methods",
    relatedTopicIds: ["ethics"],
  },
  {
    id: "design-metaphors",
    slug: "design-metaphors",
    title: "Design Metaphors & Applications",
    lectureDate: "2026-05-18",
    icon: "🤖",
    summary:
      "Shneiderman's design metaphors guide how users conceptualize AI: agents, supertools, teammates, tele-bots, control centres, and social robots — each with different control and trust implications.",
    learningObjectives: [
      "Distinguish science goals vs innovation goals in AI research",
      "Compare design metaphors and their UX implications",
      "Select appropriate metaphors for a domain",
    ],
    keyConcepts: [
      {
        term: "Intelligent agents & supertools",
        definition:
          "Agents act on your behalf; supertools amplify your direct action (e.g. Photoshop AI). Supertools preserve more user agency.",
      },
      {
        term: "Teammates & tele-bots",
        definition:
          "Teammates collaborate as peers; tele-bots extend presence remotely. Both need clear role boundaries.",
      },
      {
        term: "Assured autonomy & control centres",
        definition:
          "High automation with human supervisors monitoring fleets (e.g. air traffic, data centres).",
      },
      {
        term: "Social robots & active appliances",
        definition:
          "Embodied or ambient AI in physical spaces — raises anthropomorphism and privacy concerns.",
      },
    ],
    examTips: [
      "Match metaphor to application: CRM assistant → supertool; warehouse robot fleet → control centre.",
      "Discuss risks of anthropomorphizing (over-trust, misplaced blame).",
    ],
    visualId: "design-metaphors",
    relatedTopicIds: ["hcai-framework"],
  },
  {
    id: "fairness",
    slug: "algorithmic-fairness",
    title: "Algorithmic Fairness",
    lectureDate: "2026-06-01",
    icon: "⚖️",
    summary:
      "Fairness in ML examines whether models treat groups equitably. Multiple mathematical definitions often conflict — context and stakeholder values determine the right metric.",
    learningObjectives: [
      "Define protected attributes and historical bias",
      "Compute demographic parity and equalized odds",
      "Explain impossibility results (e.g. Kleinberg et al.)",
      "Apply pre-, in-, and post-processing mitigation",
    ],
    keyConcepts: [
      {
        term: "Demographic parity",
        definition:
          "P(Ŷ=1|A=0) = P(Ŷ=1|A=1) — equal positive prediction rates across groups.",
      },
      {
        term: "Equalized odds",
        definition:
          "Equal TPR and FPR across groups — aligns with error fairness in classification.",
      },
      {
        term: "Individual fairness",
        definition:
          "Similar individuals should receive similar outcomes (metric-dependent).",
      },
      {
        term: "Bias mitigation",
        definition:
          "Pre-processing (reweight data), in-processing (fairness constraints), post-processing (adjust thresholds per group).",
      },
    ],
    examTips: [
      "Practice calculating DP difference and TPR gap from a confusion matrix.",
      "Explain why you cannot satisfy all fairness criteria simultaneously in general.",
    ],
    visualId: "fairness",
    relatedTopicIds: ["ethics", "xai"],
  },
  {
    id: "xai",
    slug: "explainable-ai",
    title: "Explainable AI (XAI)",
    icon: "🔍",
    summary:
      "XAI makes model behaviour understandable to humans via intrinsic interpretability or post-hoc explanations (LIME, SHAP, counterfactuals).",
    learningObjectives: [
      "Distinguish global vs local explanations",
      "Compare model-specific vs model-agnostic methods",
      "Evaluate explanation quality (fidelity, stability, actionability)",
    ],
    keyConcepts: [
      {
        term: "Interpretable models",
        definition:
          "Decision trees, linear models, GAMs — structure is readable by design.",
      },
      {
        term: "LIME",
        definition:
          "Local Interpretable Model-agnostic Explanations — fits simple model around a single prediction.",
      },
      {
        term: "SHAP",
        definition:
          "Shapley values attribute prediction to features with game-theoretic foundation.",
      },
      {
        term: "Counterfactual explanations",
        definition:
          "'Change income by €5k to get approved' — actionable what-if for users.",
      },
    ],
    examTips: [
      "Know when LIME vs SHAP is preferred (local vs consistent global attribution).",
      "Link XAI to GDPR 'right to explanation' and human oversight.",
    ],
    visualId: "xai",
    relatedTopicIds: ["fairness", "ethics"],
  },
  {
    id: "governance",
    slug: "governance-regulations",
    title: "Governance Structures & Regulations",
    lectureDate: "2026-06-12",
    icon: "🏛️",
    summary:
      "Covers ethical decision-making frameworks, Responsible Research and Innovation (RRI), the ART principles (Accountability, Responsibility, Transparency), and regulatory landscapes including the EU AI Act.",
    learningObjectives: [
      "Apply ethical theories to AI dilemmas",
      "Explain ART and RRI in organizational context",
      "Classify AI systems under EU AI Act risk tiers",
    ],
    keyConcepts: [
      {
        term: "Utilitarianism",
        definition:
          "Maximize overall good — can justify harming a minority if net benefit is large.",
      },
      {
        term: "Deontology",
        definition:
          "Duty-based ethics — some actions are wrong regardless of outcomes (e.g. using data without consent).",
      },
      {
        term: "EU AI Act risk tiers",
        definition:
          "Unacceptable (banned), High-risk (strict requirements), Limited risk (transparency), Minimal risk.",
      },
      {
        term: "ART",
        definition:
          "Accountability, Responsibility, Transparency — pillars for responsible AI governance.",
      },
    ],
    examTips: [
      "Classify examples: social scoring → unacceptable; hiring AI → high-risk.",
      "Compare utilitarian vs deontological responses to the same AI ethics case.",
    ],
    visualId: "governance",
    relatedTopicIds: ["ethics"],
  },
  {
    id: "ethics",
    slug: "ai-ethics-responsible-ai",
    title: "AI Ethics & Responsible AI",
    lectureDate: "2026-06-15",
    icon: "🛡️",
    summary:
      "Responsible AI embeds ethical values throughout the lifecycle: design, development, deployment, monitoring. Virginia Dignum's framework emphasizes societal embedding and value alignment.",
    learningObjectives: [
      "List key ethical challenges: bias, privacy, autonomy, dual use",
      "Describe levels of ethical behaviour for AI systems",
      "Design governance for ensuring responsible AI in practice",
    ],
    keyConcepts: [
      {
        term: "Value-sensitive design",
        definition:
          "Stakeholder values are identified and translated into design requirements early.",
      },
      {
        term: "Ethical deliberation",
        definition:
          "Structured process for teams to reason about trade-offs before deployment.",
      },
      {
        term: "Artificial moral agents",
        definition:
          "Debate whether AI can/should make moral decisions vs supporting human moral reasoning.",
      },
      {
        term: "Responsible AI in practice",
        definition:
          "Impact assessments, red teams, monitoring dashboards, incident response, human appeal paths.",
      },
    ],
    examTips: [
      "Connect Dignum's book themes to lecture ART framework.",
      "Give a responsible AI checklist for a hiring or credit-scoring system.",
    ],
    visualId: "ethics-wheel",
    relatedTopicIds: ["governance", "fairness"],
  },
  {
    id: "hc-nlp",
    slug: "human-centred-nlp",
    title: "Human-Centred Natural Language Processing",
    lectureDate: "2026-06-22",
    icon: "💬",
    summary:
      "LLMs and language technologies for innovation, with emphasis on controllability, transparency, appropriate reliance, and avoiding over-trust in generated text.",
    learningObjectives: [
      "Explain opportunities and risks of LLMs in enterprise settings",
      "Design human-centred NLP interfaces (citations, confidence, editability)",
      "Apply NLP ethically in marketing/lead contexts",
    ],
    keyConcepts: [
      {
        term: "Appropriate reliance",
        definition:
          "Users calibrate trust to system capability — neither blind trust nor total rejection.",
      },
      {
        term: "Hallucination risk",
        definition:
          "LLMs generate plausible but false content — requires verification workflows.",
      },
      {
        term: "Human-in-the-loop NLP",
        definition:
          "AI drafts, human edits and approves — as in narrative generation for lead insights.",
      },
      {
        term: "RAG (Retrieval-Augmented Generation)",
        definition:
          "Grounds LLM answers in retrieved documents — improves factuality and traceability.",
      },
    ],
    examTips: [
      "Contrast fully automated text generation vs human-guided drafting.",
      "Know when RAG helps and what it does not fix (reasoning errors).",
    ],
    visualId: "nlp-flow",
    relatedTopicIds: ["xai", "ethics"],
  },
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}
