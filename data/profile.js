// ─────────────────────────────────────────────────────────────
// Everything you'll want to edit lives in this file.
// Live stats (GitHub / LeetCode / Codeforces / CodeChef) are fetched
// in lib/stats — you don't type those numbers anywhere.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nitish Kumar Sah",
  first: "Nitish",
  last: "Kumar Sah",
  role: "AI + Backend Engineer",
  // one string; each \n becomes a line break on the page
  tagline:
    "I build AI systems that show their work:\nretrieval, agents and models with guardrails, evals and a deployment behind them.",
  meta: ["B.Tech, NIT Rourkela ’27", "SDE intern @ Saptang Labs", "Tech Lead, AI Club"],
  status: "Open to AI / ML and applied-AI roles",
  email: "iamnitishsah30@gmail.com",
  photo: "/nitish.jpg",
  site: "https://iamnitishsah.vercel.app",
  handles: {
    github: "iamnitishsah",
    leetcode: "iamnitishsah",
    codeforces: "nitiSHadow",
    codechef: "nitishadow",
  },
  links: {
    github: "https://github.com/iamnitishsah",
    linkedin: "https://www.linkedin.com/in/iamnitishsah/",
    leetcode: "https://leetcode.com/u/iamnitishsah/",
    codeforces: "https://codeforces.com/profile/nitiSHadow",
    codechef: "https://www.codechef.com/users/nitishadow",
  },
};

// Saptang Labs: backend and ML/GenAI work merged under one title.
export const experience = {
  company: "Saptang Labs",
  domain: "Computer & Network Security",
  role: "Software Engineer Intern",
  period: "Dec 2025 – Apr 2026",
  where: "Remote · Chennai",
  certificate:
    "https://drive.google.com/file/d/1oetV1C-gmDS9wfi63tGqQiE_9Hp1fYAk/view?usp=drive_link",
  metrics: [
    { value: "50+", label: "secure REST APIs" },
    { value: "99%+", label: "OTP delivery" },
    { value: "+18%", label: "F1 over rule-based baseline" },
    { value: "50K+", label: "security logs modelled" },
  ],
  points: [
    { tag: "backend", text: "50+ FastAPI endpoints with auth, RBAC, input validation and activity logging for auditable access" },
    { tag: "backend", text: "Email-OTP MFA on an API → Redis → Celery → SMTP pipeline with 3-attempt exponential retry" },
    { tag: "ml", text: "Classification and anomaly-detection models on 50,000+ security logs with scikit-learn, +18% F1 over rule-based detection" },
    { tag: "ml", text: "Reusable preprocessing and EDA pipelines (Pandas, NumPy, SQL) over 100,000+ log records" },
    { tag: "genai", text: "LLM threat-triage workflows (LangChain, Gemini, OpenAI) with automated evaluation of the generated output" },
  ],
  stack: ["FastAPI", "MongoDB", "Redis", "Celery", "JWT", "Docker", "Scikit-Learn", "Pandas", "LangChain"],
};

