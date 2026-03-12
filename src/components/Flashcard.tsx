import { useState, useMemo } from "react";
import { TEAMS } from "@/data/teams";
import { POSITIONS, getPositionShort } from "@/data/positions";
import type { LineupEntry } from "@/data/types";

interface FlashcardProps {
  getEntriesForTeam: (teamId: string) => LineupEntry[];
  filterDivision?: string | null;
}

export function Flashcard({ getEntriesForTeam, filterDivision }: FlashcardProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const cards = useMemo(() => {
    let teams = TEAMS;
    if (filterDivision) {
      const [league, div] = filterDivision.split(" ");
      teams = TEAMS.filter((t) => t.league === league && t.division === div);
    }
    const out: { teamId: string; teamName: string; position: number; positionLabel: string }[] = [];
    for (const team of teams) {
      const entries = getEntriesForTeam(team.id);
      for (const e of entries) {
        if (!e.playerName.trim()) continue;
        const pos = POSITIONS.find((p) => p.num === e.position);
        out.push({
          teamId: team.id,
          teamName: team.name,
          position: e.position,
          positionLabel: pos?.label ?? getPositionShort(e.position),
        });
      }
    }
    return out;
  }, [getEntriesForTeam, filterDivision]);

  if (cards.length === 0) {
    return (
      <div className="section">
        <p>No lineup data yet. Import CSV or add lineups in Roster view.</p>
      </div>
    );
  }

  const card = cards[index % cards.length];
  const entries = getEntriesForTeam(card.teamId);
  const entry = entries.find((e) => e.position === card.position);
  const answer = entry?.playerName ?? "—";

  return (
    <div className="section">
      <div className="flashcard">
        <div className="prompt">
          Who is the <strong>{card.positionLabel}</strong> for the <strong>{card.teamName}</strong>?
        </div>
        {revealed ? (
          <div className="answer">{answer}</div>
        ) : (
          <button type="button" className="primary" onClick={() => setRevealed(true)}>
            Show answer
          </button>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
        <button type="button" onClick={() => { setIndex((i) => (i - 1 + cards.length) % cards.length); setRevealed(false); }}>
          Previous
        </button>
        <span>{index + 1} / {cards.length}</span>
        <button type="button" onClick={() => { setIndex((i) => (i + 1) % cards.length); setRevealed(false); }}>
          Next
        </button>
      </div>
    </div>
  );
}
