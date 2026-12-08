import {
  profile, experience, projects, skills, stack, howIWork, education, achievements, certifications, languages,
} from "/data.js";

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k === "style") node.style.cssText = v;
    else node.setAttribute(k, v);
  }
  for (const c of children) if (c != null) node.append(c);
  return node;
};
const SVGNS = "http://www.w3.org/2000/svg";
const svg = (tag, attrs = {}) => {
  const node = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const ICONS = {
  linkedin: '<svg viewBox="0 0 24 24"><path class="fill" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z"/></svg>',
  github: '<svg viewBox="0 0 24 24"><path class="fill" d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
  leetcode: '<svg viewBox="0 0 24 24"><path d="M14 4 6.5 11.5a2 2 0 0 0 0 2.8L14 21.5M8 12.9h11M17 7l-3-3"/></svg>',
  email: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  resume: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
};

// Simple white line illustrations for the project covers
const COVERS = {
  LockSmith: '<svg viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><rect x="45" y="88" width="110" height="86" rx="16"/><path d="M70 88V64a30 30 0 0 1 60 0v24"/><circle cx="100" cy="124" r="10"/><path d="M100 134v16"/><path d="m150 40 14-14M162 58h18M140 22V6" stroke-width="5"/></svg>',
  "Post-Mortem Intelligence": '<svg viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M24 30v146h156"/><path d="M40 140l28-22 24 14 26-30 16 10 30-70"/><circle cx="164" cy="42" r="14" stroke-dasharray="6 8"/><path d="M56 160h0M88 160h0M120 160h0M152 160h0" stroke-width="10"/></svg>',
  "Uber Surge Pricing": '<svg viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M30 132l14-40a14 14 0 0 1 13-9h86a14 14 0 0 1 13 9l14 40v26H30z"/><circle cx="62" cy="158" r="14"/><circle cx="138" cy="158" r="14"/><path d="M30 132h140"/><path d="M100 60V18M84 34l16-16 16 16"/></svg>',
  "Nistula Guest Message Handler": '<svg viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M28 40h96a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12H66l-24 20v-20H28a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12z"/><path d="M150 84h22a12 12 0 0 1 12 12v40a12 12 0 0 1-12 12h-8v18l-22-18h-48a12 12 0 0 1-12-12v-12"/><path d="M44 72h60M44 88h36"/></svg>',
};

const GROUP_COLORS = {
  LLM: "#ffc9b5", Agents: "#ffe58a", Quality: "#a8e0c4", ML: "#c9e7ff", Testing: "#e2d4ff",
  MLOps: "#ffd9a0", Monitoring: "#f9c5d8", Data: "#d5ecc2", Viz: "#c9f0f0",
};

/* ================= Hero ================= */
function renderHero() {
  const [first, ...rest] = profile.headline.split(", ");
  $("#headline").innerHTML = rest.length ? `${first},<br><em>${rest.join(", ")}</em>` : first;
  $("#tagline").textContent = profile.tagline;
  $("#status").textContent = profile.status;

  const labels = { linkedin: "LinkedIn", github: "GitHub", leetcode: "LeetCode", email: "Email", resume: "Resume" };
  for (const [key, url] of Object.entries(profile.links)) {
    if (key === "resume") continue;
    const external = !url.startsWith("mailto:");
    $("#socials").append(el("a", {
      href: url, "aria-label": labels[key], title: labels[key],
      ...(external ? { target: "_blank", rel: "noopener" } : {}), html: ICONS[key],
    }));
  }

  // Stars for the night sky
  const stars = $("#stars");
  for (let i = 0; i < 60; i++) {
    const c = svg("circle", { cx: Math.random() * 1440, cy: Math.random() * 260, r: Math.random() * 1.8 + .5 });
    c.style.animationDelay = `${Math.random() * 3}s`;
    stars.append(c);
  }

  // Pins along the trail, oldest first
  const stops = [
    { x: 140, y: 498, code: "DYP", label: "D.Y. Patil", sub: "2023 · start", color: "#f2b134" },
    ...[...experience].reverse().map((job, i) => ({
      x: [420, 720, 1000][i] ?? 1000, y: [412, 384, 362][i] ?? 362,
      code: job.code, label: job.company, sub: job.start, color: job.color,
    })),
    { x: 1320, y: 302, code: "NXT", label: "Your team?", sub: "2027 →", color: "#2a9d6f" },
  ];
  const pins = $("#pins");
  for (const s of stops) {
    const w = Math.max(s.label.length, s.sub.length) * 8.6 + 28;
    const a = svg("a", { href: `#pass-${s.code}`, class: "pin", "aria-label": `${s.label}, ${s.sub}` });
    a.style.setProperty("--pc", s.color);
    const g = svg("g", { transform: `translate(${s.x} ${s.y})` });
    const bob = svg("g", { class: "bob" });
    bob.style.animationDelay = `${Math.random() * 2}s`;
    bob.append(
      svg("path", { class: "pin-body", d: "M0 0 C -6 -10 -16 -18 -16 -30 A16 16 0 1 1 16 -30 C 16 -18 6 -10 0 0Z" }),
      svg("circle", { class: "pin-dot", cx: 0, cy: -30, r: 6 }),
    );
    const label = svg("g", { class: "pin-label", transform: `translate(${-w / 2} -104)` });
    const t1 = svg("text", { x: 14, y: 22 }); t1.textContent = s.label;
    const t2 = svg("text", { x: 14, y: 40, class: "sub" }); t2.textContent = s.sub;
    label.append(svg("rect", { width: w, height: 52, rx: 12 }), t1, t2);
    g.append(label, bob);
    a.append(g);
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById(`pass-${s.code}`);
      target?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      const d = target?.querySelector("details");
      if (d) d.open = true;
    });
    pins.append(a);
  }
  if (reduceMotion) $("#scene").pauseAnimations?.();
}

