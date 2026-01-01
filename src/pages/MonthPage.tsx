import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BingoBoard from "../components/BingoBoard";
import { addMonths, monthKey, parseMonthKey } from "../lib/date";
import { BingoBoardData } from "../lib/types";
import { clearAllDone, loadBoard, saveBoard } from "../lib/storage";

const SAMPLE = [
  "프로젝트 1단계",
  "운동 습관 만들기",
  "포트폴리오 정리",
  "독서 2권",
  "친구/네트워킹",
  "돈 관리 루틴",
  "강의 완강 1개",
  "정리/환경 개선",
  "휴식/컨디션",
];

export default function MonthPage() {
  const { monthKey: mkParam } = useParams<{ monthKey: string }>();
  const navigate = useNavigate();

  const validKey = useMemo(() => {
    if (!mkParam) return null;
    const d = parseMonthKey(mkParam);
    if (Number.isNaN(d.getTime())) return null;
    return mkParam;
  }, [mkParam]);

  const [data, setData] = useState<BingoBoardData>(() => {
    const key = validKey ?? "";
    return key ? loadBoard("month", key) : ({} as any);
  });

  if (validKey && data?.key !== validKey) setData(loadBoard("month", validKey));

  if (!validKey) {
    return (
      <div className="card">
        <div className="cardTitle">잘못된 월</div>
        <div className="cardSub">올바른 형식: YYYY-MM</div>
      </div>
    );
  }

  const setAndPersist = (next: BingoBoardData) => {
    setData(next);
    saveBoard(next);
  };

  const onToggle = (id: number) => {
    const next: BingoBoardData = { ...data, cells: data.cells.map((c) => (c.id === id ? { ...c, done: !c.done } : c)) };
    setAndPersist(next);
  };

  const onEditText = (id: number, text: string) => {
    const next: BingoBoardData = { ...data, cells: data.cells.map((c) => (c.id === id ? { ...c, text } : c)) };
    setAndPersist(next);
  };

  const onQuickFill = () => {
    const next: BingoBoardData = { ...data, cells: data.cells.map((c, idx) => ({ ...c, text: c.text ? c.text : SAMPLE[idx] ?? "" })) };
    setAndPersist(next);
  };

  const curDate = parseMonthKey(validKey);

  return (
    <div className="page">
      <div className="pageHeader">
        <button className="btnGhost" onClick={() => navigate(`/month/${monthKey(addMonths(curDate, -1))}`)}>←</button>
        <div className="dateTitle">{validKey}</div>
        <button className="btnGhost" onClick={() => navigate(`/month/${monthKey(addMonths(curDate, 1))}`)}>→</button>
      </div>

      <div className="toolbarRow">
        <button className="btnSoft" onClick={() => navigate(`/day/${validKey}-01`)}>이 달 첫날 보기</button>
        <button className="btnSoft" onClick={() => { if (!confirm("이 달 계획의 체크를 모두 초기화할까?")) return; setData(clearAllDone("month", validKey)); }}>
          체크 초기화
        </button>
      </div>

      <BingoBoard
        title="한달 빙고 (3×3)"
        subtitle="이번 달 핵심 목표 9개"
        cells={data.cells}
        onToggle={onToggle}
        onEditText={onEditText}
        onQuickFill={onQuickFill}
      />

    </div>
  );
}
