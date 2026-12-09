"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
    onEvent: (e) => setError(e.data.message),
  });

  useEffect(() => {
    if (snapshot?.you) router.replace("/play");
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
        {snapshot && !snapshot.you && (
          <JoinForm
            slotsLeft={snapshot.max_teams - snapshot.team_count}
            error={error}
            onSubmit={(name) => {
              setError("");
              send("register", { name });
            }}
          />
        )}
      </div>
    </main>
  );
}
