"use client";
import { BuzzOrder } from "@/components/game/BuzzOrder";
import { ConnectionBanner } from "@/components/game/ConnectionBanner";
import { useGameSocket } from "@/hooks/useGameSocket";

export default function DisplayPage() {
  const { status, snapshot } = useGameSocket({ role: "display" });
  return (
    <main className="min-h-screen">
      <ConnectionBanner status={status} />
      {snapshot && (
        <div className="space-y-8 p-10">
          <h1 className="text-4xl font-semibold text-muted">Buzz order</h1>
          <BuzzOrder snap={snapshot} big />
        </div>
      )}
    </main>
  );
}
