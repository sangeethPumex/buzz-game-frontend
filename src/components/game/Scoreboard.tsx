import { TeamName } from "@/components/game/TeamName";
import { teamColors } from "@/lib/teamColor";
import type { ScoreRow } from "@/lib/types";

interface Props {
  rows: ScoreRow[];
  highlightId?: string;
  big?: boolean;
}

export function Scoreboard({ rows, highlightId, big = false }: Props) {
  if (rows.length === 0) return <p className="text-muted">No teams yet.</p>;
  const colors = teamColors(rows.map((r) => r.id));
  return (
    <ol className={`space-y-2 ${big ? "text-4xl" : "text-sm"}`}>
      {rows.map((r, i) => (
        <li
          key={r.id}
          className={`flex items-center justify-between gap-4 rounded-sd px-3 py-2 font-medium ${
            r.id === highlightId ? "bg-accent/20 ring-1 ring-accent" : "bg-tint"
          }`}
        >
          <span className="truncate">
            <span className="mr-3 opacity-60">{i + 1}</span>
            <TeamName id={r.id} name={r.name} colors={colors} />
          </span>
          <span className="tabular-nums">{r.score}</span>
        </li>
      ))}
    </ol>
  );
}
