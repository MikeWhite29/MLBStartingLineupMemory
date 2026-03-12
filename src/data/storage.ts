import type { LineupsData } from "./types";

const STORAGE_KEY = "mlb-lineups";

export function getEmptyLineups(): LineupsData {
  return { teams: {}, updatedAt: undefined };
}

/** Load from localStorage (browser / dev). */
export function loadFromLocalStorage(): LineupsData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getEmptyLineups();
    const data = JSON.parse(raw) as LineupsData;
    if (data && typeof data.teams === "object") return data;
  } catch {
    // ignore
  }
  return getEmptyLineups();
}

/** Save to localStorage (browser / dev). */
export function saveToLocalStorage(data: LineupsData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

/** Load from Tauri fs (desktop). Uses $APPDATA/lineups.json. */
export async function loadFromTauriFs(): Promise<LineupsData> {
  try {
    const { readTextFile, exists, BaseDirectory } = await import("@tauri-apps/plugin-fs");
    const path = "lineups.json";
    const ok = await exists(path, { baseDir: BaseDirectory.AppData });
    if (!ok) return getEmptyLineups();
    const text = await readTextFile(path, { baseDir: BaseDirectory.AppData });
    const data = JSON.parse(text) as LineupsData;
    if (data && typeof data.teams === "object") return data;
  } catch {
    // ignore
  }
  return getEmptyLineups();
}

/** Save to Tauri fs (desktop). */
export async function saveToTauriFs(data: LineupsData): Promise<void> {
  try {
    const { writeTextFile, exists, mkdir, BaseDirectory } = await import("@tauri-apps/plugin-fs");
    const path = "lineups.json";
    const appData = ".";
    if (!(await exists(appData, { baseDir: BaseDirectory.AppData }))) {
      await mkdir(appData, { baseDir: BaseDirectory.AppData, recursive: true });
    }
    await writeTextFile(path, JSON.stringify(data, null, 2), {
      baseDir: BaseDirectory.AppData,
    });
  } catch (e) {
    console.error("saveToTauriFs", e);
  }
}

/** Detect if we're running inside Tauri. */
export function isTauri(): boolean {
  return typeof window !== "undefined" && !! (window as unknown as { __TAURI__?: unknown }).__TAURI__;
}

/** Load lineups: Tauri fs if in Tauri, else localStorage. */
export async function loadLineups(): Promise<LineupsData> {
  if (isTauri()) return loadFromTauriFs();
  return Promise.resolve(loadFromLocalStorage());
}

/** Save lineups: Tauri fs if in Tauri, else localStorage. */
export async function saveLineups(data: LineupsData): Promise<void> {
  if (isTauri()) await saveToTauriFs(data);
  else saveToLocalStorage(data);
}
