"use client";
import { winners } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BuzzButton } from "@/components/game/BuzzButton";
import { BuzzWinner } from "@/components/game/BuzzWinner";
import { ConnectionBanner } from "@/components/game/ConnectionBanner";
import { PhaseBadge } from "@/components/game/PhaseBadge";
import { QuestionCard } from "@/components/game/QuestionCard";
import { Scoreboard } from "@/components/game/Scoreboard";
import { Card } from "@/components/ui/Card";
import { useGameSocket } from "@/hooks/useGameSocket";
import { useSpacebar } from "@/hooks/useSpacebar";
import { clearSession, useStoredToken } from "@/lib/session";

export default function PlayPage() {
  const router = useRouter();
  const token = useStoredToken();
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (token === null) router.replace("/");
  }, [token, router]);

  const { status, snapshot, send } = useGameSocket({
    role: "team",
    token,
    enabled: !!token,
    onEvent: (e) => {
      if (e.type === "false_start") setNotice(`${e.data.name} buzzed too early!`);
      if (e.type === "armed" || e.type === "buzzed") setNotice("");
    },
  });

  useEffect(() => {
    if (snapshot && !snapshot.you) {
      clearSession();
      router.replace("/");
    }
  }, [snapshot, router]);

  const you = snapshot?.you;
  const canBuzz = !!snapshot && !!you && (snapshot.phase === "ARMED" || snapshot.phase === "QUESTION_PENDING");
  useSpacebar(() => canBuzz && send("buzz"));

  if (!snapshot || !you) return <ConnectionBanner status={status} />;

  return (
    <main>
      <ConnectionBanner status={status} />
      <div className="mx-auto grid max-w-6xl gap-6 p-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-ink">{you.name}</p>
              <p className="text-muted">{you.score} pts</p>
            </div>
            <PhaseBadge phase={snapshot.phase} />
          </div>

          {snapshot.phase === "LOBBY" && <Card><p className="text-base">Waiting for the quiz master to start…</p></Card>}
          {snapshot.phase === "ENDED" && <Card><p className="text-xl font-semibold">Game over. Winner: {winners(snapshot.scoreboard)}</p></Card>}
          {snapshot.question && (
            <Card>
              <QuestionCard question={snapshot.question} reveal={snapshot.reveal} />
            </Card>
          )}
          <BuzzWinner snap={snapshot} />
          {notice && <p className="text-center font-bold text-bad">{notice}</p>}
          {snapshot.phase !== "LOBBY" && snapshot.phase !== "ENDED" && (
            <div className="flex justify-center py-4">
              <BuzzButton phase={snapshot.phase} you={you} onBuzz={() => send("buzz")} />
            </div>
          )}
        </div>
        <Card title="Scoreboard">
          <Scoreboard rows={snapshot.scoreboard} highlightId={you.id} />
        </Card>
      </div>
    </main>
  );
}