/* ================= Journey ================= */
function renderJourney() {
  const legs = [
    {
      code: "DYP", from: "PUN", airline: "D.Y. Patil College of Engineering", color: "#f2b134",
      fields: [["Class", "B.E. AI & Data Science"], ["Dates", education.years], ["Score", "CGPA 8.6"]],
      metric: ["Where it began", "SPPU · Pune"],
      points: [education.degree, education.detail, education.extra],
    },
  ];
  const chrono = [...experience].reverse();
  chrono.forEach((job, i) => legs.push({
    code: job.code, from: i === 0 ? "DYP" : chrono[i - 1].code, airline: job.company, color: job.color,
    fields: [["Class", job.title], ["Dates", `${job.start} – ${job.end}`], ...(job.note ? [["Gate", job.note]] : [])],
    metric: job.metric, points: job.points,
  }));

  for (const leg of legs) {
    const details = el("details", {}, el("summary", {}, "What I did"));
    const ul = el("ul");
    leg.points.forEach((p) => ul.append(el("li", {}, p)));
    details.append(ul);
    const fields = el("div", { class: "fields" },
      el("div", { class: "field" }, el("span", {}, "Passenger"), el("b", {}, "Sampada W.")),
      ...leg.fields.map(([k, v]) => el("div", { class: "field" }, el("span", {}, k), el("b", {}, v))));
    const pass = el("article", { class: "pass" },
      el("div", { class: "pass-main" },
        el("div", { class: "pass-top" }, el("span", { class: "airline" }, leg.airline), el("span", {}, "Boarding pass")),
        el("div", { class: "route" }, el("span", { class: "code" }, leg.from), el("span", { class: "path" }), el("span", { class: "code" }, leg.code)),
        fields, details),
      el("div", { class: "stub" },
        el("div", { class: "metric" }, el("b", {}, leg.metric[0]), el("span", {}, leg.metric[1])),
        el("div", { class: "barcode", "aria-hidden": "true" })));
    const li = el("li", { class: "pass-wrap reveal", id: `pass-${leg.code}`, style: `--pc:${leg.color}` }, pass);
    $("#passes").append(li);
  }

  // The next leg is still open
  const last = legs[legs.length - 1].code;
  $("#passes").append(el("li", { class: "pass-wrap reveal", id: "pass-NXT", style: "--pc:#2a9d6f" },
    el("article", { class: "pass next" },
      el("div", { class: "pass-main" },
        el("div", { class: "pass-top" }, el("span", { class: "airline" }, "Next stop"), el("span", {}, "Now boarding")),
        el("div", { class: "route" }, el("span", { class: "code" }, last), el("span", { class: "path" }), el("span", { class: "code" }, "???")),
        el("p", { class: "muted" }, "Graduating in 2027 and looking for a team building LLM products that need to be right, not just impressive."),
        el("div", { class: "hero-actions", style: "justify-content:flex-start;margin-top:14px" },
          el("a", { class: "btn primary", href: profile.links.email }, "Hold my seat"))),
      el("div", { class: "stub" },
        el("div", { class: "metric" }, el("b", {}, "2027"), el("span", {}, "open to AI/ML roles")),
        el("div", { class: "barcode", "aria-hidden": "true" })))));
}

