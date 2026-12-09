/** Bold team name in the team's colour. `colors` comes from teamColors(). */
export function TeamName({ id, name, colors }: { id: string; name: string; colors: Record<string, string> }) {
  return <strong className="font-bold" style={{ color: colors[id] }}>{name}</strong>;
}
