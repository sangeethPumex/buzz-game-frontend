import { TeamName } from "@/components/game/TeamName";
import { teamColors } from "@/lib/teamColor";
import type { Snapshot } from "@/lib/types";

/** Who buzzed first, the verdict, and the line of teams that buzzed after them (server arrival order). */
export function BuzzWinner({ snap, big = false }: { snap: Snapshot; big?: boolean }) {
  if (!snap.buzzed) return null;
  const colors = teamColors(snap.scoreboard.map((r) => r.id));
  const j = snap.last_judge;
  const verdict = !j ? "Answering" : j.correct ? `Correct, +${j.delta}` : j.delta !== 0 ? `Wrong, ${j.delta}` : "Wrong";
  const verdictTone = !j ? "text-muted" : j.correct ? "text-good" : "text-bad";
  const size = big ? "text-5xl" : "text-xl";
  return (
    <div role="status" className="space-y-3">
      <div className="rounded-sd border border-line bg-surface px-5 py-4">
        <p className={`${big ? "text-xl" : "text-xs"} font-medium uppercase tracking-wide text-muted`}>Buzzed first</p>
        <p className={`${size} flex flex-wrap items-baseline gap-x-4`}>
          <TeamName id={snap.buzzed.id} name={snap.buzzed.name} colors={colors} />
          <span className={`${big ? "text-3xl" : "text-base"} font-semibold ${verdictTone}`}>{verdict}</span>
        </p>
      </div>
      {snap.queue?.length > 0 && (
        <div className="rounded-sd border border-line bg-surface px-5 py-3">
          <p className={`${big ? "text-xl" : "text-xs"} font-medium uppercase tracking-wide text-muted`}>Next in line</p>
          <ol className={`${big ? "text-3xl" : "text-base"} mt-1 space-y-1`}>
            {snap.queue.map((r, i) => (
              <li key={r.id}>
                <span className="mr-3 tabular-nums text-muted">{i + 2}</span>
                <TeamName id={r.id} name={r.name} colors={colors} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
