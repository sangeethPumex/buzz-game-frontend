"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { ConnectionBanner } from "@/components/game/ConnectionBanner";
import { JoinForm } from "@/components/game/JoinForm";
import { useGameSocket } from "@/hooks/useGameSocket";
import { clearSession, saveSession, useStoredToken } from "@/lib/session";

export default function JoinPage() {
  const router = useRouter();
  const token = useStoredToken(); // undefined until localStorage can be read
  const [error, setError] = useState("");

  const { status, snapshot, send } = useGameSocket({
    role: "team",
    token,
    enabled: token !== undefined,
    onRegistered: (d) => saveSession({ teamId: d.team_id, token: d.token }),
    onEvent: (e) => e.type === "error" && setError(e.data.message),
  });

  useEffect(() => {
    if (snapshot?.you && snapshot.phase !== "LOBBY") router.replace("/play");
  }, [snapshot, router]);

  // The server did not recognise the stored token: treat as a new visitor.
  useEffect(() => {
    if (snapshot && token && !snapshot.you) clearSession();
  }, [snapshot, token]);

  return (
    <main>
      <ConnectionBanner status={status} />
      <div className="mx-auto max-w-lg space-y-6 p-6">
        <h1 className="text-center text-3xl font-semibold text-ink">Quiz Buzzer</h1>
        {!snapshot ? null : snapshot.you ? (
          <Card title="Waiting room">
            <p className="text-xl font-semibold">{snapshot.you.name}</p>
            <p className="mt-1 text-muted">{snapshot.you.members.join(", ")}</p>
            <p className="mt-6 text-base font-medium text-accent">Waiting for the quiz master to start…</p>
            <p className="mt-2 text-sm text-muted">
              {snapshot.team_count} of {snapshot.settings.max_teams} teams joined
            </p>
          </Card>
        ) : (
          <JoinForm
            slotsLeft={snapshot.settings.max_teams - snapshot.team_count}
            error={error}
            onSubmit={(name, members) => {
              setError("");
              send("register", { name, members });
            }}
          />
        )}
      </div>
    </main>
  );
}
