// Draws the two GitHub cards in the README from GitHub's own API.
// Run daily by .github/workflows/github-cards.yml. To run it by hand:
//   GITHUB_TOKEN=$(gh auth token) node scripts/github-cards.mjs
// Any failure exits before a file is written, so the last good cards stay in place.

import { writeFile } from "node:fs/promises";

const LOGIN = "iamnitishsah";
const OUT = new URL("../assets/", import.meta.url);
const TOP = 5;
// Notebook files are mostly saved output, so their size says little about code written.
const SKIP_LANGUAGES = new Set(["Jupyter Notebook"]);

const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error("GITHUB_TOKEN is not set");

async function query(text, variables = {}) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "github-cards" },
    body: JSON.stringify({ query: text, variables: { login: LOGIN, ...variables } }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
  const { data, errors } = await res.json();
  if (errors) throw new Error(`GitHub API: ${errors.map((e) => e.message).join("; ")}`);
  return data;
}

// Everything is limited to public work, whichever token is used.
async function getRepos() {
  const repos = [];
  let after = null;
  do {
    const { user } = await query(
      `query($login: String!, $after: String) {
        user(login: $login) {
          repositories(first: 100, after: $after, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
            pageInfo { hasNextPage endCursor }
            nodes {
              stargazerCount
              languages(first: 50) { edges { size node { name } } }
            }
          }
        }
      }`,
      { after },
    );
    const { nodes, pageInfo } = user.repositories;
    repos.push(...nodes);
    after = pageInfo.hasNextPage ? pageInfo.endCursor : null;
  } while (after);
  if (!repos.length) throw new Error("No public repositories returned");
  return repos;
}

async function getActivity() {
  const { user, search } = await query(
    `query($login: String!, $prs: String!) {
      user(login: $login) {
        contributionsCollection { contributionYears contributionCalendar { totalContributions } }
      }
      search(type: ISSUE, query: $prs) { issueCount }
    }`,
    { prs: `is:pr is:public author:${LOGIN}` },
  );
  const { contributionYears, contributionCalendar } = user.contributionsCollection;

  let commits = 0;
  for (const year of contributionYears) {
    const data = await query(
      `query($login: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $login) {
          contributionsCollection(from: $from, to: $to) {
            commitContributionsByRepository(maxRepositories: 100) {
              repository { isPrivate }
              contributions { totalCount }
            }
          }
        }
      }`,
      { from: `${year}-01-01T00:00:00Z`, to: `${year}-12-31T23:59:59Z` },
    );
    for (const r of data.user.contributionsCollection.commitContributionsByRepository) {
      if (!r.repository.isPrivate) commits += r.contributions.totalCount;
    }
  }
  return { commits, lastYear: contributionCalendar.totalContributions, pullRequests: search.issueCount };
}

function topLanguages(repos) {
  const sizes = new Map();
  for (const { languages } of repos) {
    for (const { size, node } of languages.edges) {
      if (!SKIP_LANGUAGES.has(node.name)) sizes.set(node.name, (sizes.get(node.name) ?? 0) + size);
    }
  }
  const total = [...sizes.values()].reduce((a, b) => a + b, 0);
  if (!total) throw new Error("No language data returned");
  return [...sizes]
    .sort((a, b) => b[1] - a[1])
    .slice(0, TOP)
    .map(([name, size]) => ({ name, share: (size / total) * 100 }));
}

// Colours match app/globals.css.
const W = 400;
const H = 220;
const PAD = 24;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const card = (title, note, desc, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title>
<desc id="d">${esc(desc)}</desc>
<style>
text { font-family: Archivo, system-ui, -apple-system, "Segoe UI", "Helvetica Neue", Arial, sans-serif; fill: #ecede9 }
.title { font-size: 16px; font-weight: 700 }
.value { font-size: 30px; font-weight: 700 }
.label { font-size: 13px }
.muted { font-size: 12px; fill: #a9adac }
.bar { fill: #ff8660 }
</style>
<rect width="${W}" height="${H}" rx="6" fill="#17181a"/>
<text class="title" x="${PAD}" y="36">${esc(title)}</text>
<text class="muted" x="${W - PAD}" y="36" text-anchor="end">${esc(note)}</text>
${body}
</svg>
`;

function statsCard(stats) {
  const body = stats
    .map(({ label, value }, i) => {
      const x = PAD + (i % 2) * 184;
      const y = 92 + Math.floor(i / 2) * 76;
      return `<text class="value" x="${x}" y="${y}">${value.toLocaleString("en-US")}</text>
<text class="muted" x="${x}" y="${y + 20}">${esc(label)}</text>`;
    })
    .join("\n");
  return card("GitHub activity", "Public work", stats.map((s) => `${s.label}: ${s.value}`).join(", "), body);
}

function languagesCard(languages) {
  const x = 124;
  const maxWidth = W - PAD - 52 - x;
  const body = languages
    .map(({ name, share }, i) => {
      const y = 62 + i * 29;
      const w = Math.max(4, (share / languages[0].share) * maxWidth);
      const r = Math.min(4, w / 2);
      const path = `M${x} ${y}h${(w - r).toFixed(1)}a${r} ${r} 0 0 1 ${r} ${r}v${12 - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${(w - r).toFixed(1)}z`;
      return `<text class="label" x="${PAD}" y="${y + 11}">${esc(name)}</text>
<path class="bar" d="${path}"/>
<text class="label" x="${(x + w + 8).toFixed(1)}" y="${y + 11}">${share.toFixed(1)}%</text>`;
    })
    .join("\n");
  const desc = languages.map((l) => `${l.name} ${l.share.toFixed(1)}%`).join(", ");
  return card("Top languages", "By code size, without notebooks", desc, body);
}

const [repos, activity] = await Promise.all([getRepos(), getActivity()]);
const stats = [
  { label: "Commits, all time", value: activity.commits },
  { label: "Contributions, past year", value: activity.lastYear },
  { label: "Pull requests", value: activity.pullRequests },
  { label: "Stars earned", value: repos.reduce((n, r) => n + r.stargazerCount, 0) },
];
const languages = topLanguages(repos);

const files = { "github-stats.svg": statsCard(stats), "top-languages.svg": languagesCard(languages) };
for (const [name, svg] of Object.entries(files)) await writeFile(new URL(name, OUT), svg);
console.log(stats, languages);
