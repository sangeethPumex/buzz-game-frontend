"use client";
import { winners } from "@/lib/types";
import { BuzzWinner } from "@/components/game/BuzzWinner";
import { ConnectionBanner } from "@/components/game/ConnectionBanner";
import { PhaseBadge } from "@/components/game/PhaseBadge";
import { QuestionCard } from "@/components/game/QuestionCard";
import { Scoreboard } from "@/components/game/Scoreboard";
import { useGameSocket } from "@/hooks/useGameSocket";

export default function DisplayPage() {
  const { status, snapshot } = useGameSocket({ role: "display" });
  return (
    <main className="min-h-screen">
      <ConnectionBanner status={status} />
      {snapshot && (
        <div className="grid min-h-screen grid-cols-[1fr_32rem] gap-10 p-10">
          <div className="space-y-8">
            <PhaseBadge phase={snapshot.phase} />
            {snapshot.phase === "LOBBY" && <h1 className="text-7xl font-semibold text-accent">Waiting to start…</h1>}
            {snapshot.phase === "ENDED" && <h1 className="text-7xl font-semibold text-accent">Final scores. Winner: {winners(snapshot.scoreboard)}</h1>}
            <QuestionCard question={snapshot.question} reveal={snapshot.reveal} big />
            <BuzzWinner snap={snapshot} big />
          </div>
          <Scoreboard rows={snapshot.scoreboard} highlightId={snapshot.buzzed?.id} big />
        </div>
      )}
    </main>
  );
}
