import { Badge } from "@/components/ui/Badge";
import type { Phase } from "@/lib/types";

const map: Record<Phase, { label: string; tone: "neutral" | "yellow" | "green" | "red" | "blue" }> = {
  LOBBY: { label: "Lobby", tone: "neutral" },
  QUESTION_PENDING: { label: "Get ready…", tone: "blue" },
  ARMED: { label: "Buzzers open", tone: "green" },
  BUZZED: { label: "Buzzed!", tone: "yellow" },
  JUDGED: { label: "Judged", tone: "neutral" },
  ENDED: { label: "Game over", tone: "red" },
};

export function PhaseBadge({ phase }: { phase: Phase }) {
  const { label, tone } = map[phase];
  return <Badge tone={tone}>{label}</Badge>;
}
