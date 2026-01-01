import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BingoBoard from "../components/BingoBoard";
import { parseDateKey } from "../lib/date";
import { BingoBoardData } from "../lib/types";
import { clearAllDone, loadBoard, saveBoard } from "../lib/storage";

const SAMPLE = [
  "운동 20분",
  "물 1.5L",
  "코딩 30분",
  "책 10페이지",
  "정리/청소 5분",
  "가족/친구 연락",
  "할 일 1개 끝내기",
  "산책 10분",
  "일찍 자기",
];

export default function DayPage() {
  const { dateKey } = useParams<{ dateKey: string }>();
  const navigate = useNavigate();

  const validKey = useMemo(() => {
    if (!dateKey) return null;
    const d = parseDateKey(dateKey);
    if (Number.isNaN(d.getTime())) return null;
    return dateKey;
  }, [dateKey]);

  const [data, setData] = useState<BingoBoardData>(() => {
    const key = validKey ?? "";
    return key ? loadBoard("day", key) : ({} as any);
  });

  if (validKey && data?.key !== validKey) setData(loadBoard("day", validKey));

  if (!validKey) {
    return (
      <div className="card">
        <div className="cardTitle">잘못된 날짜</div>
        <div className="cardSub">올바른 날짜 형식: YYYY-MM-DD</div>
      </div>
    );
  }

  const setAndPersist = (next: BingoBoardData) => {
    setData(next);
    saveBoard(next);
  };

  const onToggle = (id: number) => {
    const next: BingoBoardData = {
      ...data,
      cells: data.cells.map((c) => (c.id === id ? { ...c, done: !c.done } : c)),
    };
    setAndPersist(next);
  };

  const onEditText = (id: number, text: string) => {
    const next: BingoBoardData = {
      ...data,
      cells: data.cells.map((c) => (c.id === id ? { ...c, text } : c)),
    };
    setAndPersist(next);
  };

  const onQuickFill = () => {
    const next: BingoBoardData = {
      ...data,
      cells: data.cells.map((c, idx) => ({ ...c, text: c.text ? c.text : SAMPLE[idx] ?? "" })),
    };
    setAndPersist(next);
  };

  return (
    <div className="page">
      <div className="pageHeader">
        <button className="btnGhost" onClick={() => navigate("/calendar")}>← 달력</button>
        <div className="dateTitle">{validKey}</div>
        <button
          className="btnGhost"
          onClick={() => {
            if (!confirm("이 날짜의 완료 상태를 모두 초기화할까?")) return;
            const next = clearAllDone("day", validKey);
            setData(next);
          }}
        >
          초기화
        </button>
      </div>

      <BingoBoard
        title="하루 빙고 (3×3)"
        subtitle="오늘 할 일"
        cells={data.cells}
        onToggle={onToggle}
        onEditText={onEditText}
        onQuickFill={onQuickFill}
      />

    </div>
  );
}
