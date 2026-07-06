/*
  Edit tier names, score values, or ratio thresholds here.
  Each muscle group has its own table so balancing can be tuned independently.
  minRatio is the minimum bodyweight ratio required for that tier.
*/

const CHEST_TIER_THRESHOLDS = [
  { name: "Stone", minRatio: 0, score: 10 },
  { name: "Bronze I", minRatio: 0.35, score: 20 },
  { name: "Bronze II", minRatio: 0.5, score: 30 },
  { name: "Bronze III", minRatio: 0.65, score: 40 },
  { name: "Silver I", minRatio: 0.7, score: 52 },
  { name: "Silver II", minRatio: 0.8, score: 64 },
  { name: "Silver III", minRatio: 0.9, score: 76 },
  { name: "Gold I", minRatio: 1.0, score: 88 },
  { name: "Gold II", minRatio: 1.2, score: 100 },
  { name: "Gold III", minRatio: 1.5, score: 115 },
  { name: "Platinum I", minRatio: 1.85, score: 132 },
  { name: "Platinum II", minRatio: 2.1, score: 150 },
  { name: "Legend", minRatio: 2.4, score: 175 }
];

const BACK_TIER_THRESHOLDS = [
  { name: "Stone", minRatio: 0, score: 10 },
  { name: "Bronze I", minRatio: 0.4, score: 20 },
  { name: "Bronze II", minRatio: 0.55, score: 30 },
  { name: "Bronze III", minRatio: 0.7, score: 40 },
  { name: "Silver I", minRatio: 0.85, score: 52 },
  { name: "Silver II", minRatio: 1, score: 64 },
  { name: "Silver III", minRatio: 1.15, score: 76 },
  { name: "Gold I", minRatio: 1.2, score: 88 },
  { name: "Gold II", minRatio: 1.5, score: 100 },
  { name: "Gold III", minRatio: 1.7, score: 115 },
  { name: "Platinum I", minRatio: 1.8, score: 132 },
  { name: "Platinum II", minRatio: 2.2, score: 150 },
  { name: "Legend", minRatio: 2.5, score: 175 }
];

const SHOULDERS_TIER_THRESHOLDS = [
  { name: "Stone", minRatio: 0, score: 10 },
  { name: "Bronze I", minRatio: 0.2, score: 20 },
  { name: "Bronze II", minRatio: 0.3, score: 30 },
  { name: "Bronze III", minRatio: 0.4, score: 40 },
  { name: "Silver I", minRatio: 0.5, score: 52 },
  { name: "Silver II", minRatio: 0.6, score: 64 },
  { name: "Silver III", minRatio: 0.7, score: 76 },
  { name: "Gold I", minRatio: 0.8, score: 88 },
  { name: "Gold II", minRatio: 0.9, score: 100 },
  { name: "Gold III", minRatio: 1.0, score: 115 },
  { name: "Platinum I", minRatio: 1.1, score: 132 },
  { name: "Platinum II", minRatio: 1.15, score: 150 },
  { name: "Legend", minRatio: 1.16, score: 175 }
];

const BICEPS_TIER_THRESHOLDS = [
  { name: "Stone", minRatio: 0, score: 10 },
  { name: "Bronze I", minRatio: 0.15, score: 20 },
  { name: "Bronze II", minRatio: 0.22, score: 30 },
  { name: "Bronze III", minRatio: 0.25, score: 40 },
  { name: "Silver I", minRatio: 0.26, score: 52 },
  { name: "Silver II", minRatio: 0.46, score: 64 },
  { name: "Silver III", minRatio: 0.45, score: 76 },
  { name: "Gold I", minRatio: 0.45, score: 88 },
  { name: "Gold II", minRatio: 0.72, score: 100 },
  { name: "Gold III", minRatio: 0.55, score: 115 },
  { name: "Platinum I", minRatio: 0.56, score: 132 },
  { name: "Platinum II", minRatio: 0.75, score: 150 },
  { name: "Legend", minRatio: 0.76, score: 175 }
];