/* ================= Work deck ================= */
function renderWork() {
  const cards = projects.map((p, i) => {
    const ul = el("ul");
    p.points.forEach((pt) => ul.append(el("li", {}, pt)));
    const tags = el("div", { class: "tags" });
    p.stack.forEach((s) => tags.append(el("span", { class: "tag" }, s)));
    const stats = el("div", { class: "wstats" });
    p.stats.forEach(([b, s]) => stats.append(el("div", { class: "wstat" }, el("b", {}, b), el("span", {}, s))));
    return el("article", { class: "wcard", style: `--wc:${p.color}`, "aria-roledescription": "slide", "aria-label": `${i + 1} of ${projects.length}: ${p.name}` },
      el("div", { class: "cover", html: COVERS[p.name] || "" }, el("span", { class: "num" }, String(i + 1).padStart(2, "0"))),
      el("div", { class: "wbody" },
        el("h3", {}, p.name), el("p", {}, p.blurb), stats, ul,
        el("div", { class: "wfoot" }, tags, el("a", { class: "btn", href: p.repo, target: "_blank", rel: "noopener" }, "Code ↗"))));
  });
  $("#deck-cards").append(...cards);

  let index = 0;
  const layout = () => {
    cards.forEach((c, i) => {
      const pos = (i - index + cards.length) % cards.length;
      c.dataset.pos = pos < 3 ? String(pos) : "hidden";
      c.setAttribute("aria-hidden", String(pos !== 0));
      c.querySelectorAll("a").forEach((a) => (a.tabIndex = pos === 0 ? 0 : -1));
    });
    $("#counter").textContent = `${index + 1} / ${cards.length}`;
  };
  const go = (dir) => {
    const top = cards[index];
    if (dir > 0 && !reduceMotion) {
      top.classList.add("fly");
      setTimeout(() => top.classList.remove("fly"), 450);
    }
    index = (index + dir + cards.length) % cards.length;
    layout();
  };
  $("#prev").addEventListener("click", () => go(-1));
  $("#next").addEventListener("click", () => go(1));
  $("#deck").addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  });
  // Swipe on touch screens
  let x0 = null;
  $("#deck-cards").addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  $("#deck-cards").addEventListener("touchend", (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    x0 = null;
  });
  layout();
}

/* ================= How I work + Stack ================= */
function renderHowAndStack() {
  for (const s of howIWork) $("#steps").append(el("li", { class: "step reveal" }, el("h3", {}, s.title), el("p", {}, s.text)));

  for (const t of stack) {
    const tile = el("button", { type: "button", class: "tile reveal", "aria-label": `${t.name}: ${t.used}` },
      el("span", { class: "tile-inner" },
        el("span", { class: "face" },
          el("span", { class: "glyph", style: `background:${GROUP_COLORS[t.group] || "#eee"}` }, t.name.slice(0, 2)),
          el("span", {}, el("span", { class: "grp" }, t.group), el("br"), el("span", { class: "nm" }, t.name))),
        el("span", { class: "face back" }, t.used)));
    tile.addEventListener("click", () => tile.classList.toggle("flipped"));
    $("#stack-grid").append(tile);
  }

  for (const [group, items] of Object.entries(skills)) {
    const chips = el("div", { class: "chips" });
    items.forEach((s) => chips.append(el("span", { class: "chip" }, s)));
    $("#skills").append(el("div", { class: "skill-row" }, el("h4", {}, group), chips));
  }
}

/* ================= About ================= */
function renderAbout() {
  const img = $("#avatar");
  img.addEventListener("error", () => { img.src = profile.avatarFallback; }, { once: true });
  img.src = profile.avatar;
  $("#summary").textContent = profile.summary;
  $("#education").append(
    el("b", {}, education.school),
    el("span", {}, `${education.degree} · ${education.years}`), el("br"),
    el("span", {}, `${education.detail} · ${education.extra}`));

  const rot = ["-3deg", "2deg", "-1deg", "3deg", "-2deg"];
  achievements.forEach((a, i) => $("#board").append(el("div", { class: "note reveal", style: `--r:${rot[i % rot.length]}` }, el("small", {}, "Win"), a)));
  for (const l of languages) {
    $("#board").append(el("div", { class: "note jp reveal", style: "--r:2deg" }, el("small", {}, "Learning"), "日本語 ✿ ", l));
  }
  for (const c of certifications) {
    $("#stamps").append(el("div", { class: "stamp reveal" },
      el("span", { class: "seal", "aria-hidden": "true" }, c.date.replace(" ", "\n")),
      el("div", {}, el("b", {}, c.name), el("span", {}, c.by))));
  }
}

