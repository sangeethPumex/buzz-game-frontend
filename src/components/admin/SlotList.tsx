"use client";
import { useState } from "react";
import { TeamName } from "@/components/game/TeamName";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { teamColors } from "@/lib/teamColor";
import type { AdminTeam } from "@/lib/types";

interface Props {
  teams: AdminTeam[];
  slots: number;
  send: (type: string, data?: unknown) => void;
}

/** Create N team slots and see which team holds each one. Teams take the lowest free slot when they join. */
export function SlotList({ teams, slots, send }: Props) {
  const [n, setN] = useState(slots);
  const colors = teamColors(teams);
  const bySlot = new Map(teams.map((t) => [t.slot, t]));
  return (
    <Card title={`Teams ${teams.length}/${slots}`}>
      <form
        className="mb-4 flex flex-wrap items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          send("set_max_teams", { max: n });
        }}
      >
        <label className="block space-y-1">
          <span className="block text-xs font-medium text-sub">Number of teams</span>
          <input
            type="number"
            min={1}
            max={200}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-24 rounded-sd border border-line bg-surface px-3 py-2 text-sm text-ink"
          />
        </label>
        <Button type="submit" variant="secondary" disabled={n === slots}>Update</Button>
        <Button type="button" variant="outlineDanger" className="ml-auto whitespace-nowrap" disabled={teams.length === 0} onClick={() => confirm(`Remove all ${teams.length} teams?`) && send("remove_all_teams")}>
          Remove all
        </Button>
      </form>
      <ul className="space-y-2">
        {Array.from({ length: slots }, (_, i) => i + 1).map((slot) => {
          const t = bySlot.get(slot);
          return (
            <li key={slot} className="flex items-center justify-between gap-2 rounded-sd bg-tint px-3 py-2 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-14 text-muted">Team {slot}</span>
                {t ? (
                  <>
                    <span title={t.online ? "Online" : "Offline"} className={`inline-block size-2 rounded-full ${t.online ? "bg-good" : "bg-muted/40"}`} />
                    <TeamName id={t.id} name={t.name} colors={colors} />
                  </>
                ) : (
                  <span className="text-muted">Empty</span>
                )}
              </span>
              {t && (
                <Button size="sm" variant="outlineDanger" onClick={() => confirm(`Remove ${t.name} and free Team ${slot}?`) && send("remove_team", { team_id: t.id })}>
                  Remove
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
