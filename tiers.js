/*
  Edit tier names, score values, or ratio thresholds here.
  Each threshold is the minimum bodyweight ratio required for that tier.
*/
const TIER_THRESHOLDS = [
  { name: "Unranked", minRatio: 0, score: 10 },
  { name: "Bronze I", minRatio: 0.35, score: 20 },
  { name: "Bronze II", minRatio: 0.5, score: 30 },
  { name: "Bronze III", minRatio: 0.65, score: 40 },
  { name: "Silver I", minRatio: 0.8, score: 52 },
  { name: "Silver II", minRatio: 0.95, score: 64 },
  { name: "Silver III", minRatio: 1.1, score: 76 },
  { name: "Gold I", minRatio: 1.25, score: 88 },
  { name: "Gold II", minRatio: 1.4, score: 100 },
  { name: "Gold III", minRatio: 1.6, score: 115 },
  { name: "Platinum I", minRatio: 1.85, score: 132 },
  { name: "Platinum II", minRatio: 2.1, score: 150 },
  { name: "Legend", minRatio: 2.4, score: 175 }
];
