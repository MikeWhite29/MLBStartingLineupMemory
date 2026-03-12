import type { LineupEntry } from "@/data/types";
import { POSITIONS } from "@/data/positions";

interface LineupGridProps {
  entries: LineupEntry[];
  editable?: boolean;
  onPlayerChange?: (position: number, playerName: string) => void;
}

export function LineupGrid({ entries, editable, onPlayerChange }: LineupGridProps) {
  const byPos = new Map(entries.map((e) => [e.position, e]));

  return (
    <div className="grid-10">
      {POSITIONS.map((pos) => {
        const entry = byPos.get(pos.num);
        const playerName = entry?.playerName ?? "";
        return (
          <div key={pos.num} className="position-cell">
            <label>{pos.label}</label>
            {editable && onPlayerChange ? (
              <input
                type="text"
                value={playerName}
                onChange={(e) => onPlayerChange(pos.num, e.target.value)}
                placeholder="Enter player"
              />
            ) : (
              <div style={{ minHeight: "1.5rem" }}>{playerName || "—"}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
