// All portfolio content lives here. Edit this file to update the site —
// the frontend renders it and the /api/ask endpoint uses it as context.

export const profile = {
  name: "Sampada Waghode",
  shortName: "Sampada",
  role: "AI Engineer · LLM applications & agents",
  headline: "I build LLM agents, then prove they work.",
  tagline: "Final-year AI & Data Science student in Pune. I fine-tune models, build agents, and measure their output with test sets, human evaluation and independent verifiers.",
  status: "Open to AI/ML engineering roles",
  location: "Pune, India",
  githubUser: "Sampada-23-00",
  avatar: "/photo.jpg", // drop your photo at public/photo.jpg
  avatarFallback: "https://avatars.githubusercontent.com/u/175531532?v=4",
  summary:
    "Final-year B.E. Artificial Intelligence and Data Science student who builds and evaluates LLM applications and agents. Fine-tuned LLaMA-3-8B with LoRA/QLoRA, built an LLM log analyzer on MCP data feeds for a Mastercard engagement through Quest Global, and built an AI repair agent for payment bugs checked by an independent verifier on unseen workloads. Strong in measuring model output quality with test sets, human evaluation and metrics, and in taking ML systems to production with FastAPI, Docker, DVC and drift monitoring. Daily user of AI coding tools (Claude, ChatGPT, Cursor, Antigravity, Microsoft Copilot). Foundation in Python, SQL, statistics and ML.",
  links: {
    linkedin: "https://linkedin.com/in/sampada0214",
    github: "https://github.com/Sampada-23-00",
    leetcode: "https://leetcode.com/u/sam_z",
    email: "mailto:sampada.waghode@gmail.com",
    resume: "/resume.pdf",
  },
};

// Newest first. `code` is the three-letter "airport" code on the boarding pass.
export const experience = [
  {
    title: "AI/ML Intern",
    company: "Quest Global",
    code: "QGL",
    note: "Client: Mastercard",
    url: "https://www.quest-global.com/",
    color: "#2f6fd6",
    start: "Aug 2026",
    end: "Oct 2026",
    metric: ["2–3 h → <1 min", "to find an issue in logs"],
    points: [
      "Built a POC log analyzer using the Gemma LLM and MCP-based data feeds that turns raw logs into structured notifications, cutting developer issue-finding from 2–3 hours to under 1 minute",
      "Automated 94 test cases for Mastercard's sandbox banking APIs with Playwright, replacing a 4–5 hour manual run with a 5-minute automated report",
      "Developed LLM workflows for issuer bank-side systems and payment processing pipelines",
      "Worked on semantic interoperability for issuer-side systems and contributed to the UK/US/Canada issuer-side payment simulator as part of the dogfooding team",
    ],
  },
  {
    title: "AI/ML Intern",
    company: "WarmWrite",
    code: "WRM",
    color: "#e8573c",
    start: "Jan 2026",
    end: "Mar 2026",
    metric: ["−60% GPU memory", "fine-tuning LLaMA-3-8B"],
    points: [
      "Fine-tuned LLaMA-3-8B with LoRA/QLoRA (PyTorch) to rewrite AI-generated text into natural, human-sounding language, cutting GPU memory by 60% with stable output quality",
      "Generated and curated 10K+ instruction-tuning samples, filtering low-signal examples before training",
      "Evaluated model quality through human evaluation and WarmWrite's in-house evaluation tool",
      "Built a config-driven pipeline (data generation → preprocessing → fine-tuning) that cut manual effort by 40%",
    ],
  },
  {
    title: "Data Science Intern",
    company: "Evoastra Ventures",
    code: "EVO",
    color: "#7a4cf0",
    start: "Jan 2026",
    end: "Mar 2026",
    metric: ["3 models fed", "from one feature pipeline"],
    points: [
      "Owned preprocessing and feature engineering for an unsupervised anomaly detection system using time-series data from hourly commercial-building electricity readings, feeding three detection models",
      "Engineered calendar, lag (lag-1, lag-24) and 24-hour rolling mean/std features; prevented data leakage by using only past data and handled missing values from lag windows",
    ],
  },
];

export const projects = [
  {
    name: "LockSmith",
    blurb: "An AI repair agent for payment concurrency bugs, with a non-AI verifier as its guardrail",
    stack: ["Muse Spark", "PostgreSQL", "Agents", "Evaluation"],
    repo: "https://github.com/Sampada-23-00/LockSmith",
    color: "#e8573c",
    stats: [["18 / 18", "fixes accepted"], ["$0.08", "per bug"], ["6 / 6", "wrong fixes caught"]],
    points: [
      "Agent diagnoses concurrency bugs in payment code, writes tests that reproduce them and proposes fixes",
      "An independent, non-AI verifier tests every fix on workloads the agent has never seen",
      "Evaluated on 6 bug types; the verifier rejected 4 of 28 AI-written tests and all 6 hand-written wrong fixes",
    ],
  },
  {
    name: "Post-Mortem Intelligence",
    blurb: "ML monitoring and root-cause analysis for models that drift in production",
    stack: ["Python", "Streamlit", "PSI", "KS-test"],
    repo: "https://github.com/Sampada-23-00/Post-Mortem-Intelligence",
    color: "#2f6fd6",
    stats: [["9", "pipeline stages"], ["PSI + KS", "drift tests"], ["3-signal", "RCA ranking"]],
    points: [
      "Automated pipeline: ingestion → features → training → inference → monitoring → drift detection → RCA → visualization",
      "Ranks drifted features with a composite engine combining PSI, error correlation and mean shift",
      "Simulates production logging with a delayed ground-truth feedback loop and writes diagnostic reports",
    ],
  },
  {
    name: "Uber Surge Pricing",
    blurb: "Fare and surge prediction, served behind FastAPI with explainable outputs",
    stack: ["Scikit-learn", "FastAPI", "Docker", "DVC"],
    repo: "https://github.com/Sampada-23-00/Uber_Surge_Pricing",
    color: "#2a9d6f",
    stats: [["R² 0.88", "best model"], ["26", "engineered features"], ["8", "cities"]],
    points: [
      "Compared Ridge, Random Forest and Gradient Boosting on 26 engineered features across 8 cities",
      "FastAPI service with batch prediction and explainable outputs; containerized with Docker, versioned with DVC",
    ],
  },
  {
    name: "Nistula Guest Message Handler",
    blurb: "A webhook service that routes guest messages by intent and escalates when unsure",
    stack: ["FastAPI", "Claude API", "Webhooks"],
    repo: "https://github.com/Sampada-23-00/nistula-technical-assessment",
    color: "#d99a1e",
    stats: [["Multi-channel", "guest messages"], ["Confidence", "scored routing"]],
    points: [
      "Classifies guest messages by intent via the Claude API",
      "Deterministic confidence scoring and escalation routing so uncertain messages reach a human",
    ],
  },
];