// The four featured projects. `viz` picks the animated diagram.
export const projects = [
  {
    id: "sectra",
    title: "S.E.C.T.R.A",
    year: "2026",
    viz: "router",
    algo: "agentic RAG + text-to-SQL",
    blurb:
      "Research system over SEC 10-K filings for 20 companies. The model never supplies facts from memory: numbers come from a validated MySQL database, explanations from reranked filing text, and anything unsupported is refused.",
    metrics: [
      { value: "95.1%", label: "Recall@5 after reranking" },
      { value: "94%", label: "router accuracy (142/151)" },
      { value: "534K", label: "XBRL facts in MySQL" },
    ],
    points: [
      "LangGraph router sends each question to SQL, text, both or refuse; a deterministic corpus check refuses unindexed companies before any search",
      "Text-to-SQL is checked by a sqlglot AST validator and runs under a read-only database role, so a bad query can't write or leak",
      "Measured, then removed: BM25 led on original questions (82.9%) but fell to 22% on paraphrased ones, and hybrid fusion hurt, so it was dropped",
      "A hosted embedding model lifted dense Recall@5 from 24.4% to 84.1%; cross-encoder reranking took it to 95.1% on 82 paraphrased questions",
      "FastAPI on AWS EC2 behind a pytest-gated GitHub Actions deploy, React frontend on Vercel",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "MySQL", "Qdrant", "Docker", "GitHub Actions", "AWS EC2", "React"],
    links: [
      { label: "Live", href: "https://sectra10k.vercel.app/" },
      { label: "GitHub", href: "https://github.com/iamnitishsah/S.E.C.T.R.A" },
    ],
  },
  {
    id: "northstar",
    title: "NorthStar",
    year: "2026",
    viz: "statemachine",
    algo: "role-gated approval workflow",
    blurb:
      "Goal-setting and performance portal where every goal moves through a role-gated approval lifecycle.",
    metrics: [
      { value: "29", label: "REST endpoints" },
      { value: "5", label: "lifecycle states" },
      { value: "14", label: "MongoDB indexes" },
    ],
    points: [
      "JWT + RBAC for Employee / Manager / Admin, with an audit log on every goal state change",
      "100%-weightage and 8-goal validation, auto-scored check-ins across 4 progress-scoring rules, shared goals synced to every assignee",
      "Email notifications decoupled into Celery workers over Redis with 3 automatic retries",
      "GitHub Actions blocks deploys on failing pytest, then ships the Docker Compose stack to AWS EC2",
    ],
    stack: ["FastAPI", "MongoDB", "Redis", "Celery", "Docker", "GitHub Actions", "AWS EC2"],
    links: [
      { label: "Live", href: "https://onenorthstar.vercel.app/" },
      { label: "Backend", href: "https://github.com/iamnitishsah/NorthStar-Backend" },
      { label: "Frontend", href: "https://github.com/iamnitishsah/NorthStar-Frontend" },
    ],
  },
  {
    id: "foodops",
    title: "FoodOps.AI",
    year: "2026",
    viz: "forecast",
    algo: "demand forecasting + ETA ranges",
    blurb:
      "Food-delivery ML platform: weekly demand forecasting and delivery-time prediction, both deployed as apps.",
    metrics: [
      { value: "9.97", label: "min ETA error (MAE)" },
      { value: "88.2%", label: "P90 coverage" },
      { value: "28.6%", label: "demand WAPE" },
    ],
    points: [
      "Forecasts weekly demand for 3,597 time series (119.6M orders); Ridge, LightGBM and an Optuna-tuned PyTorch LSTM benchmarked on a 14-week hold-out, LightGBM 31.8% better than naive",
      "LightGBM with quantile loss gives calibrated P10 / P50 / P90 ETA ranges, not just point guesses",
      "Forward-chaining time-series folds and leakage-safe target encoding; kept only features that beat a 3-seed noise floor, SHAP ranked dispatch load the top ETA driver",
    ],
    stack: ["Python", "LightGBM", "PyTorch", "scikit-learn", "Optuna", "SHAP", "Streamlit"],
    links: [
      { label: "ETA app", href: "https://foodops-delivery.streamlit.app/" },
      { label: "Demand app", href: "https://foodops-demand.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/iamnitishsah/FoodOps.AI" },
    ],
  },
  {
    id: "lawbuddy",
    title: "LawBuddy",
    year: "2026",
    viz: "guard",
    algo: "verified-citation RAG",
    blurb:
      "Multilingual legal-information assistant for Karnataka (security deposits, consumer refunds, unpaid salary). The model never supplies law from memory, and code checks every Act, section and case it cites.",
    metrics: [
      { value: "30/31", label: "end-to-end eval cases passed" },
      { value: "209", label: "offline tests" },
      { value: "4", label: "languages incl. voice" },
    ],
    points: [
      "32 hand-verified knowledge-base articles; every legal statement must cite one, and a regex + registry guard regenerates then deletes anything it can't trace",
      "Dense retrieval plus a cross-encoder reranker found the right article in the top 3 for 20/20 paraphrased questions, versus 8/20 for BM25; BM25 stays as an automatic failover",
      "English, Hindi, Hinglish and Kannada, typed or spoken (Whisper); drafts a legal notice where code writes everything with legal weight",
      "Docker on AWS EC2 with CI/CD, and an automatic rollback to the previous image when the health check fails",
    ],
    stack: ["Python", "FastAPI", "RAG", "NVIDIA embeddings + rerank", "Whisper", "React", "Docker", "AWS EC2"],
    links: [{ label: "GitHub", href: "https://github.com/iamnitishsah/LawBuddy" }],
  },
];

