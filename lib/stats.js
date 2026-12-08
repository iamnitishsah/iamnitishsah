import { profile } from "@/data/profile";
import { snapshot } from "@/data/snapshot";

// Peak ratings and solved counts for the achievements section, cached for an hour.
// Each platform is fetched on its own; if one fails, its snapshot is used instead.

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

async function get(url, init = {}) {
  const res = await fetch(url, { ...init, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

async function codeforces(handle) {
  const { result } = await (await get(`https://codeforces.com/api/user.info?handles=${handle}`)).json();
  return { maxRating: result[0].maxRating };
}

// CodeChef has no public API, so this reads the profile page.
async function codechef(handle) {
  const html = await (await get(`https://www.codechef.com/users/${handle}`, { headers: { "User-Agent": UA } })).text();
  return { maxRating: Number(html.match(/Highest Rating\s*(\d+)/i)?.[1]) };
}

async function leetcode(username) {
  const res = await get("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: `https://leetcode.com/u/${username}/`,
      Origin: "https://leetcode.com",
      "User-Agent": UA,
    },
    body: JSON.stringify({
      query: "query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}}}}",
      variables: { u: username },
    }),
  });
  const { data } = await res.json();
  return { solved: data.matchedUser.submitStatsGlobal.acSubmissionNum.find((d) => d.difficulty === "All").count };
}

export async function getStats() {
  const h = profile.handles;
  const jobs = { codeforces: codeforces(h.codeforces), codechef: codechef(h.codechef), leetcode: leetcode(h.leetcode) };
  const settled = await Promise.allSettled(Object.values(jobs));
  const out = {};
  Object.keys(jobs).forEach((key, i) => {
    const r = settled[i];
    const ok = r.status === "fulfilled" && Object.values(r.value).every((v) => v > 0);
    out[key] = ok ? { ...r.value, live: true } : { ...snapshot[key], live: false };
  });
  return out;
}
