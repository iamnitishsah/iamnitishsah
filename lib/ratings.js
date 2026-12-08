// Rating tiers on each platform, highest first.
const CF_TIERS = [
  [3000, "Legendary Grandmaster"],
  [2600, "International Grandmaster"],
  [2400, "Grandmaster"],
  [2300, "International Master"],
  [2100, "Master"],
  [1900, "Candidate Master"],
  [1600, "Expert"],
  [1400, "Specialist"],
  [1200, "Pupil"],
  [-Infinity, "Newbie"],
];
const CC_STARS = [[2500, 7], [2200, 6], [2000, 5], [1800, 4], [1600, 3], [1400, 2], [-Infinity, 1]];

const tier = (table, rating) => table.find(([min]) => rating >= min)[1];
export const cfTier = (rating) => tier(CF_TIERS, rating);
export const ccTier = (rating) => tier(CC_STARS, rating);
