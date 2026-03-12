import type { PositionNum } from "./positions";
import { CSV_HEADER_TO_POSITION } from "./positions";
import { resolveTeamIdFromAbbrev, CANONICAL_TEAM_IDS } from "./teams";
import type { LineupsData } from "./types";

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (c === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += c;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Parse division from filename, e.g. "260311_GeminiAL_East2026..." -> "AL East"
 */
export function parseDivisionFromFilename(filename: string): { league: "AL" | "NL"; division: "East" | "Central" | "West" } | null {
  const upper = filename.toUpperCase();
  const al = upper.includes("AL_") || upper.includes("AL ");
  const nl = upper.includes("NL_") || upper.includes("NL ");
  const east = upper.includes("EAST");
  const central = upper.includes("CENTRAL");
  const west = upper.includes("WEST");
  const league = al ? "AL" : nl ? "NL" : null;
  const division = east ? "East" : central ? "Central" : west ? "West" : null;
  if (league && division) return { league, division };
  return null;
}

/**
 * Parse CSV text (UTF-8). First row = headers (Team, Ace (SP), C, ...).
 * Returns partial LineupsData keyed by team id (from abbreviation).
 * Optional filename is used to infer division for ambiguous abbrevs (e.g. LA → LAA in AL West, LAD in NL West).
 */
export function parseCSV(csvText: string, filename?: string): LineupsData {
  const lines = csvText.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (lines.length < 2) return { teams: {} };

  const divisionLabel = filename ? divisionFromFilename(filename) : null;

  const headerLine = lines[0];
  const headers = parseCSVLine(headerLine);
  const teamCol = headers.findIndex((h) => h === "Team");
  const posCols: { col: number; pos: PositionNum }[] = [];
  for (const [key, pos] of Object.entries(CSV_HEADER_TO_POSITION)) {
    const idx = headers.findIndex((h) => h === key);
    if (idx >= 0) posCols.push({ col: idx, pos });
  }
  if (teamCol < 0 || posCols.length === 0) return { teams: {} };

  const teams: Record<string, { position: PositionNum; playerName: string }[]> = {};
  for (let i = 1; i < lines.length; i++) {
    const cells = parseCSVLine(lines[i]);
    const abbrev = cells[teamCol]?.trim();
    if (!abbrev) continue;
    const teamId = resolveTeamIdFromAbbrev(abbrev, divisionLabel);
    if (!teamId) continue;
    const entries = posCols
      .map(({ col, pos }) => ({ position: pos, playerName: (cells[col] ?? "").trim() }))
      .filter((e) => e.playerName);
    if (entries.length) teams[teamId] = entries;
  }

  return { teams, updatedAt: new Date().toISOString() };
}

function divisionFromFilename(filename: string): string | null {
  const parsed = parseDivisionFromFilename(filename);
  return parsed ? `${parsed.league} ${parsed.division}` : null;
}

/**
 * Merge multiple LineupsData into one (later data overwrites by teamId).
 */
export function mergeLineups(...datas: LineupsData[]): LineupsData {
  const teams: Record<string, { position: PositionNum; playerName: string }[]> = {};
  let updatedAt: string | undefined;
  for (const data of datas) {
    if (data.updatedAt) updatedAt = data.updatedAt;
    for (const [teamId, entries] of Object.entries(data.teams)) {
      teams[teamId] = entries;
    }
  }
  return { teams, updatedAt };
}

/**
 * Keep only the 30 canonical team ids. Drops any stray key from old imports or unknown CSV values.
 */
export function keepOnlyCanonicalTeams(data: LineupsData): LineupsData {
  const teams: Record<string, { position: PositionNum; playerName: string }[]> = {};
  for (const id of CANONICAL_TEAM_IDS) {
    if (data.teams[id]) teams[id] = data.teams[id];
  }
  return { teams, updatedAt: data.updatedAt };
}
