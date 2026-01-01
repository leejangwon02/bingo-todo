export type BingoCell = {
  id: number;        // 0..8
  text: string;
  done: boolean;
};

export type BingoBoardData = {
  key: string;       // dateKey | monthKey | yearKey
  kind: "day" | "month" | "year";
  cells: BingoCell[]; // length 9
  updatedAt: number; // epoch ms
};

export type Summary = {
  key: string;
  doneCount: number;
  linesCompleted: number; // 0..8
};
