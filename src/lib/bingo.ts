import { BingoCell } from "./types";

export function calcLinesCompleted(cells: BingoCell[]) {
  if (cells.length !== 9) return 0;

  const done = (i: number) => cells[i]?.done === true;

  const lines: number[][] = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let count = 0;
  for (const line of lines) if (line.every(done)) count++;
  return count;
}

export function calcDoneCount(cells: BingoCell[]) {
  return cells.reduce((acc, c) => acc + (c.done ? 1 : 0), 0);
}
