import { useCallback, useEffect, useState } from "react";
import type { LineupsData, LineupEntry } from "@/data/types";
import { loadLineups, saveLineups } from "@/data/storage";
import { POSITION_NUMS } from "@/data/positions";
export function useLineups() {
  const [data, setData] = useState<LineupsData>({ teams: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLineups().then((d) => {
      setData(d);
      setLoading(false);
    });
  }, []);

  const persist = useCallback(async (next: LineupsData) => {
    setData(next);
    await saveLineups(next);
  }, []);

  const getEntriesForTeam = useCallback(
    (teamId: string): LineupEntry[] => {
      const entries = data.teams[teamId];
      if (!entries?.length) {
        return POSITION_NUMS.map((position) => ({ position, playerName: "" }));
      }
      const byPos = new Map(entries.map((e) => [e.position, e]));
      return POSITION_NUMS.map((position) => ({
        position,
        playerName: byPos.get(position)?.playerName ?? "",
      }));
    },
    [data.teams]
  );

  const setEntriesForTeam = useCallback(
    async (teamId: string, entries: LineupEntry[]) => {
      const filtered = entries.filter((e) => e.playerName.trim());
      const next: LineupsData = {
        ...data,
        teams: {
          ...data.teams,
          [teamId]: filtered.length ? filtered : [],
        },
        updatedAt: new Date().toISOString(),
      };
      await persist(next);
    },
    [data, persist]
  );

  const setPlayer = useCallback(
    async (teamId: string, position: number, playerName: string) => {
      const current = getEntriesForTeam(teamId);
      const next = current.map((e) =>
        e.position === position ? { ...e, playerName } : e
      );
      await setEntriesForTeam(teamId, next);
    },
    [getEntriesForTeam, setEntriesForTeam]
  );

  const replaceAll = useCallback(
    async (newData: LineupsData) => {
      await persist({ ...newData, updatedAt: new Date().toISOString() });
    },
    [persist]
  );

  const hasAnyData = Object.keys(data.teams).length > 0;

  return {
    data,
    loading,
    getEntriesForTeam,
    setEntriesForTeam,
    setPlayer,
    replaceAll,
    hasAnyData,
  };
}