// Grouped skills. `in` = where it was used (project ids / "saptang" / "cp").
export const stack = [
  {
    key: "Languages",
    items: [
      { name: "Python", in: ["saptang", "sectra", "northstar", "foodops", "lawbuddy"] },
      { name: "C++", in: ["cp"] },
      { name: "SQL", in: ["saptang", "sectra"] },
      { name: "TypeScript", in: ["sectra", "lawbuddy"] },
    ],
  },
  {
    key: "Machine learning",
    items: [
      { name: "LightGBM", in: ["foodops"] },
      { name: "Scikit-Learn", in: ["saptang", "foodops"] },
      { name: "Pandas", in: ["saptang", "foodops"] },
      { name: "NumPy", in: ["saptang", "foodops"] },
      { name: "Time-series forecasting", in: ["foodops"] },
      { name: "Quantile regression", in: ["foodops"] },
      { name: "SHAP", in: ["foodops"] },
      { name: "Optuna", in: ["foodops"] },
    ],
  },
  {
    key: "Deep learning & NLP",
    items: [
      { name: "PyTorch", in: ["foodops"] },
      { name: "LSTM", in: ["foodops"] },
      { name: "Transformers", in: [] },
      { name: "Embeddings", in: ["sectra", "lawbuddy"] },
      { name: "Cross-encoder reranking", in: ["sectra", "lawbuddy"] },
      { name: "Vector search", in: ["sectra", "lawbuddy"] },
      { name: "BM25", in: ["sectra", "lawbuddy"] },
      { name: "Whisper", in: ["lawbuddy"] },
    ],
  },
  {
    key: "GenAI & LLM systems",
    items: [
      { name: "RAG", in: ["sectra", "lawbuddy"] },
      { name: "LangGraph", in: ["sectra"] },
      { name: "LangChain", in: ["saptang"] },
      { name: "AI agents", in: ["sectra"] },
      { name: "Text-to-SQL", in: ["sectra"] },
      { name: "Prompt engineering", in: ["saptang", "sectra", "lawbuddy"] },
      { name: "LLM evaluation", in: ["saptang", "sectra", "lawbuddy"] },
      { name: "Guardrails", in: ["sectra", "lawbuddy"] },
      { name: "Claude Code", in: [] },
    ],
  },
  {
    key: "Backend",
    items: [
      { name: "FastAPI", in: ["saptang", "sectra", "northstar", "lawbuddy"] },
      { name: "Django REST", in: [] },
      { name: "Pydantic", in: ["saptang", "northstar", "sectra", "lawbuddy"] },
      { name: "Celery", in: ["saptang", "northstar"] },
      { name: "asyncio", in: ["saptang", "northstar"] },
      { name: "JWT · RBAC", in: ["saptang", "northstar"] },
      { name: "REST API design", in: ["saptang", "northstar", "sectra", "lawbuddy"] },
      { name: "pytest", in: ["northstar", "sectra", "lawbuddy"] },
      { name: "Streamlit", in: ["foodops"] },
    ],
  },
  {
    key: "Data",
    items: [
      { name: "MySQL", in: ["sectra"] },
      { name: "MongoDB", in: ["saptang", "northstar"] },
      { name: "Redis", in: ["saptang", "northstar"] },
      { name: "Qdrant", in: ["sectra"] },
    ],
  },
  {
    key: "Infra & tooling",
    items: [
      { name: "Docker", in: ["saptang", "sectra", "northstar", "lawbuddy"] },
      { name: "GitHub Actions CI/CD", in: ["sectra", "northstar", "lawbuddy"] },
      { name: "AWS EC2", in: ["sectra", "northstar", "lawbuddy"] },
      { name: "Vercel", in: ["sectra", "northstar", "lawbuddy"] },
      { name: "Linux", in: [] },
      { name: "Git", in: [] },
      { name: "Postman", in: [] },
      { name: "Swagger / OpenAPI", in: [] },
    ],
  },
  {
    key: "Frontend",
    items: [
      { name: "React", in: ["northstar", "sectra", "lawbuddy"] },
      { name: "Next.js", in: [] },
      { name: "Tailwind", in: ["sectra", "lawbuddy"] },
    ],
  },
];

export const achievements = [
  {
    title: "Runner-up",
    event: "Ethos 2025",
    where: "IIT Guwahati",
    note: "national hackathon · team lead",
    href: "https://drive.google.com/drive/folders/18v1dUkxh1Sssssg4KZjA8nYXXXTiTihl?usp=sharing",
  },
  {
    title: "2nd Runner-up",
    event: "Hackfest’25",
    where: "IIT (ISM) Dhanbad",
    note: "tech-fest hackathon",
    href: "https://drive.google.com/drive/folders/18v1dUkxh1Sssssg4KZjA8nYXXXTiTihl?usp=sharing",
  },
  { live: "codeforces" },
  { live: "codechef" },
  {
    title: "Advanced Learning Algorithms",
    event: "DeepLearning.AI",
    where: "Coursera",
    note: "certification",
    href: "https://www.coursera.org/account/accomplishments/verify/JC23T9W6LH1V",
  },
  {
    title: "Supervised Machine Learning",
    event: "DeepLearning.AI",
    where: "Coursera",
    note: "certification",
    href: "https://coursera.org/share/27243bdc6b6146a9d01863b888e2ce01",
  },
];

// Projects featured above — hidden from the auto-pulled "more on GitHub" strip.
export const hiddenRepos = [
  "iamnitishsah",
  "S.E.C.T.R.A",
  "NorthStar-Backend",
  "NorthStar-Frontend",
  "FoodOps.AI",
  "LawBuddy",
];
