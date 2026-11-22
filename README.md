<p align="center">
  <img src="assets/header.svg" width="100%" alt="Nitish Kumar Sah, AI and backend engineer"/>
</p>

<p align="center">
  <a href="https://github.com/iamnitishsah">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=20&pause=1200&color=7C8CFF&center=true&vCenter=true&width=760&lines=AI+systems+that+show+their+work;Agentic+RAG+%C2%B7+Text-to-SQL+%C2%B7+Forecasting;Guardrails%2C+evals+and+real+deployments;Open+to+AI+%2F+ML+and+applied-AI+roles" alt="Typing SVG" />
  </a>
</p>

<p align="center">
  <a href="https://iamnitishsah.vercel.app"><img src="https://img.shields.io/badge/Portfolio-iamnitishsah.vercel.app-7C8CFF?style=for-the-badge&logo=vercel&logoColor=white"/></a>
  <a href="https://www.linkedin.com/in/iamnitishsah/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/></a>
  <a href="mailto:iamnitishsah30@gmail.com"><img src="https://img.shields.io/badge/Email-Say%20Hi-EA4335?style=for-the-badge&logo=gmail&logoColor=white"/></a>
</p>

---

## About

I'm a final-year B.Tech student at **NIT Rourkela**, Technical Lead of the **AI Club**, and a Software Engineer Intern at **Saptang Labs** (computer & network security). I build AI systems where the model is the easy part: the work is in the retrieval, the checks around the model, the evaluation, and getting it deployed.

```python
class Nitish:
    focus     = ["agentic RAG", "text-to-SQL", "forecasting", "LLM evaluation"]
    principle = "the model never supplies facts from memory"
    backend   = ["FastAPI", "Celery", "Redis", "MongoDB", "MySQL"]
    ships_with = ["tests", "CI/CD", "auto-rollback", "measured results"]
    status    = "open to AI / ML and applied-AI roles"
```

---

## Selected work

| Project | What it does | Results |
| :-- | :-- | :-- |
| **[S.E.C.T.R.A](https://github.com/iamnitishsah/S.E.C.T.R.A)** · [live](https://sectra10k.vercel.app/) | Agentic research system over SEC 10-K filings for 20 companies. A LangGraph router sends questions to validated text-to-SQL, reranked retrieval, both, or a refusal. | **95.1%** Recall@5 after reranking · **94%** routing accuracy · **534K** XBRL facts |
| **[NorthStar](https://github.com/iamnitishsah/NorthStar-Backend)** · [live](https://onenorthstar.vercel.app/) | Goal-setting and performance portal with a role-gated, five-state approval workflow, audit log and async email. | **29** REST endpoints · **14** MongoDB indexes · pytest-gated deploy to AWS |
| **[FoodOps.AI](https://github.com/iamnitishsah/FoodOps.AI)** · [ETA app](https://foodops-delivery.streamlit.app/) · [demand app](https://foodops-demand.streamlit.app/) | Weekly demand forecasting and delivery-time prediction with calibrated P10 / P50 / P90 ranges. | **9.97 min** ETA MAE · **88.2%** P90 coverage · **28.6%** demand WAPE |
| **[LawBuddy](https://github.com/iamnitishsah/LawBuddy)** | Multilingual legal-information assistant for Karnataka. Every legal statement is cited, and code checks each Act, section and case the model names. | **30/31** end-to-end eval cases · **209** offline tests · English, Hindi, Hinglish, Kannada |

<details>
<summary><b>How each one is built</b></summary>

- **S.E.C.T.R.A**: numbers come from a MySQL database built from SEC XBRL facts, queried by a validated text-to-SQL agent (sqlglot AST check plus a read-only DB role). Explanations come from Qdrant retrieval with a cross-encoder reranker. Measured on paraphrased questions, BM25 and hybrid search hurt, so they were removed.
- **NorthStar**: FastAPI + MongoDB with JWT and RBAC for three roles, a service-layer rules engine, Celery workers over Redis with retries, and a GitHub Actions pipeline that tests before it deploys.
- **FoodOps.AI**: LightGBM, Ridge and an Optuna-tuned PyTorch LSTM benchmarked per module with forward-chaining validation, leakage-safe encoding and SHAP.
- **LawBuddy**: 32 hand-verified knowledge-base articles, dense retrieval + rerank with a BM25 failover, a regex-and-registry guard that regenerates then deletes untraceable claims, Whisper voice input, and automatic rollback on a failed health check.

</details>

---

## Experience

**Software Engineer Intern, Saptang Labs** · Dec 2025 – Apr 2026

- Built **50+ secure FastAPI endpoints** with auth, RBAC, input validation and activity logging.
- Designed email-OTP MFA on an API → Redis → Celery → SMTP pipeline with exponential retry, reaching **99%+ delivery**.
- Trained classification and anomaly-detection models on **50,000+ security logs**, improving **F1 by 18%** over rule-based detection.
- Built preprocessing and EDA pipelines over 100,000+ log records, and LLM threat-triage workflows (LangChain, Gemini, OpenAI) with automated evaluation.

---

## Toolbox

<p align="center">
  <img src="https://skillicons.dev/icons?i=py,cpp,ts,pytorch,sklearn,fastapi,django,mysql,mongodb,redis,docker,aws,githubactions,linux,react,nextjs,vercel,git&perline=9" />
</p>

<p align="center">
  <sub>Also: LangGraph · LangChain · LightGBM · Qdrant · Celery · Pydantic · SHAP · Optuna · Whisper · pytest</sub>
</p>

---

## Competitive programming

<p align="center">
  <a href="https://codeforces.com/profile/nitiSHadow"><img src="https://img.shields.io/badge/Codeforces-Specialist%201400%2B-1F8ACB?style=for-the-badge&logo=codeforces&logoColor=white"/></a>
  <a href="https://www.codechef.com/users/nitishadow"><img src="https://img.shields.io/badge/CodeChef-3%E2%98%85%201600%2B-5B4638?style=for-the-badge&logo=codechef&logoColor=white"/></a>
  <a href="https://leetcode.com/u/iamnitishsah/"><img src="https://img.shields.io/badge/LeetCode-Profile-FFA116?style=for-the-badge&logo=leetcode&logoColor=white"/></a>
</p>

---

## Recognition

- **Runner-up**, Ethos 2025: national hackathon by the Coding Club, IIT Guwahati *(led the team)*
- **2nd Runner-up**, Hackfest'25: IIT (ISM) Dhanbad
- **Advanced Learning Algorithms** and **Supervised Machine Learning**: DeepLearning.AI

---

## GitHub stats

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=iamnitishsah&show_icons=true&theme=tokyonight&hide_border=true&count_private=true" height="170"/>
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=iamnitishsah&layout=compact&theme=tokyonight&hide_border=true" height="170"/>
</p>

---

## Get in touch

Working on retrieval, agents or forecasting and want another pair of hands? Reach out.

<p align="center">
  <a href="https://www.linkedin.com/in/iamnitishsah/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/></a>
  <a href="mailto:iamnitishsah30@gmail.com"><img src="https://img.shields.io/badge/Email-iamnitishsah30%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white"/></a>
  <a href="https://iamnitishsah.vercel.app"><img src="https://img.shields.io/badge/Portfolio-Visit-7C8CFF?style=for-the-badge&logo=vercel&logoColor=white"/></a>
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:141c33,100:0a0e1a&height=100&section=footer" width="100%"/>
</p>