export const skills = {
  Languages: ["Python (OOP)", "SQL"],
  "LLMs & GenAI": ["LLaMA", "Gemma", "Claude API", "Transformers", "LoRA", "QLoRA", "Fine-tuning", "Embeddings", "MCP", "NLP"],
  "LLM Evaluation & Safety": ["Evaluation sets", "Human evaluation", "Independent verification", "Guardrails", "Cost tracking"],
  "Machine Learning": ["PyTorch", "Scikit-learn", "NumPy", "Pandas", "Time-series", "Supervised & unsupervised", "Feature engineering", "Anomaly detection"],
  MLOps: ["Docker", "DVC", "FastAPI", "Model monitoring", "Drift detection (PSI, KS-test)"],
  "Data Visualization": ["Tableau", "Streamlit"],
  Tools: ["Claude", "ChatGPT", "Cursor", "Antigravity", "Microsoft Copilot", "Playwright", "Git", "GitHub"],
};

// The "Stack" grid: each tile reveals where the tool was actually used.
export const stack = [
  { name: "PyTorch", group: "ML", used: "Fine-tuned LLaMA-3-8B with LoRA/QLoRA at WarmWrite" },
  { name: "LLaMA", group: "LLM", used: "Rewrote AI-generated text into natural language with 60% less GPU memory" },
  { name: "Gemma", group: "LLM", used: "Powered the Mastercard log analyzer at Quest Global" },
  { name: "MCP", group: "LLM", used: "Data feeds for the log analyzer: raw logs in, structured notifications out" },
  { name: "Claude API", group: "LLM", used: "Intent classification in the Nistula message handler" },
  { name: "Muse Spark", group: "Agents", used: "The repair agent inside LockSmith" },
  { name: "Evals", group: "Quality", used: "Test sets, human evaluation and an independent verifier on unseen workloads" },
  { name: "Playwright", group: "Testing", used: "Automated 94 banking API tests: 4–5 h down to 5 min" },
  { name: "FastAPI", group: "MLOps", used: "Served the surge pricing model with batch prediction" },
  { name: "Docker", group: "MLOps", used: "Containerized the surge pricing service" },
  { name: "DVC", group: "MLOps", used: "Versioned data and models for the surge pricing project" },
  { name: "PSI · KS", group: "Monitoring", used: "Drift detection in Post-Mortem Intelligence" },
  { name: "Scikit-learn", group: "ML", used: "Ridge, Random Forest and Gradient Boosting, best R² 0.88" },
  { name: "Pandas", group: "Data", used: "Lag and rolling-window features for anomaly detection at Evoastra" },
  { name: "PostgreSQL", group: "Data", used: "The payment workloads LockSmith repairs and verifies" },
  { name: "SQL", group: "Data", used: "Everyday querying and analysis" },
  { name: "Streamlit", group: "Viz", used: "Live dashboard for model degradation" },
  { name: "Tableau", group: "Viz", used: "Customer and sales performance dashboards" },
];

export const howIWork = [
  { title: "Build the smallest useful thing", text: "A proof of concept that runs on real data beats a slide deck." },
  { title: "Measure it before I trust it", text: "Evaluation sets, human review and metrics, so “it looks right” becomes a number." },
  { title: "Put a guardrail outside the model", text: "LockSmith's verifier is plain code, not AI. It caught every wrong fix the agent could have shipped." },
  { title: "Ship it and keep watching", text: "FastAPI, Docker and DVC to deploy; drift detection to know when the model stops being right." },
];

export const education = {
  school: "D.Y. Patil College of Engineering, Pune",
  degree: "B.E. Artificial Intelligence & Data Science",
  detail: "Savitribai Phule Pune University · CGPA 8.6",
  years: "2023 – 2027",
  extra: "10th: 94% · 12th: 76%",
};

export const achievements = [
  "2nd Place, Smart India Hackathon (Internal)",
  "Finalist, MIT Nirman 4.0 and PCCOE Indradhanush",
  "Ran AI & DSA sessions for 50+ educators; organized hackathons for 200+",
  "Research contributor, E-Cell; AI Summit Delhi, Lyzr AI",
];

export const certifications = [
  { name: "Google Advanced Data Analytics", by: "Google", date: "Sep 2025" },
  { name: "Winter Consulting 2025", by: "Consulting & Analytics Club, IIT Guwahati", date: "Nov 2025" },
  { name: "Data Visualisation: Empowering Business with Effective Insights", by: "Tata · Forage", date: "Jan 2025" },
];

export const languages = ["Japanese: beginner, currently preparing"];
