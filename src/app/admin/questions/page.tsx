"use client";
import { useCallback, useEffect, useState } from "react";
import { CsvImport } from "@/components/admin/CsvImport";
import { QuestionManager } from "@/components/admin/QuestionManager";
import { ErrorText } from "@/components/ui/ErrorText";
import { api } from "@/lib/api";
import type { AdminQuestion } from "@/lib/types";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
  const [error, setError] = useState("");

  const load = useCallback(
    () => api<AdminQuestion[]>("/api/admin/questions").then(setQuestions, (e: Error) => setError(e.message)),
    [],
  );
  useEffect(() => {
    load();
  }, [load]);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <ErrorText>{error}</ErrorText>
      <QuestionManager questions={questions} onChange={load} />
      <CsvImport onImported={load} />
    </main>
  );
}
