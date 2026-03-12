export interface TeamInfo {
  id: string;
  name: string;
  abbreviation: string;
  league: "AL" | "NL";
  division: "East" | "Central" | "West";
}

/** All 30 MLB teams by division */
export const TEAMS: TeamInfo[] = [
  { id: "bal", name: "Baltimore Orioles", abbreviation: "BAL", league: "AL", division: "East" },
  { id: "bos", name: "Boston Red Sox", abbreviation: "BOS", league: "AL", division: "East" },
  { id: "nyy", name: "New York Yankees", abbreviation: "NYY", league: "AL", division: "East" },
  { id: "tb", name: "Tampa Bay Rays", abbreviation: "TB", league: "AL", division: "East" },
  { id: "tor", name: "Toronto Blue Jays", abbreviation: "TOR", league: "AL", division: "East" },
  { id: "cws", name: "Chicago White Sox", abbreviation: "CWS", league: "AL", division: "Central" },
  { id: "cle", name: "Cleveland Guardians", abbreviation: "CLE", league: "AL", division: "Central" },
  { id: "det", name: "Detroit Tigers", abbreviation: "DET", league: "AL", division: "Central" },
  { id: "kc", name: "Kansas City Royals", abbreviation: "KC", league: "AL", division: "Central" },
  { id: "min", name: "Minnesota Twins", abbreviation: "MIN", league: "AL", division: "Central" },
  { id: "hou", name: "Houston Astros", abbreviation: "HOU", league: "AL", division: "West" },
  { id: "laa", name: "Los Angeles Angels", abbreviation: "LAA", league: "AL", division: "West" },
  { id: "oak", name: "Oakland Athletics", abbreviation: "OAK", league: "AL", division: "West" },
  { id: "sea", name: "Seattle Mariners", abbreviation: "SEA", league: "AL", division: "West" },
  { id: "tex", name: "Texas Rangers", abbreviation: "TEX", league: "AL", division: "West" },
  { id: "atl", name: "Atlanta Braves", abbreviation: "ATL", league: "NL", division: "East" },
  { id: "mia", name: "Miami Marlins", abbreviation: "MIA", league: "NL", division: "East" },
  { id: "nym", name: "New York Mets", abbreviation: "NYM", league: "NL", division: "East" },
  { id: "phi", name: "Philadelphia Phillies", abbreviation: "PHI", league: "NL", division: "East" },
  { id: "wsh", name: "Washington Nationals", abbreviation: "WSH", league: "NL", division: "East" },
  { id: "chc", name: "Chicago Cubs", abbreviation: "CHC", league: "NL", division: "Central" },
  { id: "cin", name: "Cincinnati Reds", abbreviation: "CIN", league: "NL", division: "Central" },
  { id: "mil", name: "Milwaukee Brewers", abbreviation: "MIL", league: "NL", division: "Central" },
  { id: "pit", name: "Pittsburgh Pirates", abbreviation: "PIT", league: "NL", division: "Central" },
  { id: "stl", name: "St. Louis Cardinals", abbreviation: "STL", league: "NL", division: "Central" },
  { id: "ari", name: "Arizona Diamondbacks", abbreviation: "ARI", league: "NL", division: "West" },
  { id: "col", name: "Colorado Rockies", abbreviation: "COL", league: "NL", division: "West" },
  { id: "lad", name: "Los Angeles Dodgers", abbreviation: "LAD", league: "NL", division: "West" },
  { id: "sd", name: "San Diego Padres", abbreviation: "SD", league: "NL", division: "West" },
  { id: "sf", name: "San Francisco Giants", abbreviation: "SF", league: "NL", division: "West" },
];

const BY_ABBREV = new Map(TEAMS.map((t) => [t.abbreviation.toUpperCase(), t]));

