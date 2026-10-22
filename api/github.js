// GET /api/github — contribution calendar + top repos for the profile's GitHub user.
// Uses the GraphQL API when GITHUB_TOKEN is set (exact data), otherwise a public
// contributions mirror. Results are cached in memory for an hour.
import { profile } from "../public/data.js";

const USER = profile.githubUser;
const TTL_MS = 60 * 60 * 1000;
let cache = { at: 0, data: null };

async function getJSON(url, init) {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

async function contributionsViaGraphQL(token) {
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
    totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
  const json = await getJSON("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio" },
    body: JSON.stringify({ query, variables: { login: USER } }),
  });
  const cal = json.data.user.contributionsCollection.contributionCalendar;
  const levels = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
  return {
    total: cal.totalContributions,
    days: cal.weeks.flatMap((w) => w.contributionDays).map((d) => ({
      date: d.date, count: d.contributionCount, level: levels[d.contributionLevel] ?? 0,
    })),
  };
}

async function contributionsViaMirror() {
  const json = await getJSON(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
  return { total: json.total.lastYear, days: json.contributions };
}

async function load() {
  const token = process.env.GITHUB_TOKEN;
  const headers = { "User-Agent": "portfolio", Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };

  const [contrib, user, repos] = await Promise.all([
    token ? contributionsViaGraphQL(token) : contributionsViaMirror(),
    getJSON(`https://api.github.com/users/${USER}`, { headers }),
    getJSON(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, { headers }),
  ]);

  const topRepos = repos
    .filter((r) => !r.fork && r.name !== USER)
    .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 8)
    .map((r) => ({ name: r.name, url: r.html_url, language: r.language, stars: r.stargazers_count }));

  return { ...contrib, publicRepos: user.public_repos, repos: topRepos };
}

export default async function handler(req, res) {
  try {
    if (!cache.data || Date.now() - cache.at > TTL_MS) cache = { at: Date.now(), data: await load() };
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json(cache.data);
  } catch (err) {
    console.error("github:", err.message);
    if (cache.data) return res.status(200).json(cache.data);
    res.status(502).json({ error: "Could not reach GitHub" });
  }
}
