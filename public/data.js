// All portfolio content lives here. Edit this file to update the site —
// the frontend renders it and the /api/ask endpoint uses it as context.

export const profile = {
  name: "Sampada Waghode",
  role: "AI/ML Intern @Quest Global",
  roleUrl: "https://www.quest-global.com/",
  tagline: "Data Science & Machine Learning · LLMs · Feature Engineering",
  location: "Pune, India",
  githubUser: "Sampada-23-00",
  avatar: "/photo.jpg", // drop your photo at public/photo.jpg
  avatarFallback: "https://avatars.githubusercontent.com/u/175531532?v=4",
  summary:
    "Final-year AI & Data Science student building LLM and ML tooling for Mastercard's issuer platform at Quest Global. Built an LLM log analyzer that cuts issue-finding from 2–3 hours to under a minute, and automated 94 banking API tests from a 4–5 hour manual run to 5 minutes. Fine-tuned LLaMA-3-8B with QLoRA at 60% lower GPU memory. Seeking data science internship and full-time roles.",
  links: {
    linkedin: "https://linkedin.com/in/sampada0214",
    github: "https://github.com/Sampada-23-00",
    leetcode: "https://leetcode.com/u/sam_z",
    email: "mailto:sampada.waghode@gmail.com",
    resume: "/resume.pdf",
  },
};

export const experience = [
  {
    title: "AI/ML Intern",
    company: "Quest Global",
    note: "Client: Mastercard",
    url: "https://www.quest-global.com/",
    badge: "QG",
    badgeColor: "#0b5cab",
    start: "Aug 2026",
    end: "Present",
    points: [
      "Built a POC log analyzer using the Gemma LLM and MCP-based data feeds that turns raw logs into structured notifications, cutting developer issue-finding from 2–3 hours to under 1 minute",
      "Automated 94 test cases for Mastercard's sandbox banking APIs with Playwright, replacing a 4–5 hour manual run with a 5-minute automated report",
      "Working on semantic interoperability for Mastercard's issuer-side systems",
      "Contribute to Mastercard's UK/US/Canada issuer-side payment simulator as part of the dogfooding team",
      "Develop LLM workflows for issuer bank-side systems and payment processing pipelines",
    ],
  },
  {
    title: "AI/ML Intern",
    company: "WarmWrite",
    badge: "W",
    badgeColor: "#e8673c",
    start: "Jan 2026",
    end: "Mar 2026",
    points: [
      "Fine-tuned LLaMA-3-8B with LoRA/QLoRA (PyTorch) to rewrite AI-generated text into natural, human-sounding language, cutting GPU memory by 60% with stable output quality",
      "Generated and curated 10K+ instruction-tuning samples, filtering low-signal examples before training",
      "Validated model quality through human evaluation and WarmWrite's in-house evaluation tool",
      "Built a config-driven pipeline (data generation → preprocessing → fine-tuning) that cut manual effort by 40%",
    ],
  },
  {
    title: "Data Science Intern",
    company: "Evoastra Ventures",
    badge: "E",
    badgeColor: "#7a4cf0",
    start: "Jan 2026",
    end: "Mar 2026",
    points: [
      "Owned preprocessing and feature engineering for an unsupervised anomaly detection system using hourly commercial-building electricity readings, feeding three detection models",
      "Engineered calendar, lag (lag-1, lag-24) and 24-hour rolling mean/std features; prevented data leakage by using only past data and handled missing values from lag windows",
    ],
  },
];

export const projects = [
  {
    name: "Post-Mortem Intelligence",
    blurb: "ML monitoring & root-cause analysis for drifting models",
    stack: ["Python", "Streamlit", "PSI", "KS-test"],
    repo: "https://github.com/Sampada-23-00/Post-Mortem-Intelligence",
    points: [
      "Automated 9-stage ML pipeline: ingestion → features → training → inference → monitoring → drift detection → RCA → visualization",
      "Detected drift with PSI and KS-test; ranked drifted features with a composite RCA engine combining PSI, error correlation and mean shift",
      "Simulated production inference logging with a delayed ground-truth feedback loop",
    ],
  },
  {
    name: "Uber Surge Pricing",
    blurb: "Fare & surge prediction served behind FastAPI",
    stack: ["Scikit-learn", "FastAPI", "Docker", "DVC"],
    repo: "https://github.com/Sampada-23-00/Uber_Surge_Pricing",
    points: [
      "Surge pricing model reaching R² = 0.88, comparing Ridge, Random Forest and Gradient Boosting with 26 engineered features across 8 cities",
      "FastAPI service with batch prediction and explainable outputs; containerized with Docker, versioned with DVC",
    ],
  },
  {
    name: "Nistula Guest Message Handler",
    blurb: "Webhook service that routes guest messages by intent",
    stack: ["FastAPI", "Claude API", "Webhooks"],
    repo: "https://github.com/Sampada-23-00/nistula-technical-assessment",
    points: [
      "FastAPI webhook service that classifies multi-channel guest messages by intent via the Claude API",
      "Deterministic confidence scoring and escalation routing so uncertain messages reach a human",
    ],
  },
];

export const skills = {
  Languages: ["Python", "SQL"],
  "LLMs & GenAI": ["LLaMA", "Gemma", "Claude API", "Transformers", "LoRA / QLoRA", "Fine-tuning", "MCP", "NLP"],
  "Machine Learning": ["PyTorch", "Scikit-learn", "NumPy", "Pandas", "Time-series", "Anomaly detection", "Feature engineering"],
  MLOps: ["Docker", "DVC", "FastAPI", "Model monitoring", "Drift detection"],
  Tools: ["Playwright", "Git", "Streamlit", "AWS (learning)"],
};

export const education = {
  school: "D.Y. Patil College of Engineering, Pune",
  degree: "B.E. Artificial Intelligence & Data Science",
  detail: "Savitribai Phule Pune University · CGPA 8.6",
  years: "2023 – 2027",
};

export const achievements = [
  "2nd Place, Smart India Hackathon (Internal)",
  "Finalist, MIT Nirman 4.0 and PCCOE Indradhanush",
  "Ran AI & DSA sessions for 50+ educators; organized hackathons for 200+",
  "Research contributor, E-Cell; AI Summit Delhi, Lyzr AI",
];
