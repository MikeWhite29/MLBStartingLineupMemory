import { useState, useMemo } from "react";
import { TEAMS } from "@/data/teams";
import { POSITIONS, getPositionShort } from "@/data/positions";
import type { LineupEntry } from "@/data/types";

interface QuizProps {
  getEntriesForTeam: (teamId: string) => LineupEntry[];
  filterDivision?: string | null;
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.]/g, "")
    .trim();
}

function isCorrect(guess: string, actual: string): boolean {
  const g = normalize(guess);
  const a = normalize(actual);
  if (g === a) return true;
  const aParts = a.split(" ");
  const gParts = g.split(" ");
  if (aParts.length >= 2 && gParts.length >= 2) {
    const lastMatch = aParts[aParts.length - 1] === gParts[gParts.length - 1];
    const firstMatch = aParts[0] === gParts[0] || (aParts[0].startsWith(gParts[0]) || gParts[0].startsWith(aParts[0]));
    if (lastMatch && firstMatch) return true;
  }
  return a.includes(g) && g.length >= 3;
}

export function Quiz({ getEntriesForTeam, filterDivision }: QuizProps) {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);

  const questions = useMemo(() => {
    let teams = TEAMS;
    if (filterDivision) {
      const [league, div] = filterDivision.split(" ");
      teams = TEAMS.filter((t) => t.league === league && t.division === div);
    }
    const out: { teamId: string; teamName: string; position: number; positionLabel: string; answer: string }[] = [];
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
          answer: e.playerName,
        });
      }
    }
    return out;
  }, [getEntriesForTeam, filterDivision]);

  if (questions.length === 0) {
    return (
      <div className="section">
        <p>No lineup data yet. Import CSV or add lineups in Roster view.</p>
      </div>
    );
  }

  const q = questions[index % questions.length];

  const handleCheck = () => {
    setResult(isCorrect(guess, q.answer) ? "correct" : "incorrect");
  };

  const handleNext = () => {
    setIndex((i) => (i + 1) % questions.length);
    setGuess("");
    setResult(null);
  };

  return (
    <div className="section">
      <div className="quiz-question">
        <div className="prompt">
          Who is the <strong>{q.positionLabel}</strong> for the <strong>{q.teamName}</strong>?
        </div>
        <div className="quiz-answer">
          <input
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCheck()}
            placeholder="Player name"
            disabled={result !== null}
          />
          {result === null ? (
            <button type="button" className="primary" onClick={handleCheck}>
              Check
            </button>
          ) : (
            <>
              <span className={`quiz-feedback ${result}`}>
                {result === "correct" ? "Correct!" : `Wrong. Answer: ${q.answer}`}
              </span>
              <button type="button" onClick={handleNext}>Next</button>
            </>
          )}
        </div>
      </div>
      <div style={{ marginTop: "1rem", color: "#666" }}>
        {index + 1} / {questions.length}
      </div>
    </div>
  );
}
