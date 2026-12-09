"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ErrorText } from "@/components/ui/ErrorText";
import { Input, Textarea } from "@/components/ui/Field";
import { api } from "@/lib/api";
import type { AdminQuestion } from "@/lib/types";

const blank: Omit<AdminQuestion, "id" | "order_no"> = {
  type: "text", body: "", options: ["", ""], correct_index: 0, answer: "", points: 10, arm_delay_ms: 1500,
};

interface Props {
  initial?: AdminQuestion;
  onDone: () => void;
}

export function QuestionForm({ initial, onDone }: Props) {
  const [q, setQ] = useState({ ...blank, ...initial, options: initial?.options ?? blank.options });
  const [error, setError] = useState("");
  const opts = q.options ?? [];
  const setOpt = (i: number, v: string) => setQ({ ...q, options: opts.map((o, j) => (j === i ? v : o)) });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = q.type === "mcq" ? q : { ...q, options: undefined, correct_index: undefined };
    try {
      if (initial) await api(`/api/admin/questions/${initial.id}`, "PUT", body);
      else await api("/api/admin/questions", "POST", body);
      onDone();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-sd border border-line bg-tint p-4">
      <div className="flex gap-4 font-semibold">
        {(["text", "mcq"] as const).map((t) => (
          <label key={t} className="flex items-center gap-2">
            <input type="radio" checked={q.type === t} onChange={() => setQ({ ...q, type: t })} />
            {t === "text" ? "Text" : "Multiple choice"}
          </label>
        ))}
      </div>
      <Textarea label="Question" value={q.body} onChange={(e) => setQ({ ...q, body: e.target.value })} rows={2} required />
      {q.type === "text" ? (
        <Input label="Answer (admin only, optional)" value={q.answer ?? ""} onChange={(e) => setQ({ ...q, answer: e.target.value })} />
      ) : (
        <div className="space-y-2">
          {opts.map((o, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type="radio" name="correct" checked={q.correct_index === i} onChange={() => setQ({ ...q, correct_index: i })} aria-label={`Option ${i + 1} is correct`} />
              <input value={o} onChange={(e) => setOpt(i, e.target.value)} placeholder={`Option ${i + 1}`} required className="flex-1 rounded border border-line bg-surface px-2 py-1.5" />
              {opts.length > 2 && (
                <Button type="button" size="sm" variant="secondary" onClick={() => setQ({ ...q, options: opts.filter((_, j) => j !== i), correct_index: 0 })}>Remove</Button>
              )}
            </div>
          ))}
          {opts.length < 6 && <Button type="button" size="sm" variant="secondary" onClick={() => setQ({ ...q, options: [...opts, ""] })}>+ Option</Button>}
          <p className="text-xs text-muted">Select the radio next to the correct option.</p>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <Input label="Points" type="number" min={0} value={q.points} onChange={(e) => setQ({ ...q, points: Number(e.target.value) })} />
        <Input label="Arm delay (ms)" type="number" min={0} value={q.arm_delay_ms} onChange={(e) => setQ({ ...q, arm_delay_ms: Number(e.target.value) })} />
      </div>
      <ErrorText>{error}</ErrorText>
      <div className="flex gap-2">
        <Button type="submit">{initial ? "Save" : "Add question"}</Button>
        <Button type="button" variant="secondary" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  );
}
