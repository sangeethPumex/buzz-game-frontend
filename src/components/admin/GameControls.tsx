import { BuzzWinner } from "@/components/game/BuzzWinner";
import { PhaseBadge } from "@/components/game/PhaseBadge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { Snapshot } from "@/lib/types";

interface Props {
  snap: Snapshot;
  send: (type: string, data?: unknown) => void;
}

/** Shows only the actions that make sense for the current phase, with one clear primary step. */
export function GameControls({ snap, send }: Props) {
  const { phase, current } = snap;
  const wrong = snap.last_judge?.correct === false;
  const nextTeam = snap.queue?.[0]; // undefined on a backend older than the buzz queue
  const hint =
    phase === "LOBBY" ? "Wait for teams to join, then start the game."
    : phase === "QUESTION_PENDING" ? "Question is up. Buzzers unlock shortly."
    : phase === "ARMED" ? "Buzzers are open. Waiting for a team to buzz…"
    : phase === "BUZZED" ? `${snap.buzzed?.name ?? "A team"} buzzed first. Hear their answer, then judge it.`
    : phase === "JUDGED" ? (wrong
      ? (nextTeam ? `Marked wrong. ${nextTeam.name} buzzed next: pass the question to them.` : "Marked wrong. Reopen the buzzer or move on.")
      : "Marked correct. Move on when ready.")
    : "Game over. Final scores are showing on every screen.";

  return (
    <Card title="Game controls">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <PhaseBadge phase={phase} />
          <p className="text-sm text-muted">{hint}</p>
        </div>

        {current && (
          <div className="rounded-sd bg-tint p-3">
            <p className="font-medium">{current.body}</p>
            {current.type === "mcq" && (
              <p className="text-sm text-good">Correct: {String.fromCharCode(65 + (current.correct_index ?? 0))} — {current.options?.[current.correct_index ?? 0]}</p>
            )}
            {current.answer && <p className="text-sm text-good">Answer: {current.answer}</p>}
          </div>
        )}

        <BuzzWinner snap={snap} />

        <div className="flex flex-wrap items-center gap-2">
          {phase === "LOBBY" && <Button size="lg" onClick={() => send("start")}>Start game</Button>}

          {phase === "BUZZED" && (
            <>
              <Button size="lg" variant="success" onClick={() => send("judge", { correct: true })}>Correct</Button>
              <Button size="lg" variant="danger" onClick={() => send("judge", { correct: false })}>Wrong</Button>
            </>
          )}

          {phase === "JUDGED" && (
            <>
              {wrong && nextTeam && <Button size="lg" onClick={() => send("pass_next")}>Pass to {nextTeam.name}</Button>}
              <Button size="lg" variant={wrong && nextTeam ? "secondary" : "primary"} onClick={() => send("next")}>Next question</Button>
              {wrong && !nextTeam && <Button variant="secondary" onClick={() => send("reopen_buzzer")}>Reopen buzzer</Button>}
              {wrong && nextTeam && <Button variant="secondary" onClick={() => send("reopen_buzzer")}>Reopen for all</Button>}
            </>
          )}

          {(phase === "QUESTION_PENDING" || phase === "ARMED") && (
            <Button variant="secondary" onClick={() => send("next")}>Skip to next question</Button>
          )}

          {phase !== "LOBBY" && phase !== "ENDED" && (
            <Button
              variant="outlineDanger"
              onClick={() => confirm("End the game now and show the final scores to everyone?") && send("end_game")}
            >
              End game
            </Button>
          )}

          {current && phase !== "LOBBY" && phase !== "ENDED" && (
            <Button variant="secondary" disabled={!!snap.reveal} onClick={() => send("reveal")}>
              {snap.reveal ? "Answer shown" : "Reveal answer"}
            </Button>
          )}
        </div>

        {phase !== "LOBBY" && (
          <div className="border-t border-line pt-3">
            <button
              className="text-xs text-bad hover:underline"
              onClick={() => confirm("Reset scores and return to the lobby?") && send("reset_game")}
            >
              Reset game…
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
