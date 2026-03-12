/** Position 1–10: Pitcher (Ace) through DH */
export const POSITIONS = [
  { num: 1, label: "Ace (SP)", short: "P" },
  { num: 2, label: "Catcher", short: "C" },
  { num: 3, label: "First base", short: "1B" },
  { num: 4, label: "Second base", short: "2B" },
  { num: 5, label: "Third base", short: "3B" },
  { num: 6, label: "Shortstop", short: "SS" },
  { num: 7, label: "Left field", short: "LF" },
  { num: 8, label: "Center field", short: "CF" },
  { num: 9, label: "Right field", short: "RF" },
  { num: 10, label: "Designated hitter", short: "DH" },
] as const;

export type PositionNum = (typeof POSITIONS)[number]["num"];
export const POSITION_NUMS: PositionNum[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/** CSV column header → position number */
export const CSV_HEADER_TO_POSITION: Record<string, PositionNum> = {
  "Ace (SP)": 1,
  C: 2,
  "1B": 3,
  "2B": 4,
  "3B": 5,
  SS: 6,
  LF: 7,
  CF: 8,
  RF: 9,
  DH: 10,
};

export function getPositionLabel(num: PositionNum): string {
  return POSITIONS.find((p) => p.num === num)?.label ?? String(num);
}

export function getPositionShort(num: PositionNum): string {
  return POSITIONS.find((p) => p.num === num)?.short ?? String(num);
}
