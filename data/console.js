// The question cards in the hero, with their prepared answers. No model is called.
// When a real LLM is added, visitors will be able to type; until then, cards only.
// `route` is an area from data/profile.js, "profile", or "refuse".
// `sources` point at sections of this page.

export const consoleNote = "These answers are prepared. A live model comes later.";

export const questions = [
  {
    id: "llm",
    q: "What have you built with LLMs?",
    route: "genai",
    answer:
      "S.E.C.T.R.A, a research assistant over 80 SEC filings. A LangGraph router sends each question to a text-to-SQL agent, to cited retrieval, to both, or to a refusal. At Saptang Labs I also built LangChain pipelines that summarize security events for analysts.",
    sources: [
      { label: "S.E.C.T.R.A", href: "#sectra" },
      { label: "Saptang Labs", href: "#experience" },
    ],
  },
  {
    id: "hallucination",
    q: "How do you stop a model making things up?",
    route: "genai",
    answer:
      "I don’t let it answer from memory. In S.E.C.T.R.A, figures come from database rows and explanations from retrieved passages. Code flags numbers that aren’t in the evidence, and three separate layers refuse questions the filings can’t answer. They stopped 15 out of 15 in testing.",
    sources: [{ label: "S.E.C.T.R.A", href: "#sectra" }],
  },
  {
    id: "retrieval",
    q: "How good is your retrieval?",
    route: "genai",
    answer:
      "95.1% Recall@5 on 82 paraphrased questions. A stronger embedding model took it from 24.4% to 84.1%, and reranking did the rest. I also built hybrid search, measured it at 61.0%, and removed it.",
    sources: [{ label: "S.E.C.T.R.A", href: "#sectra" }],
  },
  {
    id: "ml",
    q: "Which ML models have you deployed?",
    route: "ml",
    answer:
      "Two, both in FoodOps.AI. DeliveryOps predicts delivery time with a range and is off by 9.97 minutes on average, 23.6% better than the naive baseline. DemandOps forecasts weekly orders for 3,597 series at 28.61% WAPE, 31.8% better than naive.",
    sources: [
      { label: "DeliveryOps", href: "#deliveryops" },
      { label: "DemandOps", href: "#demandops" },
    ],
  },
  {
    id: "deep-learning",
    q: "Did deep learning beat the simpler model?",
    route: "ml",
    answer:
      "No. On demand forecasting my Optuna-tuned PyTorch LSTM reached 29.85% WAPE and LightGBM reached 28.61%. LightGBM was also simpler to serve, so that’s the one I deployed.",
    sources: [{ label: "DemandOps", href: "#demandops" }],
  },
  {
    id: "deploy",
    q: "Can you ship what you build?",
    route: "backend",
    answer:
      "Yes. S.E.C.T.R.A and NorthStar were deployed to AWS EC2 with Docker, through GitHub Actions pipelines that stop when a test fails. Both FoodOps.AI models are Streamlit apps that refuse to start if their features don’t match training.",
    sources: [
      { label: "S.E.C.T.R.A", href: "#sectra" },
      { label: "FoodOps.AI", href: "#foodops" },
      { label: "NorthStar", href: "#northstar" },
    ],
  },
  {
    id: "work",
    q: "Where do you work?",
    route: "profile",
    answer:
      "I’m joining Sanofi’s Data & AI team as an intern in January 2027. Before that I was an intern at Saptang Labs, a security company, where my models improved F1 by 18% over the existing rules.",
    sources: [{ label: "Experience", href: "#experience" }],
  },
  {
    id: "stocks",
    q: "Should I buy NVIDIA stock?",
    route: "refuse",
    answer:
      "I won’t answer that. Nothing in my sources supports it, and a confident guess would be worse than no answer. S.E.C.T.R.A is built to turn down investment advice too.",
    sources: [{ label: "S.E.C.T.R.A", href: "#sectra" }],
  },
];