const TRICEPS_TIER_THRESHOLDS = [
  { name: "Stone", minRatio: 0, score: 10 },
  { name: "Bronze I", minRatio: 0.16, score: 20 },
  { name: "Bronze II", minRatio: 0.20, score: 30 },
  { name: "Bronze III", minRatio: 0.25, score: 40 },
  { name: "Silver I", minRatio: 0.26, score: 52 },
  { name: "Silver II", minRatio: 0.35, score: 64 },
  { name: "Silver III", minRatio: 0.45, score: 76 },
  { name: "Gold I", minRatio: 0.46, score: 88 },
  { name: "Gold II", minRatio: 0.50, score: 100 },
  { name: "Gold III", minRatio: 0.55, score: 115 },
  { name: "Platinum I", minRatio: 0.65, score: 132 },
  { name: "Platinum II", minRatio: 0.75, score: 150 },
  { name: "Legend", minRatio: 0.76, score: 175 }
];

const LEGS_TIER_THRESHOLDS = [
  { name: "Stone", minRatio: 0, score: 10 },
  { name: "Bronze I", minRatio: 0.50, score: 20 },
  { name: "Bronze II", minRatio: 0.75, score: 30 },
  { name: "Bronze III", minRatio: 0.80, score: 40 },
  { name: "Silver I", minRatio: 1.1, score: 52 },
  { name: "Silver II", minRatio: 1.35, score: 64 },
  { name: "Silver III", minRatio: 1.5, score: 76 },
  { name: "Gold I", minRatio: 1.55, score: 88 },
  { name: "Gold II", minRatio: 1.7, score: 100 },
  { name: "Gold III", minRatio: 1.9, score: 115 },
  { name: "Platinum I", minRatio: 2, score: 132 },
  { name: "Platinum II", minRatio: 2.7, score: 150 },
  { name: "Legend", minRatio: 2.71, score: 175 }
];

const POWER_TIER_THRESHOLDS = [
  { name: "Stone", minRatio: 0, score: 10 },
  { name: "Bronze I", minRatio: 0.65, score: 20 },
  { name: "Bronze II", minRatio: 0.9, score: 30 },
  { name: "Bronze III", minRatio: 1.15, score: 40 },
  { name: "Silver I", minRatio: 1.2, score: 52 },
  { name: "Silver II", minRatio: 1.3, score: 64 },
  { name: "Silver III", minRatio: 1.5, score: 76 },
  { name: "Gold I", minRatio: 1.65, score: 88 },
  { name: "Gold II", minRatio: 1.80, score: 100 },
  { name: "Gold III", minRatio: 2, score: 115 },
  { name: "Platinum I", minRatio: 2.1, score: 132 },
  { name: "Platinum II", minRatio: 2.5, score: 150 },
  { name: "Legend", minRatio: 3, score: 175 }
];

const MUSCLE_TIER_TABLES = {
  chest: CHEST_TIER_THRESHOLDS,
  back: BACK_TIER_THRESHOLDS,
  shoulders: SHOULDERS_TIER_THRESHOLDS,
  biceps: BICEPS_TIER_THRESHOLDS,
  triceps: TRICEPS_TIER_THRESHOLDS,
  legs: LEGS_TIER_THRESHOLDS,
  power: POWER_TIER_THRESHOLDS
};

const OVERALL_SCORE_TIERS = [
  { name: "Stone", minScore: 0 },
  { name: "Bronze I", minScore: 20 },
  { name: "Bronze II", minScore: 30 },
  { name: "Bronze III", minScore: 40 },
  { name: "Silver I", minScore: 52 },
  { name: "Silver II", minScore: 64 },
  { name: "Silver III", minScore: 76 },
  { name: "Gold I", minScore: 88 },
  { name: "Gold II", minScore: 100 },
  { name: "Gold III", minScore: 115 },
  { name: "Platinum I", minScore: 132 },
  { name: "Platinum II", minScore: 150 },
  { name: "Legend", minScore: 175 }
];
