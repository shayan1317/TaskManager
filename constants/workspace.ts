export const TEAM_SIZES = ["1-10", "11-50", "50+"] as const;

export type TeamSize = typeof TEAM_SIZES[number];