/** Alternate abbreviations and full names → canonical team id (all uppercase keys) */
const NAME_OR_ABBREV_TO_ID: Record<string, string> = {
  AZ: "ari",
  ANA: "laa",
  SDP: "sd",
  SFG: "sf",
  TBR: "tb",
  WAS: "wsh",
  ARIZONA: "ari",
  "ARIZONA DIAMONDBACKS": "ari",
  DIAMONDBACKS: "ari",
  BALTIMORE: "bal",
  "BALTIMORE ORIOLES": "bal",
  ORIOLES: "bal",
  BOSTON: "bos",
  "BOSTON RED SOX": "bos",
  "RED SOX": "bos",
  "NEW YORK YANKEES": "nyy",
  YANKEES: "nyy",
  "TAMPA BAY": "tb",
  "TAMPA BAY RAYS": "tb",
  RAYS: "tb",
  TORONTO: "tor",
  "TORONTO BLUE JAYS": "tor",
  "BLUE JAYS": "tor",
  "CHICAGO WHITE SOX": "cws",
  "WHITE SOX": "cws",
  CLEVELAND: "cle",
  "CLEVELAND GUARDIANS": "cle",
  GUARDIANS: "cle",
  "INDIANS": "cle",
  DETROIT: "det",
  "DETROIT TIGERS": "det",
  TIGERS: "det",
  "KANSAS CITY": "kc",
  "KANSAS CITY ROYALS": "kc",
  ROYALS: "kc",
  MINNESOTA: "min",
  "MINNESOTA TWINS": "min",
  TWINS: "min",
  HOUSTON: "hou",
  "HOUSTON ASTROS": "hou",
  ASTROS: "hou",
  "LOS ANGELES ANGELS": "laa",
  ANGELS: "laa",
  OAKLAND: "oak",
  "OAKLAND ATHLETICS": "oak",
  ATHLETICS: "oak",
  "A'S": "oak",
  SEATTLE: "sea",
  "SEATTLE MARINERS": "sea",
  MARINERS: "sea",
  TEXAS: "tex",
  "TEXAS RANGERS": "tex",
  RANGERS: "tex",
  ATLANTA: "atl",
  "ATLANTA BRAVES": "atl",
  BRAVES: "atl",
  MIAMI: "mia",
  "MIAMI MARLINS": "mia",
  MARLINS: "mia",
  "NEW YORK METS": "nym",
  METS: "nym",
  PHILADELPHIA: "phi",
  "PHILADELPHIA PHILLIES": "phi",
  PHILLIES: "phi",
  WASHINGTON: "wsh",
  "WASHINGTON NATIONALS": "wsh",
  NATIONALS: "wsh",
  "CHICAGO CUBS": "chc",
  CUBS: "chc",
  CINCINNATI: "cin",
  "CINCINNATI REDS": "cin",
  REDS: "cin",
  MILWAUKEE: "mil",
  "MILWAUKEE BREWERS": "mil",
  BREWERS: "mil",
  PITTSBURGH: "pit",
  "PITTSBURGH PIRATES": "pit",
  PIRATES: "pit",
  "ST. LOUIS": "stl",
  "ST LOUIS": "stl",
  "ST. LOUIS CARDINALS": "stl",
  "ST LOUIS CARDINALS": "stl",
  CARDINALS: "stl",
  COLORADO: "col",
  "COLORADO ROCKIES": "col",
  ROCKIES: "col",
  "LOS ANGELES DODGERS": "lad",
  DODGERS: "lad",
  "SAN DIEGO": "sd",
  "SAN DIEGO PADRES": "sd",
  PADRES: "sd",
  "SAN FRANCISCO": "sf",
  "SAN FRANCISCO GIANTS": "sf",
  GIANTS: "sf",
};
/** "LA" is ambiguous; map by division (AL West = Angels, NL West = Dodgers) */
const LA_BY_DIVISION: Record<string, string> = {
  "AL West": "laa",
  "NL West": "lad",
};

export function getTeamByAbbrev(abbrev: string): TeamInfo | undefined {
  return BY_ABBREV.get(abbrev.toUpperCase().trim());
}

/**
 * Resolve CSV team column (abbrev or full name) to our team id. Only returns one of the 30 canonical ids.
 */
export function resolveTeamIdFromAbbrev(
  abbrev: string,
  divisionLabel?: string | null
): string | null {
  const key = abbrev.toUpperCase().trim().replace(/\s+/g, " ");
  if (!key) return null;
  const team = BY_ABBREV.get(key);
  if (team) return team.id;
  if (key === "LA" && divisionLabel && LA_BY_DIVISION[divisionLabel])
    return LA_BY_DIVISION[divisionLabel];
  const byName = NAME_OR_ABBREV_TO_ID[key];
  if (byName) return byName;
  return null;
}

export function getTeamById(id: string): TeamInfo | undefined {
  return TEAMS.find((t) => t.id === id);
}

/** Set of the 30 canonical team ids. Use to filter lineups to only known teams. */
export const CANONICAL_TEAM_IDS = new Set(TEAMS.map((t) => t.id));
