"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { BuzzButton } from "@/components/game/BuzzButton";
import { ConnectionBanner } from "@/components/game/ConnectionBanner";
import { TeamName } from "@/components/game/TeamName";
import { useGameSocket } from "@/hooks/useGameSocket";
import { useSpacebar } from "@/hooks/useSpacebar";
import { teamColors } from "@/lib/teamColor";
import { clearSession, useStoredToken } from "@/lib/session";

export default function PlayPage() {
  const router = useRouter();
  const token = useStoredToken();

  useEffect(() => {
    if (token === null) router.replace("/");
  }, [token, router]);

  const { status, snapshot, send } = useGameSocket({ role: "team", token, enabled: !!token });

  useEffect(() => {
    if (snapshot && !snapshot.you) {
      clearSession();
      router.replace("/");
    }
  }, [snapshot, router]);

  const you = snapshot?.you;
  useSpacebar(() => you && !you.buzzed && send("buzz"));

  if (!snapshot || !you) return <ConnectionBanner status={status} />;
  const colors = teamColors(snapshot.teams);

  return (
    <main>
      <ConnectionBanner status={status} />
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-8 p-6">
        <p className="text-2xl">
          <TeamName id={you.id} name={you.name} colors={colors} />
          <span className="ml-3 text-sm text-muted">Slot {you.slot}</span>
        </p>
        <BuzzButton you={you} onBuzz={() => send("buzz")} />
      </div>
    </main>
  );
}
