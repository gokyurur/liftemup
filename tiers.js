/*
  Tier editing guide
  ------------------
  Each muscle group has its own rank range table below.
  The app automatically expands every rank into three tiers:
  Stone I, Stone II, Stone III, Copper I, and so on.

  Ratios use:
  liftedWeight / bodyWeight

  Legendary is open-ended in the design. To create Legendary I, II, and III,
  the generator uses the previous rank width as the Legendary split width.
  Anything above Legendary III stays Legendary III.
*/

const TIER_DIVISIONS = ["I", "II", "III"];

function createTierThresholds(rankRanges) {
  return rankRanges.flatMap((range, rangeIndex) => {
    const previousRange = rankRanges[rangeIndex - 1];
    const fallbackWidth = previousRange ? previousRange.end - previousRange.start : range.end - range.start;
    const end = range.end ?? range.start + fallbackWidth;
    const step = (end - range.start) / TIER_DIVISIONS.length;

    return TIER_DIVISIONS.map((division, divisionIndex) => ({
      name: `${range.name} ${division}`,
      minRatio: Number((range.start + step * divisionIndex).toFixed(4)),
      score: rangeIndex * TIER_DIVISIONS.length + divisionIndex + 1
    }));
  });
}

const CHEST_RANK_RANGES = [
  { name: "Stone", start: 0, end: 0.3 },
  { name: "Copper", start: 0.3, end: 0.6 },
  { name: "Iron", start: 0.6, end: 0.9 },
  { name: "Silver", start: 0.9, end: 1.2 },
  { name: "Gold", start: 1.2, end: 1.5 },
  { name: "Diamond", start: 1.5, end: 1.8 },
  { name: "Platinum", start: 1.8, end: 2.1 },
  { name: "Legendary", start: 2.1 }
];

const BACK_RANK_RANGES = [
  { name: "Stone", start: 0, end: 0.4 },
  { name: "Copper", start: 0.4, end: 0.6 },
  { name: "Iron", start: 0.6, end: 0.85 },
  { name: "Silver", start: 0.85, end: 1.1 },
  { name: "Gold", start: 1.1, end: 1.35 },
  { name: "Diamond", start: 1.35, end: 1.6 },
  { name: "Platinum", start: 1.6, end: 1.9 },
  { name: "Legendary", start: 1.9 }
];

const SHOULDERS_RANK_RANGES = [
  { name: "Stone", start: 0, end: 0.25 },
  { name: "Copper", start: 0.25, end: 0.4 },
  { name: "Iron", start: 0.4, end: 0.55 },
  { name: "Silver", start: 0.55, end: 0.7 },
  { name: "Gold", start: 0.7, end: 0.85 },
  { name: "Diamond", start: 0.85, end: 1 },
  { name: "Platinum", start: 1, end: 1.15 },
  { name: "Legendary", start: 1.15 }
];

const BICEPS_RANK_RANGES = [
  { name: "Stone", start: 0, end: 0.15 },
  { name: "Copper", start: 0.15, end: 0.25 },
  { name: "Iron", start: 0.25, end: 0.35 },
  { name: "Silver", start: 0.35, end: 0.45 },
  { name: "Gold", start: 0.45, end: 0.55 },
  { name: "Diamond", start: 0.55, end: 0.65 },
  { name: "Platinum", start: 0.65, end: 0.75 },
  { name: "Legendary", start: 0.75 }
];

const TRICEPS_RANK_RANGES = [
  { name: "Stone", start: 0, end: 0.15 },
  { name: "Copper", start: 0.15, end: 0.25 },
  { name: "Iron", start: 0.25, end: 0.35 },
  { name: "Silver", start: 0.35, end: 0.45 },
  { name: "Gold", start: 0.45, end: 0.55 },
  { name: "Diamond", start: 0.55, end: 0.65 },
  { name: "Platinum", start: 0.65, end: 0.75 },
  { name: "Legendary", start: 0.75 }
];

const LEGS_RANK_RANGES = [
  { name: "Stone", start: 0, end: 0.5 },
  { name: "Copper", start: 0.5, end: 0.8 },
  { name: "Iron", start: 0.8, end: 1.1 },
  { name: "Silver", start: 1.1, end: 1.5 },
  { name: "Gold", start: 1.5, end: 1.9 },
  { name: "Diamond", start: 1.9, end: 2.3 },
  { name: "Platinum", start: 2.3, end: 2.7 },
  { name: "Legendary", start: 2.7 }
];

const POWER_RANK_RANGES = [
  { name: "Stone", start: 0, end: 0.7 },
  { name: "Copper", start: 0.7, end: 1 },
  { name: "Iron", start: 1, end: 1.4 },
  { name: "Silver", start: 1.4, end: 1.8 },
  { name: "Gold", start: 1.8, end: 2.2 },
  { name: "Diamond", start: 2.2, end: 2.6 },
  { name: "Platinum", start: 2.6, end: 3 },
  { name: "Legendary", start: 3 }
];

const CHEST_TIER_THRESHOLDS = createTierThresholds(CHEST_RANK_RANGES);
const BACK_TIER_THRESHOLDS = createTierThresholds(BACK_RANK_RANGES);
const SHOULDERS_TIER_THRESHOLDS = createTierThresholds(SHOULDERS_RANK_RANGES);
const BICEPS_TIER_THRESHOLDS = createTierThresholds(BICEPS_RANK_RANGES);
const TRICEPS_TIER_THRESHOLDS = createTierThresholds(TRICEPS_RANK_RANGES);
const LEGS_TIER_THRESHOLDS = createTierThresholds(LEGS_RANK_RANGES);
const POWER_TIER_THRESHOLDS = createTierThresholds(POWER_RANK_RANGES);

const MUSCLE_TIER_TABLES = {
  chest: CHEST_TIER_THRESHOLDS,
  back: BACK_TIER_THRESHOLDS,
  shoulders: SHOULDERS_TIER_THRESHOLDS,
  biceps: BICEPS_TIER_THRESHOLDS,
  triceps: TRICEPS_TIER_THRESHOLDS,
  legs: LEGS_TIER_THRESHOLDS,
  power: POWER_TIER_THRESHOLDS
};

const OVERALL_SCORE_TIERS = createTierThresholds([
  { name: "Stone", start: 1, end: 4 },
  { name: "Copper", start: 4, end: 7 },
  { name: "Iron", start: 7, end: 10 },
  { name: "Silver", start: 10, end: 13 },
  { name: "Gold", start: 13, end: 16 },
  { name: "Diamond", start: 16, end: 19 },
  { name: "Platinum", start: 19, end: 22 },
  { name: "Legendary", start: 22, end: 25 }
]).map((tier) => ({
  name: tier.name,
  minScore: tier.minRatio
}));
