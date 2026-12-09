"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorText } from "@/components/ui/ErrorText";
import { api } from "@/lib/api";
import type { AdminQuestion } from "@/lib/types";
import { QuestionForm } from "./QuestionForm";

/** Pure list editor: parent supplies the list and refetches in `onChange`. */
export function QuestionManager({ questions, onChange }: { questions: AdminQuestion[]; onChange: () => void }) {
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [error, setError] = useState("");

  const run = (p: Promise<unknown>) => p.then(() => setError(""), (e: Error) => setError(e.message)).then(onChange);
  const move = (i: number, d: number) => {
    const ids = questions.map((q) => q.id);
    [ids[i], ids[i + d]] = [ids[i + d], ids[i]];
    return run(api("/api/admin/questions/reorder", "POST", { ids }));
  };

  return (
    <Card title={`Questions (${questions.length})`}>
      <ErrorText>{error}</ErrorText>
      <ol className="space-y-2">
        {questions.map((q, i) =>
          editing === q.id ? (
            <li key={q.id}><QuestionForm initial={q} onDone={() => { setEditing(null); onChange(); }} /></li>
          ) : (
            <li key={q.id} className="flex items-center gap-2 rounded-sd bg-tint p-3">
              <span className="text-sm font-medium text-muted">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{q.body}</p>
                <p className="text-xs text-muted">{q.type.toUpperCase()} · {q.points} pts · {q.arm_delay_ms}ms</p>
              </div>
              <Button size="sm" variant="secondary" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">Up</Button>
              <Button size="sm" variant="secondary" disabled={i === questions.length - 1} onClick={() => move(i, 1)} aria-label="Move down">Down</Button>
              <Button size="sm" variant="secondary" onClick={() => setEditing(q.id)}>Edit</Button>
              <Button size="sm" variant="outlineDanger" onClick={() => confirm("Delete this question?") && run(api(`/api/admin/questions/${q.id}`, "DELETE"))}>Delete</Button>
            </li>
          ),
        )}
      </ol>
      <div className="mt-3">
        {editing === "new" ? <QuestionForm onDone={() => { setEditing(null); onChange(); }} /> : <Button onClick={() => setEditing("new")}>+ Add question</Button>}
      </div>
    </Card>
  );
}
