import { BingoBoardData, Summary } from "./types";
import { calcDoneCount, calcLinesCompleted } from "./bingo";

const PREFIX = {
  day: "bingo:day:",
  month: "bingo:month:",
  year: "bingo:year:",
} as const;

function makeEmpty(kind: BingoBoardData["kind"], key: string): BingoBoardData {
  return {
    kind,
    key,
    updatedAt: Date.now(),
    cells: Array.from({ length: 9 }, (_, id) => ({ id, text: "", done: false })),
  };
}

export function loadBoard(kind: BingoBoardData["kind"], key: string): BingoBoardData {
  const raw = localStorage.getItem(PREFIX[kind] + key);
  if (!raw) return makeEmpty(kind, key);
  try {
    const parsed = JSON.parse(raw) as BingoBoardData;
    if (!parsed?.cells || parsed.cells.length !== 9) return makeEmpty(kind, key);
    const cells = parsed.cells.map((c, idx) => ({
      id: idx,
      text: typeof c.text === "string" ? c.text : "",
      done: !!c.done,
    }));
    return {
      kind,
      key,
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
      cells,
    };
  } catch {
    return makeEmpty(kind, key);
  }
}

export function saveBoard(data: BingoBoardData) {
  const normalized: BingoBoardData = {
    kind: data.kind,
    key: data.key,
    updatedAt: Date.now(),
    cells: data.cells.slice(0, 9).map((c, idx) => ({
      id: idx,
      text: (c.text ?? "").toString(),
      done: !!c.done,
    })),
  };
  localStorage.setItem(PREFIX[data.kind] + data.key, JSON.stringify(normalized));
}

export function getSummary(kind: BingoBoardData["kind"], key: string): Summary | null {
  const raw = localStorage.getItem(PREFIX[kind] + key);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as BingoBoardData;
    if (!parsed?.cells || parsed.cells.length !== 9) return null;
    const doneCount = calcDoneCount(parsed.cells as any);
    const linesCompleted = calcLinesCompleted(parsed.cells as any);
    return { key, doneCount, linesCompleted };
  } catch {
    return null;
  }
}

export function clearAllDone(kind: BingoBoardData["kind"], key: string) {
  const data = loadBoard(kind, key);
  const next: BingoBoardData = { ...data, cells: data.cells.map((c) => ({ ...c, done: false })) };
  saveBoard(next);
  return next;
}
