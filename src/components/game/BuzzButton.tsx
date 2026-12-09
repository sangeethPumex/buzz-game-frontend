import { useCountdown } from "@/hooks/useCountdown";
import type { Phase, You } from "@/lib/types";

interface Props {
  phase: Phase;
  you: You;
  onBuzz: () => void;
}

/** Big buzzer. Pressing during PENDING is allowed on purpose: the server records a false start. */
export function BuzzButton({ phase, you, onBuzz }: Props) {
  const lockedMs = useCountdown(you.locked_ms);
  const locked = lockedMs > 0 || you.answered;
  const live = !locked && (phase === "ARMED" || phase === "QUESTION_PENDING");

  let label = "Waiting…";
  let tone = "bg-tint text-muted";
  if (you.answered) label = "Already answered";
  else if (locked) { label = `Locked ${(lockedMs / 1000).toFixed(1)}s`; tone = "bg-bad text-white"; }
  else if (phase === "ARMED") { label = "BUZZ!"; tone = "bg-accent text-ink hover:bg-accent-hover active:scale-95"; }
  else if (phase === "QUESTION_PENDING") { label = "Wait…"; tone = "bg-tint text-sub"; }

  return (
    <div className="space-y-2 text-center">
      <button
        onClick={onBuzz}
        disabled={!live}
        className={`h-48 w-48 rounded-full text-2xl font-semibold shadow-md transition sm:h-64 sm:w-64 sm:text-3xl ${tone} disabled:cursor-not-allowed`}
      >
        {label}
      </button>
      <p className="text-xs text-muted">or press the spacebar</p>
    </div>
  );
}