/* ================= GitHub (via /api/github) ================= */
async function loadGitHub() {
  $("#gh-link").href = profile.links.github;
  try {
    const res = await fetch("/api/github");
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    $("#gh-total").textContent = `${data.total} contributions in the last year · ${data.publicRepos} public repos`;
    const graph = $("#gh-graph");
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

/* ================= Ask (via /api/ask) ================= */
const history = [];
const SUGGESTIONS = [
  "What has Sampada built with LLMs?",
  "What did she do at Quest Global for Mastercard?",
  "How does LockSmith check the agent's fixes?",
  "Is she a fit for an AI engineer role?",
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
  $("#chat").append(el("p", { class: "chat-empty" }, "pick a question, or type your own ↓"));
  for (const s of SUGGESTIONS) {
    const b = el("button", { type: "button" }, s);
    b.addEventListener("click", () => ask(s));
    $("#suggestions").append(b);
  }
  $("#ask-form").addEventListener("submit", (e) => { e.preventDefault(); ask($("#ask-input").value); });
}

/* ================= Theme ================= */
function currentTheme() {
  return document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}
function syncThemeLabel() {
  const night = currentTheme() === "dark";
  $("#theme-label").textContent = night ? "Night" : "Day";
  $("#theme-btn").setAttribute("aria-pressed", String(night));
}
function toggleTheme() {
  document.documentElement.dataset.theme = currentTheme() === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", document.documentElement.dataset.theme); } catch {}
  syncThemeLabel();
}

/* ================= Scroll effects ================= */
function setupScroll() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { threshold: .05 });
  $$(".reveal").forEach((n) => io.observe(n));

  const sections = $$("main section[id], footer[id]");
  const links = $$(".nav-links a[href^='#']");
  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - innerHeight;
    $("#progress-bar").style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;

    const j = $(".journey").getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .6 - j.top) / j.height));
    $("#journey-fill").style.height = `${p * 100}%`;

    let current = "";
    for (const s of sections) if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id;
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ================= Tour ================= */
function setupTour() {
  const btn = $("#tour-btn");
  const stops = ["journey", "work", "how", "stack", "about", "ask", "hello"];
  let timer = null;
  const stop = () => {
    clearTimeout(timer); timer = null; btn.textContent = "Take a tour ✈";
    removeEventListener("wheel", stop); removeEventListener("touchstart", stop); removeEventListener("keydown", stop);
  };
  const visit = (i) => {
    if (i >= stops.length) return stop();
    document.getElementById(stops[i]).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    timer = setTimeout(() => visit(i + 1), 2800);
  };
  btn.addEventListener("click", () => {
    if (timer) return stop();
    btn.textContent = "Stop tour ✕";
    visit(0);
    setTimeout(() => {
      addEventListener("wheel", stop, { passive: true }); addEventListener("touchstart", stop, { passive: true }); addEventListener("keydown", stop);
    }, 300);
  });
}

/* ================= Keyboard shortcuts ================= */
const SHORTCUTS = [
  ["T", "day / night", () => toggleTheme()],
  ["E", "email", () => { location.href = profile.links.email; }],
  ["L", "LinkedIn", () => open(profile.links.linkedin, "_blank", "noopener")],
  ["G", "GitHub", () => open(profile.links.github, "_blank", "noopener")],
  ["R", "resume", () => open(profile.links.resume, "_blank", "noopener")],
  ["A", "ask my AI", () => { $("#ask").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); setTimeout(() => $("#ask-input").focus({ preventScroll: true }), 500); }],
];
function setupKeys() {
  for (const [k, label] of SHORTCUTS) {
    const span = el("span", {}, el("kbd", {}, k), label);
    $("#keys").append(span);
  }
  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select") || e.metaKey || e.ctrlKey || e.altKey) return;
    const hit = SHORTCUTS.find(([k]) => k === e.key.toUpperCase());
    if (hit) { e.preventDefault(); hit[2](); }
  });
}

/* ================= Boot ================= */
$("#year").textContent = new Date().getFullYear();
$("#talk-link").href = profile.links.email;
renderHero();
renderJourney();
renderWork();
renderHowAndStack();
renderAbout();
setupAsk();
setupScroll();
setupTour();
setupKeys();
syncThemeLabel();
$("#theme-btn").addEventListener("click", toggleTheme);
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncThemeLabel);
loadGitHub();
