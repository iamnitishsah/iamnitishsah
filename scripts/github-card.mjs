// Draws the GitHub activity card in the README from GitHub's own API.
// Run daily by .github/workflows/github-card.yml. To run it by hand:
//   GITHUB_TOKEN=$(gh auth token) node scripts/github-card.mjs
// Any failure exits before the file is written, so the last good card stays in place.

import { writeFile } from "node:fs/promises";

const LOGIN = "iamnitishsah";
const OUT = new URL("../assets/github-stats.svg", import.meta.url);

const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error("GITHUB_TOKEN is not set");

async function query(text, variables = {}) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "github-card" },
    body: JSON.stringify({ query: text, variables: { login: LOGIN, ...variables } }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
  const { data, errors } = await res.json();
  if (errors) throw new Error(`GitHub API: ${errors.map((e) => e.message).join("; ")}`);
  return data;
}

// Everything is limited to public work, whichever token is used.
async function getStars() {
  let stars = 0;
  let after = null;
  do {
    const { user } = await query(
      `query($login: String!, $after: String) {
        user(login: $login) {
          repositories(first: 100, after: $after, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
            pageInfo { hasNextPage endCursor }
            nodes { stargazerCount }
          }
        }
      }`,
      { after },
    );
    const { nodes, pageInfo } = user.repositories;
    if (!nodes.length) throw new Error("No public repositories returned");
    for (const repo of nodes) stars += repo.stargazerCount;
    after = pageInfo.hasNextPage ? pageInfo.endCursor : null;
  } while (after);
  return stars;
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

// Colours match app/globals.css.
const W = 400;
const H = 220;
const PAD = 24;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function draw(stats) {
  const body = stats
    .map(({ label, value }, i) => {
      const x = PAD + (i % 2) * 184;
      const y = 92 + Math.floor(i / 2) * 76;
      return `<text class="value" x="${x}" y="${y}">${value.toLocaleString("en-US")}</text>
<text class="muted" x="${x}" y="${y + 20}">${esc(label)}</text>`;
    })
    .join("\n");
  const desc = stats.map((s) => `${s.label}: ${s.value}`).join(", ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
<title id="t">GitHub activity</title>
<desc id="d">${esc(desc)}</desc>
<style>
text { font-family: Archivo, system-ui, -apple-system, "Segoe UI", "Helvetica Neue", Arial, sans-serif; fill: #ecede9 }
.title { font-size: 16px; font-weight: 700 }
.value { font-size: 30px; font-weight: 700 }
.muted { font-size: 12px; fill: #a9adac }
</style>
<rect width="${W}" height="${H}" rx="6" fill="#17181a"/>
<text class="title" x="${PAD}" y="36">GitHub activity</text>
<text class="muted" x="${W - PAD}" y="36" text-anchor="end">Public work</text>
${body}
</svg>
`;
}

const [stars, activity] = await Promise.all([getStars(), getActivity()]);
const stats = [
  { label: "Commits, all time", value: activity.commits },
  { label: "Contributions, past year", value: activity.lastYear },
  { label: "Pull requests", value: activity.pullRequests },
  { label: "Stars earned", value: stars },
];

await writeFile(OUT, draw(stats));
console.log(stats);
