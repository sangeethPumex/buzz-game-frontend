import { TeamName } from "@/components/game/TeamName";
import { teamColors } from "@/lib/teamColor";
import type { Snapshot } from "@/lib/types";

/** Who buzzed, in the order the server received it, with each team's gap behind the first; then who hasn't. */
export function BuzzOrder({ snap, big = false }: { snap: Snapshot; big?: boolean }) {
  const colors = teamColors(snap.teams);
  const buzzed = new Set(snap.order.map((e) => e.id));
  const waiting = snap.teams.filter((t) => !buzzed.has(t.id));
  return (
    <div className="space-y-6">
      {snap.order.length === 0 && (
        <p className={`${big ? "text-4xl" : "text-base"} text-muted`}>Waiting for the first buzz…</p>
      )}
    <ol className={`space-y-2 ${big ? "text-5xl" : "text-lg"}`}>
      {snap.order.map((e) => (
        <li
          key={e.id}
          className={`flex items-baseline justify-between gap-4 rounded-sd border px-4 py-3 ${
            e.pos === 1 ? "border-accent bg-accent/15" : "border-line bg-surface"
          }`}
        >
          <span className="truncate">
            <span className="mr-4 tabular-nums text-muted">{e.pos}</span>
            <TeamName id={e.id} name={e.name} colors={colors} />
            <span className={`ml-3 ${big ? "text-2xl" : "text-xs"} text-muted`}>Team {e.slot}</span>
          </span>
          <span className={`${big ? "text-3xl" : "text-sm"} tabular-nums text-sub`}>
            {e.pos === 1 ? "first" : `+${e.gap_ms.toFixed(1)} ms`}
          </span>
        </li>
      ))}
    </ol>
      {waiting.length > 0 && (
        <section>
          <h3 className={`mb-2 font-semibold text-muted ${big ? "text-3xl" : "text-sm"}`}>
            {snap.order.length === 0 ? "Ready" : "Yet to press"} ({waiting.length})
          </h3>
          <ul className={`flex flex-wrap gap-2 ${big ? "text-3xl" : "text-sm"}`}>
            {waiting.map((t) => (
              <li key={t.id} className="rounded-sd border border-dashed border-line bg-tint px-3 py-2 text-muted">
                <strong>{t.name}</strong>
                <span className="ml-2 opacity-70">Team {t.slot}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
