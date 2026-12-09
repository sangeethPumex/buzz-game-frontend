"use client";
import { useState } from "react";
import { GameControls } from "@/components/admin/GameControls";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { TeamList } from "@/components/admin/TeamList";
import { ConnectionBanner } from "@/components/game/ConnectionBanner";
import { Scoreboard } from "@/components/game/Scoreboard";
import { Card } from "@/components/ui/Card";
import { ErrorText } from "@/components/ui/ErrorText";
import { useGameSocket } from "@/hooks/useGameSocket";

export default function AdminPage() {
  const [error, setError] = useState("");
  const { status, snapshot, teams, send } = useGameSocket({
    role: "admin",
    onEvent: (e) => e.type === "error" && setError(e.data.message),
  });

  if (!snapshot) return <ConnectionBanner status={status} />;

  return (
    <main>
      <ConnectionBanner status={status} />
      <div className="mx-auto max-w-7xl space-y-6 p-6">
        <ErrorText>{error}</ErrorText>
        <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
          <div className="space-y-6">
            <GameControls snap={snapshot} send={(t, d) => { setError(""); send(t, d); }} />
            <SettingsForm key={JSON.stringify(snapshot.settings)} settings={snapshot.settings} />
          </div>
          <div className="space-y-6">
            <TeamList teams={teams} maxTeams={snapshot.settings.max_teams} send={send} />
            <Card title="Scoreboard"><Scoreboard rows={snapshot.scoreboard} highlightId={snapshot.buzzed?.id} /></Card>
          </div>
        </div>
      </div>
    </main>
  );
}
