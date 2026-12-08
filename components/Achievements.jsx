import { profile, hackathons, certificates } from "@/data/profile";
import { cfTier, ccTier } from "@/lib/ratings";
import { getStats } from "@/lib/stats";

function Group({ title, items }) {
  return (
    <section>
      <h3>{title}</h3>
      <ul>
        {items.map((a) => (
          <li key={a.title + a.detail}>
            <a href={a.href} target="_blank" rel="noreferrer">
              <b>{a.title}</b>
              <span>{a.detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Contest numbers are fetched hourly. Peaks and solved counts only go up, so if a
// platform can't be reached its last saved number is still true, shown with a "+".
export default async function Achievements() {
  const { codeforces: cf, codechef: cc, leetcode: lc } = await getStats();
  const n = (value, s) => `${value}${s.live ? "" : "+"}`;
  const contests = [
    { title: `Codeforces ${cfTier(cf.maxRating)}`, detail: `Peak rating ${n(cf.maxRating, cf)}`, href: profile.links.codeforces },
    { title: `CodeChef ${ccTier(cc.maxRating)}-star`, detail: `Peak rating ${n(cc.maxRating, cc)}`, href: profile.links.codechef },
    { title: "LeetCode", detail: `${n(lc.solved, lc)} problems solved`, href: profile.links.leetcode },
  ];
  return (
    <section id="achievements" className="frame works">
      <h2 className="heading">Achievements</h2>
      <div className="wins">
        <Group title="Hackathons" items={hackathons} />
        <Group title="Competitive programming" items={contests} />
        <Group title="Certificates" items={certificates} />
      </div>
    </section>
  );
}
