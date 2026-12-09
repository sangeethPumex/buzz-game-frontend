import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { GameRecord } from "@/lib/types";

export function GameHistory({ games }: { games: GameRecord[] }) {
  if (games.length === 0) return <Card><p className="text-muted">No finished games yet.</p></Card>;
  return (
    <div className="space-y-4">
      {games.map((g) => (
        <Card key={g.id}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm text-muted">{new Date(g.ended_at).toLocaleString()}</p>
              <p className="text-lg font-semibold">
                Winner: {g.winner || "No teams"}
              </p>
            </div>
            <Badge tone={g.finished ? "green" : "neutral"}>{g.finished ? "Completed" : "Reset mid-game"}</Badge>
          </div>
          <ol className="mt-3 space-y-1">
            {g.results.map((r, i) => (
              <li key={i} className="flex justify-between rounded-sd bg-tint px-3 py-1.5 text-sm font-medium">
                <span><span className="mr-2 text-muted">{i + 1}</span>{r.name}</span>
                <span className="tabular-nums">{r.score}</span>
              </li>
            ))}
          </ol>
        </Card>
      ))}
    </div>
  );
}
