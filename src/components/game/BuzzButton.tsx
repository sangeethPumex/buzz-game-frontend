import type { You } from "@/lib/types";

/** Big buzzer. After pressing it shows the team's place until the admin resets the buzzer. */
export function BuzzButton({ you, onBuzz }: { you: You; onBuzz: () => void }) {
  const done = you.buzzed;
  return (
    <div className="space-y-2 text-center">
      <button
        onClick={onBuzz}
        disabled={done}
        className={`h-56 w-56 rounded-full text-3xl font-semibold shadow-md transition sm:h-72 sm:w-72 sm:text-4xl ${
          done ? "bg-tint text-sub" : "bg-accent text-ink hover:bg-accent-hover active:scale-95"
        } disabled:cursor-not-allowed`}
      >
        {done ? `You are #${you.pos}` : "BUZZ"}
      </button>
      <p className="text-xs text-muted">{done ? "Wait for the quiz master to reset the buzzer" : "or press the spacebar"}</p>
    </div>
  );
}
