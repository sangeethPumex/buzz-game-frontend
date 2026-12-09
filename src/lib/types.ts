export type Phase = "LOBBY" | "QUESTION_PENDING" | "ARMED" | "BUZZED" | "JUDGED" | "ENDED";
export type Role = "team" | "admin" | "display";
export type QuestionType = "text" | "mcq";

export interface Settings {
  max_teams: number;
  false_start_penalty_ms: number;
  wrong_penalty: number;
  reopen_after_wrong: boolean;
}
export interface PublicQuestion {
  id: string;
  type: QuestionType;
  body: string;
  options?: string[];
  points: number;
  number: number;
  total: number;
}
export interface AdminQuestion {
  id: string;
  type: QuestionType;
  body: string;
  options?: string[];
  correct_index?: number;
  answer?: string;
  points: number;
  arm_delay_ms: number;
  order_no: number;
}
export interface ScoreRow { id: string; name: string; score: number }
export interface You {
  id: string;
  name: string;
  members: string[];
  score: number;
  locked_ms: number;
  answered: boolean;
}
export interface Snapshot {
  phase: Phase;
  settings: Settings;
  team_count: number;
  question: PublicQuestion | null;
  buzzed: ScoreRow | null;
  queue: ScoreRow[]; // teams that buzzed after the winner, in order
  last_judge: { team_id: string; correct: boolean; delta: number } | null;
  reveal: { correct_index?: number; answer?: string } | null;
  scoreboard: ScoreRow[];
  you: You | null;
  current?: AdminQuestion | null;
  questions?: AdminQuestion[];
}
export interface AdminTeam { id: string; name: string; members: string[]; score: number; online: boolean }

/** One-shot server events, surfaced for toasts / sounds. The `state` snapshot stays the source of truth. */
export type ServerEvent =
  | { type: "false_start"; data: { team_id: string; name: string; penalty_ms: number } }
  | { type: "buzzed"; data: { team_id: string; name: string } }
  | { type: "armed"; data?: undefined }
  | { type: "judged"; data: { team_id: string; correct: boolean; delta: number } }
  | { type: "error"; data: { message: string } };

export interface GameRecord {
  id: number;
  started_at: string;
  ended_at: string;
  finished: boolean;
  winner: string;
  results: { name: string; score: number }[];
}

/** Name(s) of the top scorer(s) on a scoreboard sorted by score; ties are joined. */
export const winners = (rows: ScoreRow[]) =>
  rows.filter((r) => r.score === rows[0]?.score).map((r) => r.name).join(", ") || "none";
