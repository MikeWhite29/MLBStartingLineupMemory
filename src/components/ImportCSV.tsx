import { useRef, useState } from "react";
import { parseCSV, mergeLineups, keepOnlyCanonicalTeams } from "@/data/csvImport";
import { CANONICAL_TEAM_IDS, getTeamById } from "@/data/teams";
import type { LineupsData } from "@/data/types";

interface ImportCSVProps {
  currentData: LineupsData;
  onImport: (data: LineupsData) => void | Promise<void>;
}

type MessageType = "success" | "error" | "info";

export function ImportCSV({ currentData, onImport }: ImportCSVProps) {
  const [message, setMessage] = useState<{ type: MessageType; text: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const fileList = input.files;
    if (!fileList?.length) return;

    const files = Array.from(fileList);
    setMessage({ type: "info", text: `Reading ${files.length} file${files.length !== 1 ? "s" : ""}…` });

    try {
      const results: LineupsData[] = [];
      for (const file of files) {
        const text = await file.text();
        const parsed = parseCSV(text, file.name);
        results.push(parsed);
      }
      const merged = mergeLineups(currentData, ...results);
      const normalized = keepOnlyCanonicalTeams(merged);
      const teamCount = Object.keys(normalized.teams).length;
      await onImport(normalized);
      const missingIds = [...CANONICAL_TEAM_IDS].filter((id) => !normalized.teams[id]);
      const missingNames = missingIds.map((id) => getTeamById(id)?.name).filter(Boolean);
      let text = `Imported ${teamCount} team${teamCount !== 1 ? "s" : ""} from ${files.length} file${files.length !== 1 ? "s" : ""}.`;
      if (missingNames.length > 0) {
        text += ` Missing: ${missingNames.join(", ")}. Check that your CSV uses a recognized abbreviation (e.g. TB or TBR, WSH or WAS) for that team.`;
      }
      setMessage({ type: "success", text });
    } catch (err) {
      const text = err instanceof Error ? err.message : String(err);
      setMessage({ type: "error", text: `Import failed: ${text}` });
    } finally {
      input.value = "";
    }
  };

  const triggerFileInput = () => {
    inputRef.current?.click();
  };

  const messageStyles: Record<MessageType, React.CSSProperties> = {
    error: { backgroundColor: "#ffebee", color: "#c62828" },
    success: { backgroundColor: "#e8f5e9", color: "#2e7d32" },
    info: { backgroundColor: "#e3f2fd", color: "#1565c0" },
  };

  return (
    <div className="section">
      <h3 style={{ marginTop: 0 }}>Import from CSV</h3>
      <p style={{ color: "#666", marginBottom: "1rem" }}>
        Use division CSV files with headers: Team, Ace (SP), C, 1B, 2B, 3B, SS, LF, CF, RF, DH. One row per team.
      </p>
      <div className="import-zone">
        <input
          ref={inputRef}
          id="csv-import"
          type="file"
          accept=".csv,text/csv,application/csv,text/plain"
          multiple
          onChange={handleFile}
          style={{ position: "absolute", width: 0, height: 0, opacity: 0, pointerEvents: "none" }}
          aria-hidden
        />
        <button type="button" onClick={triggerFileInput} className="primary">
          Choose CSV file(s)
        </button>
        <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "#666" }}>
          Or click the button above to select one or more division CSV files (UTF-8).
        </p>
      </div>
      {message && (
        <p
          style={{
            marginTop: "1rem",
            padding: "0.75rem",
            borderRadius: "6px",
            ...messageStyles[message.type],
          }}
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
