import type { PositionNum } from "./positions";

export interface LineupEntry {
  position: PositionNum;
  playerName: string;
}

export interface TeamLineup {
  teamId: string;
  entries: LineupEntry[];
}

export interface LineupsData {
  teams: Record<string, LineupEntry[]>;
  updatedAt?: string;
}
