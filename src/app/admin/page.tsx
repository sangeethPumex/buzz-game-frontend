"use client";
import { useState } from "react";
import { SlotList } from "@/components/admin/SlotList";
import { BuzzOrder } from "@/components/game/BuzzOrder";
import { ConnectionBanner } from "@/components/game/ConnectionBanner";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorText } from "@/components/ui/ErrorText";
import { useGameSocket } from "@/hooks/useGameSocket";

export default function AdminPage() {
  const [error, setError] = useState("");
  const { status, snapshot, teams, send } = useGameSocket({
    role: "admin",
    onEvent: (e) => setError(e.data.message),
  });

  if (!snapshot) return <ConnectionBanner status={status} />;

  return (
    <main>
      <ConnectionBanner status={status} />
      <div className="mx-auto max-w-6xl space-y-6 p-6">
        <ErrorText>{error}</ErrorText>
        <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
          <Card title={`Buzz order, question ${snapshot.round}`}>
            <div className="mb-4">
              <Button size="lg" className="w-full" onClick={() => { setError(""); send("reset_buzzer"); }}>Reset buzzer for next question</Button>
            </div>
            <BuzzOrder snap={snapshot} />
          </Card>
          <SlotList key={snapshot.max_teams} teams={teams} slots={snapshot.max_teams} send={(t, d) => { setError(""); send(t, d); }} />
        </div>
      </div>
    </main>
  );
}
