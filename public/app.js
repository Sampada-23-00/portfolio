import { profile, experience, projects, skills, education, achievements } from "/data.js";

const $ = (sel) => document.querySelector(sel);
const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else node.setAttribute(k, v);
  }
  for (const c of children) if (c != null) node.append(c);
  return node;
};

const ICONS = {
  linkedin: '<svg viewBox="0 0 24 24"><path class="fill" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z"/></svg>',
  github: '<svg viewBox="0 0 24 24"><path class="fill" d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
  leetcode: '<svg viewBox="0 0 24 24"><path d="M14 4 6.5 11.5a2 2 0 0 0 0 2.8L14 21.5M8 12.9h11M17 7l-3-3"/></svg>',
  email: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  resume: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
};

/* ---------- Render home ---------- */
function renderHome() {
  $("#name").textContent = profile.name;
  $("#tagline").textContent = profile.tagline;
  $("#location").textContent = profile.location;
  $("#role").textContent = profile.role;
  $("#avatar").addEventListener("error", (e) => { e.target.src = profile.avatarFallback; }, { once: true });
  $("#avatar").src = profile.avatar;
  $("#summary").textContent = profile.summary;
  $("#year").textContent = new Date().getFullYear();
  $("#talk-link").href = profile.links.email;
  $("#gh-link").href = profile.links.github;

  const socialLabels = { linkedin: "LinkedIn", github: "GitHub", leetcode: "LeetCode", email: "Email", resume: "Resume" };
  for (const [key, url] of Object.entries(profile.links)) {
    const external = !url.startsWith("mailto:");
    $("#socials").append(el("a", {
      href: url, "aria-label": socialLabels[key], title: socialLabels[key],
      ...(external ? { target: "_blank", rel: "noopener" } : {}), html: ICONS[key],
    }));
  }

  const stats = [
    ["2–3h → 1 min", "issue-finding with an LLM log analyzer"],
    ["94 tests", "banking APIs automated, 4–5h → 5 min"],
    ["−60% GPU", "memory fine-tuning LLaMA-3-8B with QLoRA"],
  ];
  for (const [big, small] of stats) $("#stats").append(el("div", { class: "stat" }, el("b", {}, big), el("span", {}, small)));

  experience.forEach((job, i) => {
    const current = job.end === "Present";
    const item = el("div", { class: "job" + (i === 0 ? " open" : "") });
    const head = el("button", { class: "job-head", "aria-expanded": String(i === 0) },
      el("span", { class: "badge", style: `background:${job.badgeColor}` }, job.badge),
      el("span", {},
        el("div", { class: "job-title" }, job.title + " ", el("span", { class: "at" }, "@" + job.company)),
        job.note ? el("div", { class: "job-note" }, job.note) : null),
      el("span", { class: "job-date" }, current ? el("span", { class: "dot" }) : null, `${job.start} – ${job.end}`),
      el("span", { class: "chev", html: ICONS.chev }));
    head.addEventListener("click", () => {
      item.classList.toggle("open");
      head.setAttribute("aria-expanded", String(item.classList.contains("open")));
    });
    const list = el("ul");
    job.points.forEach((p) => list.append(el("li", {}, p)));
    item.append(head, el("div", { class: "job-body" }, el("div", {}, list)));
    $("#experience").append(item);
  });

  $("#education").append(
    el("p", { class: "edu-school" }, education.school),
    el("p", { class: "edu-degree" }, education.degree),
    el("p", { class: "edu-meta" }, `${education.years} · ${education.detail.split(" · ")[0]}`),
    el("span", { class: "cgpa" }, education.detail.split(" · ")[1]));

  for (const p of projects) {
    const list = el("ul");
    p.points.forEach((pt) => list.append(el("li", {}, pt)));
    const tags = el("div", { class: "tags" });
    p.stack.forEach((s) => tags.append(el("span", { class: "tag" }, s)));
    $("#projects").append(el("a", { class: "project", href: p.repo, target: "_blank", rel: "noopener" },
      el("div", { class: "project-top" }, el("h3", {}, p.name), el("span", { class: "arrow", html: ICONS.arrow })),
      el("p", {}, p.blurb), list, tags));
  }

  for (const [group, items] of Object.entries(skills)) {
    const chips = el("div", { class: "chips" });
    items.forEach((s) => chips.append(el("span", { class: "chip" }, s)));
    $("#skills").append(el("div", { class: "skill-row" }, el("h4", {}, group), chips));
  }

  for (const a of achievements) {
    $("#achievements").append(el("li", {}, el("span", { class: "ico", html: ICONS.star }), el("span", {}, a)));
  }
}

