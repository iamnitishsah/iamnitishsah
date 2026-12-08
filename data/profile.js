// ─────────────────────────────────────────────────────────────
// All the words on the site live here and in data/console.js.
// Project numbers come from each project's own README and eval docs;
// if a number changes there, change it here too.
// Contest ratings are fetched live in lib/stats.js.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nitish Kumar Sah",
  role: "AI Engineer",
  tagline:
    "I build AI systems that show their work: LLM agents, retrieval and ML models, measured before they ship.",
  now: "Joining Sanofi’s Data & AI team in January 2027",
  study: "Final-year B.Tech, NIT Rourkela",
  email: "iamnitishsah30@gmail.com",
  photo: { src: "/nitish.jpeg", width: 1087, height: 1182 },
  site: "https://iamnitishsah.vercel.app",
  handles: {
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

// `area` is one of "genai" | "ml" | "backend". The site gives each area one colour.
// An entry with `children` is a parent heading; each child is a full project of its own.

export const projects = [
  {
    id: "sectra",
    area: "genai",
    title: "S.E.C.T.R.A",
    kind: "Agentic RAG + text-to-SQL",
    blurb:
      "A research assistant for SEC 10-K filings. Figures come from a database, explanations come from cited filing text, and questions the filings can’t answer are refused.",
    metrics: [
      { value: "95.1%", label: "Recall@5 on 82 paraphrased questions" },
      { value: "94%", label: "of 151 questions routed correctly" },
      { value: "15/15", label: "unanswerable questions refused" },
      { value: "93.5%", label: "text-to-SQL accuracy, first run" },
    ],
    scope: "20 companies · 80 filings · 534K XBRL facts · 11.5K text chunks",
    points: [
      "A LangGraph router sends each question to SQL, filing text, both, or a refusal. A check in plain code then rejects companies and years that aren’t indexed, before any search runs.",
      "MySQL does the arithmetic, never the model. Generated SQL is parsed by a sqlglot validator and runs as a read-only database user.",
      "Code checks each answer for missing citations and for numbers that don’t appear in the evidence, and flags what it finds.",
      "FastAPI and Docker on AWS EC2. GitHub Actions runs 154 tests, and one failure stops the deploy.",
    ],
    // Recall@5 on the paraphrased set, searching every chunk with no filters.
    experiments: {
      title: "What moved retrieval",
      note: "Recall@5, 82 paraphrased questions, all 11,540 chunks",
      rows: [
        { step: "Small local embedding model", value: 24.4, result: "baseline" },
        { step: "Hosted 8B embedding model", value: 84.1, result: "kept" },
        { step: "Add BM25 with hybrid fusion", value: 61.0, result: "removed" },
        { step: "Rerank the 60 best dense results", value: 95.1, result: "kept" },
      ],
      lesson:
        "BM25 scored 82.9% on questions that reused the filing’s wording and 22.0% once they were paraphrased. Its early lead came from matching words, so it was removed.",
    },
    limit: "Not measured yet: whether each written answer is fully supported by the passages it cites.",
    stack: ["Python", "LangGraph", "Qdrant", "MySQL", "sqlglot", "FastAPI", "Docker", "GitHub Actions", "AWS EC2"],
    links: [
      { label: "Live", href: "https://sectra10k.vercel.app/" },
      { label: "GitHub", href: "https://github.com/iamnitishsah/S.E.C.T.R.A" },
    ],
  },
  {
    id: "foodops",
    area: "ml",
    title: "FoodOps.AI",
    kind: "ML platform for food delivery",
    blurb:
      "One model predicts when an order will arrive, the other how much of each dish to prepare. Both are trained on public datasets and validated forward in time.",
    children: [
      {
        id: "deliveryops",
        area: "ml",
        title: "DeliveryOps",
        kind: "Delivery time with a range",
        blurb:
          "Predicts an order’s delivery time as P10, P50 and P90, so a customer can be shown an honest range instead of one guess.",
        metrics: [
          { value: "9.97 min", label: "average error, 23.6% below naive" },
          { value: "79.1%", label: "of orders inside the 80% range" },
          { value: "192K", label: "orders after cleaning" },
        ],
        points: [
          "LightGBM quantile models on 20 features, tested once on a held-out week of 51,542 orders.",
          "Store averages are encoded leaving out each row’s own day, so an order never helps predict itself.",
          "SHAP explains every estimate in minutes. Dispatch load is the biggest driver.",
        ],
        // Test MAE in minutes, lower is better.
        benchmark: {
          title: "Average error on the test week, lower is better",
          unit: " min",
          rows: [
            { model: "Naive median", value: 13.05 },
            { model: "Market × hour median", value: 12.26 },
            { model: "Ridge", value: 10.28 },
            { model: "LightGBM", value: 9.97, deployed: true },
          ],
        },
        limit: "It underestimates by 3.1 minutes on average, partly because the test week ran slower than the training weeks.",
        stack: ["LightGBM", "Quantile regression", "scikit-learn", "SHAP", "Pandas", "Streamlit"],
        links: [
          { label: "Live app", href: "https://foodops-delivery.streamlit.app/" },
          { label: "GitHub", href: "https://github.com/iamnitishsah/FoodOps.AI/tree/main/DeliveryOps" },
        ],
      },
      {
        id: "demandops",
        area: "ml",
        title: "DemandOps",
        kind: "Weekly demand forecasting",
        blurb:
          "Forecasts weekly orders for every dish at every kitchen hub, with a 10-week planner for testing prices and promotions.",
        metrics: [
          { value: "28.61%", label: "WAPE, 31.8% below naive" },
          { value: "3,597", label: "hub and dish series" },
          { value: "119.6M", label: "orders of history" },
        ],
        points: [
          "Compared a naive baseline, Ridge, LightGBM and a PyTorch LSTM, tuned with Optuna over 68 trials, on a 14-week hold-out.",
          "LightGBM beat the LSTM and is simpler to serve, so LightGBM is what runs.",
          "The history is expanded to a full weekly grid first, so “last week” always means the previous calendar week.",
        ],
        // Validation WAPE in percent, lower is better.
        benchmark: {
          title: "Forecast error (WAPE), lower is better",
          unit: "%",
          rows: [
            { model: "Naive, last week", value: 41.96 },
            { model: "Ridge", value: 35.42 },
            { model: "PyTorch LSTM", value: 29.85 },
            { model: "LightGBM", value: 28.61, deployed: true },
          ],
        },
        limit: "Scores are for one week ahead. Later weeks build on earlier predictions, so expect them to be less accurate.",
        stack: ["LightGBM", "PyTorch", "LSTM", "Optuna", "scikit-learn", "Pandas", "Streamlit"],
        links: [
          { label: "Live app", href: "https://foodops-demand.streamlit.app/" },
          { label: "GitHub", href: "https://github.com/iamnitishsah/FoodOps.AI/tree/main/DemandOps" },
        ],
      },
    ],
    shared: "At start-up, both apps rebuild a sample of their features, compare them with the training data, and refuse to run if they differ.",
    links: [
      { label: "Live", href: "https://foodops.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/iamnitishsah/FoodOps.AI" },
    ],
  },
  {
    id: "northstar",
    area: "backend",
    title: "NorthStar",
    kind: "Backend and deployment",
    blurb:
      "A goal-tracking portal where every goal moves through an approval workflow, and each role can make only its own moves.",
    metrics: [
      { value: "29", label: "REST endpoints" },
      { value: "5", label: "workflow states" },
      { value: "3", label: "user roles" },
    ],
    points: [
      "FastAPI and MongoDB with JWT login, role checks and an audit log.",
      "Emails run in Celery workers over Redis with three retries, so requests never wait on them.",
      "GitHub Actions runs the tests, then deploys the Docker stack to AWS EC2.",
    ],
    stack: ["FastAPI", "MongoDB", "Redis", "Celery", "Docker", "GitHub Actions", "AWS EC2"],
    links: [
      { label: "Live", href: "https://onenorthstar.vercel.app/" },
      { label: "Backend", href: "https://github.com/iamnitishsah/NorthStar-Backend" },
      { label: "Frontend", href: "https://github.com/iamnitishsah/NorthStar-Frontend" },
    ],
  },
];

// Newest first.
export const experience = [
  {
    id: "sanofi",
    company: "Sanofi",
    role: "Intern, Data & AI",
    period: "From Jan 2027",
    where: "Hyderabad",
    summary: "Joining the Data & AI team as an intern.",
  },
  {
    id: "saptang",
    company: "Saptang Labs",
    role: "Software Engineer Intern",
    period: "Dec 2025 – Apr 2026",
    where: "Remote · Chennai",
    certificate:
      "https://drive.google.com/file/d/1oetV1C-gmDS9wfi63tGqQiE_9Hp1fYAk/view?usp=drive_link",
    metrics: [
      { value: "+18%", label: "F1 over the rule-based baseline" },
      { value: "50K+", label: "security logs modeled" },
      { value: "100K+", label: "log records processed" },
    ],
    points: [
      { area: "ml", text: "Trained and evaluated classification and anomaly-detection models in scikit-learn on 50,000+ security logs, improving F1 by 18% over the existing rule-based detection." },
      { area: "ml", text: "Built reusable Pandas, NumPy and SQL pipelines that handle missing values and transform features across 100,000+ log records, and analyzed how classes and attack patterns were distributed." },
      { area: "genai", text: "Built LangChain pipelines on Gemini and OpenAI models that summarize and categorize security events for analysts." },
      { area: "genai", text: "Added automated evaluation checks to measure and track the quality of the LLM output." },
    ],
    stack: ["Python", "scikit-learn", "Pandas", "NumPy", "SQL", "LangChain", "Gemini", "OpenAI"],
  },
];

// `in` = where it was used. These are also the filter buttons, in this order.
export const usedIn = {
  sectra: "S.E.C.T.R.A",
  foodops: "FoodOps.AI",
  northstar: "NorthStar",
  saptang: "Saptang Labs",
};

export const skills = [
  {
    area: "genai",
    title: "GenAI and LLM systems",
    items: [
      { name: "RAG", in: ["sectra"] },
      { name: "AI agents", in: ["sectra"] },
      { name: "LangGraph", in: ["sectra"] },
      { name: "LangChain", in: ["saptang"] },
      { name: "Text-to-SQL", in: ["sectra"] },
      { name: "Embeddings", in: ["sectra", "foodops"] },
      { name: "Reranking", in: ["sectra"] },
      { name: "Qdrant", in: ["sectra"] },
      { name: "LLM evaluation", in: ["saptang", "sectra"] },
      { name: "Guardrails", in: ["sectra"] },
      { name: "Prompt engineering", in: ["saptang", "sectra"] },
    ],
  },
  {
    area: "ml",
    title: "Machine learning and deep learning",
    items: [
      { name: "LightGBM", in: ["foodops"] },
      { name: "scikit-learn", in: ["saptang", "foodops"] },
      { name: "PyTorch", in: ["foodops"] },
      { name: "LSTM", in: ["foodops"] },
      { name: "Transformers", in: [] },
      { name: "Time-series forecasting", in: ["foodops"] },
      { name: "Quantile regression", in: ["foodops"] },
      { name: "Anomaly detection", in: ["saptang"] },
      { name: "Feature engineering", in: ["saptang", "foodops"] },
      { name: "SHAP", in: ["foodops"] },
      { name: "Optuna", in: ["foodops"] },
      { name: "Pandas", in: ["saptang", "foodops"] },
      { name: "NumPy", in: ["saptang", "foodops"] },
    ],
  },
  {
    area: "backend",
    title: "Backend and MLOps",
    items: [
      { name: "FastAPI", in: ["sectra", "northstar"] },
      { name: "Docker", in: ["sectra", "northstar"] },
      { name: "GitHub Actions", in: ["sectra", "northstar"] },
      { name: "AWS EC2", in: ["sectra", "northstar"] },
      { name: "MySQL", in: ["sectra"] },
      { name: "MongoDB", in: ["northstar"] },
      { name: "Redis", in: ["northstar"] },
      { name: "Celery", in: ["northstar"] },
      { name: "pytest", in: ["sectra", "northstar"] },
      { name: "Streamlit", in: ["foodops"] },
    ],
  },
  {
    area: null,
    title: "Languages",
    items: [
      { name: "Python", in: ["saptang", "sectra", "foodops", "northstar"] },
      { name: "SQL", in: ["saptang", "sectra"] },
      { name: "C++", in: [] },
    ],
  },
];

export const about = {
  text: "I’m a final-year Biotechnology student at NIT Rourkela who builds AI systems. The model is usually the easy part. I spend most of my time on the data going in, the checks around the output, and the tests that tell me whether a change helped.",
  education: {
    school: "National Institute of Technology, Rourkela",
    degree: "B.Tech in Biotechnology",
    period: "Aug 2023 – May 2027",
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Probability & Statistics",
      "Linear Algebra & Calculus",
      "Data Structures & Algorithms",
      "Database Management Systems",
    ],
  },
  roles: [
    { title: "Tech Lead", org: "AI Club, NIT Rourkela" },
    { title: "Treasurer", org: "Pantomime, the dramatics club", period: "Mar 2024 – present" },
  ],
};

export const hackathons = [
  {
    title: "Runner-up, Ethos 2025",
    detail: "National hackathon at IIT Guwahati, as team lead",
    href: "https://drive.google.com/drive/folders/18v1dUkxh1Sssssg4KZjA8nYXXXTiTihl?usp=sharing",
  },
  {
    title: "2nd Runner-up, Hackfest’25",
    detail: "Tech-fest hackathon at IIT (ISM) Dhanbad",
    href: "https://drive.google.com/drive/folders/18v1dUkxh1Sssssg4KZjA8nYXXXTiTihl?usp=sharing",
  },
];

export const certificates = [
  {
    title: "Advanced Learning Algorithms",
    detail: "DeepLearning.AI",
    href: "https://www.coursera.org/account/accomplishments/verify/JC23T9W6LH1V",
  },
  {
    title: "Supervised Machine Learning",
    detail: "DeepLearning.AI",
    href: "https://coursera.org/share/27243bdc6b6146a9d01863b888e2ce01",
  },
];

export const contact = {
  title: "Let’s connect.",
  text: "Email is the fastest way to reach me.",
};
