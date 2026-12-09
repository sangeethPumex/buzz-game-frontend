"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TeamName } from "@/components/game/TeamName";
import { Card } from "@/components/ui/Card";
import { teamColors } from "@/lib/teamColor";
import type { AdminTeam } from "@/lib/types";

interface Props {
  teams: AdminTeam[];
  maxTeams: number;
  send: (type: string, data?: unknown) => void;
}

export function TeamList({ teams, maxTeams, send }: Props) {
  const [delta, setDelta] = useState(1);
  const colors = teamColors(teams.map((t) => t.id));
  return (
    <Card title={`Teams ${teams.length}/${maxTeams}`}>
      <div className="mb-3 flex items-center gap-2 text-sm text-muted">
        Score adjustment
        <input
          type="number"
          value={delta}
          onChange={(e) => setDelta(Number(e.target.value))}
          className="w-20 rounded-sd border border-line bg-surface px-2 py-1 text-ink"
          aria-label="Score adjustment amount"
        />
      </div>
      {teams.length === 0 && <p className="text-muted">Waiting for teams to join…</p>}
      <ul className="space-y-2">
        {teams.map((t) => (
          <li key={t.id} className="rounded-sd bg-tint p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium">
                <span title={t.online ? "Online" : "Offline"} className={`mr-2 inline-block size-2 rounded-full ${t.online ? "bg-good" : "bg-muted/40"}`} />
                <TeamName id={t.id} name={t.name} colors={colors} />
              </p>
              <p className="text-sm font-semibold tabular-nums">{t.score}</p>
            </div>
            <p className="text-sm text-muted">{t.members.join(", ")}</p>
            <div className="mt-2 flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => send("adjust_score", { team_id: t.id, delta })}>+{delta}</Button>
              <Button size="sm" variant="secondary" onClick={() => send("adjust_score", { team_id: t.id, delta: -delta })}>-{delta}</Button>
              <Button size="sm" variant="outlineDanger" onClick={() => confirm(`Remove ${t.name}?`) && send("remove_team", { team_id: t.id })}>Remove</Button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