/* ---------- GitHub (via /api/github) ---------- */
async function loadGitHub() {
  try {
    const res = await fetch("/api/github");
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    $("#gh-total").textContent = `${data.total} contributions in the last year · ${data.publicRepos} public repos`;

    const graph = $("#gh-graph");
    // Pad the first week so columns line up with weekdays (Sun = row 0)
    const firstDay = data.days.length ? new Date(data.days[0].date + "T00:00:00").getDay() : 0;
    for (let i = 0; i < firstDay; i++) graph.append(el("div", { class: "cell empty" }));
    for (const d of data.days) {
      graph.append(el("div", { class: "cell", "data-l": String(d.level), title: `${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}` }));
    }

    for (const r of data.repos) {
      $("#gh-repos").append(el("a", { class: "repo", href: r.url, target: "_blank", rel: "noopener" },
        el("b", {}, r.name), el("span", {}, [r.language, r.stars ? `★ ${r.stars}` : null].filter(Boolean).join(" · ") || "repo")));
    }
  } catch {
    $("#gh-total").textContent = "Couldn't load GitHub activity right now.";
  }
}

/* ---------- Ask (via /api/ask) ---------- */
const history = [];
const SUGGESTIONS = [
  "What has Sampada built with LLMs?",
  "What did she do at Quest Global for Mastercard?",
  "Tell me about the Post-Mortem Intelligence project",
  "Is she a fit for a data science internship?",
];

function addMsg(role, text, extra = "") {
  $(".chat-empty")?.remove();
  const node = el("div", { class: `msg ${role} ${extra}`.trim() }, text);
  $("#chat").append(node);
  $("#chat").scrollTop = $("#chat").scrollHeight;
  return node;
}

async function ask(question) {
  question = question.trim();
  if (!question) return;
  const input = $("#ask-input"), btn = $("#ask-form button");
  input.value = "";
  input.disabled = btn.disabled = true;
  addMsg("user", question);
  const reply = addMsg("bot", "", "typing");
  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history: history.slice(-6) }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Something went wrong.");
    reply.textContent = data.answer;
    history.push({ role: "user", content: question }, { role: "assistant", content: data.answer });
  } catch (err) {
    reply.textContent = err.message;
    reply.classList.add("error");
  } finally {
    reply.classList.remove("typing");
    input.disabled = btn.disabled = false;
    input.focus();
  }
}

function setupAsk() {
  $("#chat").append(el("p", { class: "chat-empty" }, "Pick a question or type your own."));
  for (const s of SUGGESTIONS) {
    const b = el("button", { type: "button" }, s);
    b.addEventListener("click", () => ask(s));
    $("#suggestions").append(b);
  }
  $("#ask-form").addEventListener("submit", (e) => { e.preventDefault(); ask($("#ask-input").value); });
}

/* ---------- Routing, theme, shortcuts ---------- */
function route() {
  const page = location.hash === "#/ask" ? "ask" : "home";
  $("#home-view").hidden = page !== "home";
  $("#ask-view").hidden = page !== "ask";
  document.querySelectorAll("[data-route]").forEach((a) => a.classList.toggle("active", a.dataset.route === page));
  if (page === "ask") setTimeout(() => $("#ask-input").focus(), 0);
  window.scrollTo({ top: 0 });
}

function currentTheme() {
  return document.documentElement.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}
function toggleTheme() {
  const next = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
}

document.addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "t" || e.key === "T") toggleTheme();
  if (e.key === "h") location.hash = "#/";
  if (e.key === "a") location.hash = "#/ask";
});

/* ---------- Hero animation: drifting network of nodes ---------- */
function heroCanvas() {
  const canvas = $("#hero-canvas");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, nodes;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((w * h) / 9000);
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.6,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    const glow = ctx.createRadialGradient(w * 0.8, h * 0.3, 0, w * 0.8, h * 0.3, w * 0.6);
    glow.addColorStop(0, "rgba(245,165,36,0.28)");
    glow.addColorStop(1, "rgba(245,165,36,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          ctx.strokeStyle = `rgba(245,190,100,${0.22 * (1 - d / 120)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    for (const n of nodes) {
      ctx.fillStyle = "rgba(255,214,150,0.85)";
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  resize();
  addEventListener("resize", resize);
  frame();
}

renderHome();
setupAsk();
route();
addEventListener("hashchange", route);
$("#theme-btn").addEventListener("click", toggleTheme);
heroCanvas();
loadGitHub();
