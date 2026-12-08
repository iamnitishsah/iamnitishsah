<p align="center">
  <img src="assets/header.png" width="100%" alt="Nitish Kumar Sah, AI engineer"/>
</p>

<p align="center">
  <a href="https://github.com/iamnitishsah">
    <img src="https://readme-typing-svg.demolab.com?font=Archivo&weight=500&size=20&pause=1200&color=FF8660&center=true&vCenter=true&width=760&lines=AI+systems+that+show+their+work;Agentic+RAG+%C2%B7+Text-to-SQL+%C2%B7+Forecasting;Measured+before+they+ship" alt="Typing SVG" />
  </a>
</p>

<p align="center">
  <a href="https://iamnitishsah.vercel.app"><img src="https://img.shields.io/badge/Portfolio-iamnitishsah.vercel.app-FF8660?style=for-the-badge&logo=vercel&logoColor=white"/></a>
  <a href="https://www.linkedin.com/in/iamnitishsah/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/></a>
  <a href="mailto:iamnitishsah30@gmail.com"><img src="https://img.shields.io/badge/Email-Say%20Hi-EA4335?style=for-the-badge&logo=gmail&logoColor=white"/></a>
</p>

---

## About

I'm an AI engineer and final-year B.Tech student at **NIT Rourkela**, where I'm Tech Lead of the **AI Club**. In January 2027 I join **Sanofi's Data & AI** team in Hyderabad as an intern. I build LLM agents, retrieval and ML models. The model is usually the easy part: most of my time goes into the data going in, the checks around the output, and the tests that tell me whether a change helped.

---

## Selected work

| Project | What it does | Results |
| :-- | :-- | :-- |
| **[S.E.C.T.R.A](https://github.com/iamnitishsah/S.E.C.T.R.A)** · [live](https://sectra10k.vercel.app/) <br/> GenAI | Research assistant over 80 SEC 10-K filings. A LangGraph router sends each question to text-to-SQL, cited retrieval, both, or a refusal. | **95.1%** Recall@5 · **94%** routing accuracy · **15/15** unanswerable questions refused |
| **[DeliveryOps](https://github.com/iamnitishsah/FoodOps.AI/tree/main/DeliveryOps)** · [live](https://foodops-delivery.streamlit.app/) <br/> ML, part of FoodOps.AI | Predicts delivery time as a P10 / P50 / P90 range with LightGBM quantile models. | **9.97 min** MAE, 23.6% below naive · **79.1%** coverage on the 80% range |
| **[DemandOps](https://github.com/iamnitishsah/FoodOps.AI/tree/main/DemandOps)** · [live](https://foodops-demand.streamlit.app/) <br/> ML, part of FoodOps.AI | Forecasts weekly orders for 3,597 hub and dish series. LightGBM beat Ridge and an Optuna-tuned PyTorch LSTM. | **28.61%** WAPE, 31.8% below naive |
| **[NorthStar](https://github.com/iamnitishsah/NorthStar-Backend)** · [live](https://onenorthstar.vercel.app/) <br/> Backend | Goal-tracking portal with a role-gated approval workflow, audit log and background email. | **29** REST endpoints · **5** workflow states · **3** roles |

<details>
<summary><b>How each one is built</b></summary>

- **S.E.C.T.R.A**: figures come from MySQL through a text-to-SQL agent with a sqlglot validator and a read-only database user. Explanations come from Qdrant retrieval with reranking. A stronger embedding model raised Recall@5 from 24.4% to 84.1%, and reranking raised it to 95.1%. Hybrid search with BM25 lowered it to 61.0%, so it was removed.
- **DeliveryOps**: 20 features, leakage-safe store encoding, validation forward in time, one held-out test week, and a SHAP explanation for every estimate.
- **DemandOps**: a full weekly grid of lag, price and promotion features, a 14-week hold-out, and a 10-week planner.
- **Both [FoodOps.AI](https://foodops.streamlit.app/) apps** compare their features with the training data at start-up and refuse to run if they differ.
- **NorthStar**: FastAPI and MongoDB with JWT and role checks, Celery workers over Redis, and a GitHub Actions pipeline that tests before it deploys.

</details>

---

## Experience

**Intern, Data & AI, Sanofi** · Hyderabad · from Jan 2027

**Software Engineer Intern, Saptang Labs** · Dec 2025 – Apr 2026

- Trained and evaluated classification and anomaly-detection models in scikit-learn on **50,000+ security logs**, improving **F1 by 18%** over the existing rule-based detection.
- Built reusable Pandas, NumPy and SQL pipelines that handle missing values and transform features across **100,000+ log records**, and analyzed how classes and attack patterns were distributed.
- Built LangChain pipelines on Gemini and OpenAI models that summarize and categorize security events for analysts.
- Added automated evaluation checks to measure and track the quality of the LLM output.

---

## Toolbox

<p align="center">
  <img src="https://skillicons.dev/icons?i=py,pytorch,sklearn,fastapi,mysql,mongodb,redis,docker,aws,githubactions,cpp,git&perline=12" />
</p>

<p align="center">
  <sub>Also: LangGraph · LangChain · LightGBM · Qdrant · SHAP · Optuna · Pandas · Celery · pytest</sub>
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
  <img src="https://github-readme-stats.vercel.app/api?username=iamnitishsah&show_icons=true&theme=dark&bg_color=17181a&title_color=ff8660&icon_color=f0cf5b&text_color=ecede9&hide_border=true&count_private=true" height="170"/>
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=iamnitishsah&layout=compact&theme=dark&bg_color=17181a&title_color=ff8660&icon_color=f0cf5b&text_color=ecede9&hide_border=true" height="170"/>
</p>

---

## Let's connect

Email is the fastest way to reach me.

<p align="center">
  <a href="https://www.linkedin.com/in/iamnitishsah/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/></a>
  <a href="mailto:iamnitishsah30@gmail.com"><img src="https://img.shields.io/badge/Email-iamnitishsah30%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white"/></a>
  <a href="https://iamnitishsah.vercel.app"><img src="https://img.shields.io/badge/Portfolio-Visit-FF8660?style=for-the-badge&logo=vercel&logoColor=white"/></a>
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=17181a&height=100&section=footer" width="100%"/>
</p>
