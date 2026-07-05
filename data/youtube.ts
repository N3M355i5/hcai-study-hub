export type YouTubeResource = {
  id: string;
  title: string;
  channel: string;
  topicIds: string[];
  prerequisiteIds?: string[];
  url: string;
  duration?: string;
  why: string;
};

export const youtubeResources: YouTubeResource[] = [
  {
    id: "yt-shneiderman-hcai",
    title: "Human-Centered AI — Ben Shneiderman",
    channel: "Oxford Academic",
    topicIds: ["what-is-hcai", "hcai-framework", "design-metaphors"],
    url: "https://www.youtube.com/results?search_query=Ben+Shneiderman+Human+Centered+AI",
    why: "Author of the core textbook — explains the two-dimensional framework and design metaphors.",
  },
  {
    id: "yt-dignum-responsible",
    title: "Responsible AI — Virginia Dignum",
    channel: "Various lectures",
    topicIds: ["ethics", "governance"],
    url: "https://www.youtube.com/results?search_query=Virginia+Dignum+Responsible+AI",
    why: "Aligns with the second course textbook and ART governance themes.",
  },
  {
    id: "yt-fairness-ml",
    title: "Fairness in Machine Learning",
    channel: "Google Developers / MIT",
    topicIds: ["fairness"],
    prerequisiteIds: ["ml"],
    url: "https://www.youtube.com/results?search_query=fairness+machine+learning+tutorial",
    why: "Demographic parity, equalized odds, and impossibility theorem explained visually.",
  },
  {
    id: "yt-shap",
    title: "SHAP Values Explained",
    channel: "StatQuest / SHAP docs",
    topicIds: ["xai"],
    prerequisiteIds: ["ml"],
    url: "https://www.youtube.com/results?search_query=SHAP+values+explained+StatQuest",
    why: "Best intuitive introduction to feature attribution for exam XAI questions.",
  },
  {
    id: "yt-lime",
    title: "LIME — Local Interpretable Model-Agnostic Explanations",
    channel: "Tech tutorials",
    topicIds: ["xai"],
    url: "https://www.youtube.com/results?search_query=LIME+explainable+AI",
    why: "Covers local explanations — compare with SHAP for exam contrasts.",
  },
  {
    id: "yt-eu-ai-act",
    title: "EU AI Act Explained",
    channel: "EU Commission / legal explainer channels",
    topicIds: ["governance"],
    url: "https://www.youtube.com/results?search_query=EU+AI+Act+explained",
    why: "Risk tiers and compliance obligations — directly from governance lecture.",
  },
  {
    id: "yt-hcd",
    title: "Human-Centred Design Process (IDEO / NN/g)",
    channel: "IDEO / Nielsen Norman Group",
    topicIds: ["hcai-framework"],
    url: "https://www.youtube.com/results?search_query=human+centered+design+process",
    why: "HCD phases for the framework lecture — empathize through test.",
  },
  {
    id: "yt-3blue-ml",
    title: "Neural Networks / ML fundamentals",
    channel: "3Blue1Brown",
    topicIds: [],
    prerequisiteIds: ["ml", "dl"],
    url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6Rfk_7goaoAefQsEkDZl",
    why: "Prerequisite refresh — gradient descent and backprop intuition.",
  },
  {
    id: "yt-nlp-transformers",
    title: "Transformers & Attention (NLP prerequisite)",
    channel: "3Blue1Brown",
    topicIds: ["hc-nlp"],
    prerequisiteIds: ["nlp", "dl"],
    url: "https://www.youtube.com/watch?v=wjZofJX0v4M",
    why: "Foundation for human-centred NLP lecture on language models.",
  },
  {
    id: "yt-rag",
    title: "Retrieval-Augmented Generation (RAG)",
    channel: "AI engineering channels",
    topicIds: ["hc-nlp"],
    url: "https://www.youtube.com/results?search_query=RAG+retrieval+augmented+generation+explained",
    why: "Connects to traceable LLM use in enterprise — relevant to your project narratives.",
  },
  {
    id: "yt-research-hci",
    title: "HCI Research Methods Overview",
    channel: "University HCI lectures",
    topicIds: ["research-methods"],
    url: "https://www.youtube.com/results?search_query=HCI+research+methods+user+study",
    why: "User studies, think-aloud, and experiment design for practice session.",
  },
  {
    id: "yt-ir-bm25",
    title: "Information Retrieval & BM25",
    channel: "Tech lectures",
    topicIds: [],
    prerequisiteIds: ["ir"],
    url: "https://www.youtube.com/results?search_query=BM25+information+retrieval",
    why: "Prerequisite for understanding search/ranking in lead discovery pipelines.",
  },
];
