/** Dark, high-contrast colours that read on the light theme. Red and green are skipped: they read as wrong/right. */
const PALETTE = [
  "#1d4ed8", "#c2410c", "#7e22ce", "#0e7490", "#be185d", "#a16207",
  "#4338ca", "#0f766e", "#9333ea", "#b45309", "#0369a1", "#a21caf",
];

/** Each team keeps the colour of its slot, so it never changes while the game runs. */
export const teamColors = (teams: { id: string; slot: number }[]): Record<string, string> =>
  Object.fromEntries(teams.map((t) => [t.id, PALETTE[(t.slot - 1) % PALETTE.length]]));
