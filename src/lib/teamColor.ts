/** Dark, high-contrast colours that read on the light theme. Red and green are skipped: they mean wrong/correct. */
const PALETTE = [
  "#1d4ed8", "#c2410c", "#7e22ce", "#0e7490", "#be185d", "#a16207",
  "#4338ca", "#0f766e", "#9333ea", "#b45309", "#0369a1", "#a21caf",
];

/** One colour per team, no repeats while there are 12 teams or fewer. Stable once the roster is fixed. */
export function teamColors(ids: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  [...ids].sort().forEach((id, i) => { out[id] = PALETTE[i % PALETTE.length]; });
  return out;
}
