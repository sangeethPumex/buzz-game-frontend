import type { PublicQuestion, Snapshot } from "@/lib/types";

interface Props {
  question: PublicQuestion | null;
  reveal: Snapshot["reveal"];
  big?: boolean;
}

/** Question text plus MCQ options; highlights the correct option once revealed. */
export function QuestionCard({ question, reveal, big = false }: Props) {
  if (!question) return null;
  return (
    <div className="space-y-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
        Question {question.number} of {question.total} · {question.points} pts
      </p>
      <h2 className={`font-semibold leading-snug ${big ? "text-6xl" : "text-2xl"}`}>{question.body}</h2>
      {question.options && (
        <ol className={`grid gap-3 ${big ? "grid-cols-2 text-4xl" : "text-base"}`}>
          {question.options.map((o, i) => {
            const correct = reveal?.correct_index === i;
            return (
              <li
                key={i}
                className={`flex items-center gap-3 rounded-sd border px-4 py-2.5 font-medium ${
                  correct ? "border-good bg-good text-white" : "border-line bg-surface"
                }`}
              >
                <span className="font-semibold">{String.fromCharCode(65 + i)}</span>
                {o}
              </li>
            );
          })}
        </ol>
      )}
      {reveal?.answer && (
        <p className="rounded-sd bg-good px-4 py-3 font-bold text-white">Answer: {reveal.answer}</p>
      )}
    </div>
  );
}
