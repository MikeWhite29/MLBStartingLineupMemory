# MLB Starting Lineup Memory

Desktop app to memorize all 30 MLB teams’ starting lineups (10 positions: Pitcher through DH). Built with Tauri 2 + React + TypeScript.

## Features

- **Roster** – View and edit each team’s lineup by position (Ace/SP, C, 1B, 2B, 3B, SS, LF, CF, RF, DH).
- **Flashcards** – “Who is the [position] for [team]?” with optional division filter.
- **Quiz** – Type the player name; get immediate correct/incorrect feedback.
- **Import CSV** – Load your division CSV files (UTF-8) with headers: `Team, Ace (SP), C, 1B, 2B, 3B, SS, LF, CF, RF, DH`. One row per team.

Data is stored in the app data directory (desktop) or `localStorage` (browser).

## Prerequisites

- **Node.js** 18+
- **Rust** (for Tauri desktop build): [rustup](https://rustup.rs/)
- **Tauri system deps**: [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)

## Setup

```bash
npm install
```

## Run

**Web (dev)** – no Rust needed:

```bash
npm run dev
```

**Desktop (Tauri)**:

```bash
npm run tauri dev
```

**Build desktop app**:

```bash
npm run tauri build
```

Optional: add app icons with `npm run tauri icon path/to/icon.png` (e.g. 1024×1024 PNG), then rebuild.

## Importing your CSVs

1. Open the **Import CSV** tab.
2. Select one or more division CSV files (UTF-8, same header row as above).
3. Data is merged with existing lineups and saved automatically.

File names can include division (e.g. `AL East`, `NL Central`) for reference; the app matches teams by the `Team` column abbreviation (e.g. CLE, ATL).
