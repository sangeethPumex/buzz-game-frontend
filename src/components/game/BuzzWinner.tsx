import type { Snapshot } from "@/lib/types";

/** Shows who buzzed first and, once judged, the verdict. */
export function BuzzWinner({ snap, big = false }: { snap: Snapshot; big?: boolean }) {
  if (!snap.buzzed) return null;
  const j = snap.last_judge;
  const tone = !j ? "bg-accent text-ink" : j.correct ? "bg-good text-white" : "bg-bad text-white";
  return (
    <div role="status" className={`rounded-sd px-5 py-3 text-center font-semibold ${tone} ${big ? "text-6xl" : "text-xl"}`}>
      🔔 {snap.buzzed.name}
      {j && <span className="ml-3">{j.correct ? `+${j.delta}` : j.delta !== 0 ? j.delta : "✗"}</span>}
    </div>
  );
}
