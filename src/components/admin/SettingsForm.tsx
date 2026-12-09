"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorText } from "@/components/ui/ErrorText";
import { Input } from "@/components/ui/Field";
import { api } from "@/lib/api";
import type { Settings } from "@/lib/types";

/** Remount (via `key`) to re-seed from server settings. */
export function SettingsForm({ settings }: { settings: Settings }) {
  const [s, setS] = useState(settings);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const num = (k: keyof Settings) => (e: React.ChangeEvent<HTMLInputElement>) => setS({ ...s, [k]: Number(e.target.value) });

  return (
    <Card title="Settings">
      <form
        className="grid gap-3 sm:grid-cols-2"
        onSubmit={async (e) => {
          e.preventDefault();
          setError("");
          setMsg("");
          try {
            await api("/api/admin/settings", "PUT", s);
            setMsg("Saved");
          } catch (err) {
            setError((err as Error).message);
          }
        }}
      >
        <Input label="Max teams" type="number" min={1} value={s.max_teams} onChange={num("max_teams")} />
        <Input label="False-start penalty (ms, 0 disables)" type="number" min={0} value={s.false_start_penalty_ms} onChange={num("false_start_penalty_ms")} />
        <Input label="Wrong-answer penalty (points)" type="number" min={0} value={s.wrong_penalty} onChange={num("wrong_penalty")} />
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input type="checkbox" checked={s.reopen_after_wrong} onChange={(e) => setS({ ...s, reopen_after_wrong: e.target.checked })} className="h-4 w-4 accent-[#d08873]" />
          Reopen buzzer after a wrong answer
        </label>
        <div className="sm:col-span-2"><ErrorText>{error}</ErrorText></div>
        {msg && <p className="text-sm text-good sm:col-span-2">{msg}</p>}
        <div className="sm:col-span-2"><Button type="submit">Save settings</Button></div>
      </form>
    </Card>
  );
}
