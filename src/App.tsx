import { useState } from "react";
import { useLineups } from "@/hooks/useLineups";
import { TeamSelector } from "@/components/TeamSelector";
import { LineupGrid } from "@/components/LineupGrid";
import { Flashcard } from "@/components/Flashcard";
import { Quiz } from "@/components/Quiz";
import { ImportCSV } from "@/components/ImportCSV";
import { getTeamById } from "@/data/teams";

type Tab = "roster" | "flashcards" | "quiz" | "import";

export default function App() {
  const [tab, setTab] = useState<Tab>("roster");
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const [flashcardDivision, setFlashcardDivision] = useState<string | null>(null);
  const [quizDivision, setQuizDivision] = useState<string | null>(null);

  const {
    data,
    loading,
    getEntriesForTeam,
    setPlayer,
    replaceAll,
  } = useLineups();

  const selectedTeam = selectedTeamId ? getTeamById(selectedTeamId) : null;
  const entries = selectedTeamId ? getEntriesForTeam(selectedTeamId) : [];

  if (loading) {
    return (
      <div className="app">
        <p>Loading…</p>
      </div>
    );
  }

  return (
    <div className="app">
      <h1 style={{ marginTop: 0 }}>MLB Starting Lineup Memory</h1>
      <div className="tabs">
        <button
          type="button"
          className={tab === "roster" ? "active" : ""}
          onClick={() => setTab("roster")}
        >
          Roster
        </button>
        <button
          type="button"
          className={tab === "flashcards" ? "active" : ""}
          onClick={() => setTab("flashcards")}
        >
          Flashcards
        </button>
        <button
          type="button"
          className={tab === "quiz" ? "active" : ""}
          onClick={() => setTab("quiz")}
        >
          Quiz
        </button>
        <button
          type="button"
          className={tab === "import" ? "active" : ""}
          onClick={() => setTab("import")}
        >
          Import CSV
        </button>
      </div>

      {tab === "roster" && (
        <div className="section">
          <h2 style={{ marginTop: 0 }}>View &amp; edit lineup</h2>
          <div style={{ marginBottom: "1rem" }}>
            <TeamSelector
              value={selectedTeamId}
              onChange={(t) => setSelectedTeamId(t.id)}
              byDivision
            />
          </div>
          {selectedTeam && (
            <>
              <h3>{selectedTeam.name}</h3>
              <LineupGrid
                entries={entries}
                editable
                onPlayerChange={(position, playerName) =>
                  setPlayer(selectedTeam.id, position, playerName)
                }
              />
            </>
          )}
        </div>
      )}

      {tab === "flashcards" && (
        <>
          <div className="section" style={{ marginBottom: "1rem" }}>
            <label>
              Filter by division:{" "}
              <select
                value={flashcardDivision ?? ""}
                onChange={(e) => setFlashcardDivision(e.target.value || null)}
              >
                <option value="">All</option>
                <option value="AL East">AL East</option>
                <option value="AL Central">AL Central</option>
                <option value="AL West">AL West</option>
                <option value="NL East">NL East</option>
                <option value="NL Central">NL Central</option>
                <option value="NL West">NL West</option>
              </select>
            </label>
          </div>
          <Flashcard
            getEntriesForTeam={getEntriesForTeam}
            filterDivision={flashcardDivision}
          />
        </>
      )}

      {tab === "quiz" && (
        <>
          <div className="section" style={{ marginBottom: "1rem" }}>
            <label>
              Filter by division:{" "}
              <select
                value={quizDivision ?? ""}
                onChange={(e) => setQuizDivision(e.target.value || null)}
              >
                <option value="">All</option>
                <option value="AL East">AL East</option>
                <option value="AL Central">AL Central</option>
                <option value="AL West">AL West</option>
                <option value="NL East">NL East</option>
                <option value="NL Central">NL Central</option>
                <option value="NL West">NL West</option>
              </select>
            </label>
          </div>
          <Quiz
            getEntriesForTeam={getEntriesForTeam}
            filterDivision={quizDivision}
          />
        </>
      )}

      {tab === "import" && (
        <ImportCSV currentData={data} onImport={replaceAll} />
      )}
    </div>
  );
}
