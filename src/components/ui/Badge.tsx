const tones = {
  neutral: "bg-tint text-sub",
  yellow: "bg-accent text-ink",
  green: "bg-good text-white",
  red: "bg-bad text-white",
  blue: "bg-info text-white",
} as const;

export function Badge({ tone = "neutral", children }: { tone?: keyof typeof tones; children: React.ReactNode }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${tones[tone]}`}>{children}</span>;
}
