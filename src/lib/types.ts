export type Role = "team" | "admin" | "display";

export interface TeamRef { id: string; name: string; slot: number }
/** One line of the round's buzz order. gap_ms = how long after the first buzz it reached the server. */
export interface BuzzEntry { pos: number; id: string; name: string; slot: number; gap_ms: number }
export interface You { id: string; name: string; slot: number; buzzed: boolean; pos: number }
export interface Snapshot {
  max_teams: number;
  team_count: number;
  round: number;
  teams: TeamRef[];
  order: BuzzEntry[];
  you: You | null;
}
export interface AdminTeam { id: string; name: string; slot: number; online: boolean }

/** One-shot server events. The `state` snapshot stays the source of truth. */
export type ServerEvent = { type: "error"; data: { message: string } };
