import { useMemo } from "react";
import { BingoCell } from "../lib/types";
import { calcDoneCount, calcLinesCompleted } from "../lib/bingo";

type Props = {
  title: string;
  subtitle?: string;
  cells: BingoCell[];
  onToggle: (id: number) => void;
  onEditText: (id: number, text: string) => void;
  onQuickFill?: () => void;
};

function clampText(s: string) {
  return s.replace(/\s+/g, " ").trim();
}

export default function BingoBoard({
  title,
  subtitle,
  cells,
  onToggle,
  onEditText,
  onQuickFill,
}: Props) {
  const stats = useMemo(() => {
    return {
      doneCount: calcDoneCount(cells),
      linesCompleted: calcLinesCompleted(cells),
    };
  }, [cells]);

  return (
    <div className="card">
      <div className="cardHeader">
        <div>
          <div className="cardTitle">{title}</div>
          <div className="cardSub">
            {subtitle ? <span>{subtitle} · </span> : null}
            줄 <b>{stats.linesCompleted}</b> · 완료 <b>{stats.doneCount}/9</b>
          </div>
        </div>

        <div className="cardActions">
          {onQuickFill ? (
            <button className="btn" onClick={onQuickFill} title="샘플 텍스트 채우기">
              샘플
            </button>
          ) : null}
        </div>
      </div>

      <div className="boardWrap">
        <div className="board">
          {cells.slice(0, 9).map((cell) => (
            <button
              key={cell.id}
              className={`cell ${cell.done ? "done" : ""}`}
              onClick={() => onToggle(cell.id)}
            >
              <div className="cellTop">
                <span className={`pill ${cell.done ? "pillDone" : "pillTodo"}`}>
                  {cell.done ? "DONE" : "TODO"}
                </span>
              </div>

              <div className="cellText" title={cell.text}>
                {cell.text ? cell.text : <span className="placeholder">할 일을 입력</span>}
              </div>

              <div
                className="cellEdit"
                onClick={(e) => {
                  e.stopPropagation();
                  const next = prompt("할 일(텍스트)을 입력해줘", cell.text ?? "");
                  if (next === null) return;
                  onEditText(cell.id, clampText(next));
                }}
              >
                편집
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="hint">칸을 누르면 완료 토글 · <b>편집</b>을 누르면 텍스트 수정</div>
    </div>
  );
}
