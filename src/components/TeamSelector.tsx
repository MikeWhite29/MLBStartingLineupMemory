import type { TeamInfo } from "@/data/teams";
import { TEAMS } from "@/data/teams";

interface TeamSelectorProps {
  value: string | null;
  onChange: (team: TeamInfo) => void;
  byDivision?: boolean;
}

export function TeamSelector({ value, onChange, byDivision }: TeamSelectorProps) {
  if (byDivision) {
    const divisions = ["AL East", "AL Central", "AL West", "NL East", "NL Central", "NL West"] as const;
    return (
      <div>
        {divisions.map((div) => {
          const [league, divName] = div.split(" ");
          const teams = TEAMS.filter(
            (t) => t.league === league && t.division === divName
          );
          return (
            <div key={div} style={{ marginBottom: "1rem" }}>
              <strong style={{ display: "block", marginBottom: "0.5rem" }}>{div}</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {teams.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChange(t)}
                    className={value === t.id ? "primary" : ""}
                  >
                    {t.abbreviation}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <select
      value={value ?? ""}
      onChange={(e) => {
        const t = TEAMS.find((x) => x.id === e.target.value);
        if (t) onChange(t);
      }}
    >
      <option value="">Select team</option>
      {TEAMS.map((t) => (
        <option key={t.id} value={t.id}>
          {t.abbreviation} – {t.name}
        </option>
      ))}
    </select>
  );
}
