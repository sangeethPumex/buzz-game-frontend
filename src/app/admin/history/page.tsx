"use client";
import { useEffect, useState } from "react";
import { GameHistory } from "@/components/admin/GameHistory";
import { ErrorText } from "@/components/ui/ErrorText";
import { api } from "@/lib/api";
import type { GameRecord } from "@/lib/types";

export default function HistoryPage() {
  const [games, setGames] = useState<GameRecord[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api<GameRecord[]>("/api/admin/games").then(setGames, (e: Error) => setError(e.message));
  }, []);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-xl font-semibold">Game history</h1>
      <ErrorText>{error}</ErrorText>
      <GameHistory games={games} />
    </main>
  );
}
