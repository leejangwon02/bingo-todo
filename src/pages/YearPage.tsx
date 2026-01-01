import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BingoBoard from "../components/BingoBoard";
import { addYears, parseYearKey, yearKey } from "../lib/date";
import { BingoBoardData } from "../lib/types";
import { clearAllDone, loadBoard, saveBoard } from "../lib/storage";

const SAMPLE = [
  "커리어/인턴",
  "건강 루틴",
  "대형 프로젝트",
  "자격/대회",
  "재무 목표",
  "관계/네트워크",
  "학업/연구",
  "여행/경험",
  "정리/라이프",
];

export default function YearPage() {
  const { yearKey: yParam } = useParams<{ yearKey: string }>();
  const navigate = useNavigate();

  const validKey = useMemo(() => {
    if (!yParam) return null;
    const d = parseYearKey(yParam);
    if (Number.isNaN(d.getTime())) return null;
    return yParam;
  }, [yParam]);

  const [data, setData] = useState<BingoBoardData>(() => {
    const key = validKey ?? "";
    return key ? loadBoard("year", key) : ({} as any);
  });

  if (validKey && data?.key !== validKey) setData(loadBoard("year", validKey));

  if (!validKey) {
    return (
      <div className="card">
        <div className="cardTitle">잘못된 연도</div>
        <div className="cardSub">올바른 형식: YYYY</div>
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

  const curDate = parseYearKey(validKey);

  return (
    <div className="page">
      <div className="pageHeader">
        <button className="btnGhost" onClick={() => navigate(`/year/${yearKey(addYears(curDate, -1))}`)}>←</button>
        <div className="dateTitle">{validKey}</div>
        <button className="btnGhost" onClick={() => navigate(`/year/${yearKey(addYears(curDate, 1))}`)}>→</button>
      </div>

      <div className="toolbarRow">
        <button className="btnSoft" onClick={() => navigate(`/month/${validKey}-01`)}>1월 계획 보기</button>
        <button className="btnSoft" onClick={() => { if (!confirm("이 연도 계획의 체크를 모두 초기화할까?")) return; setData(clearAllDone("year", validKey)); }}>
          체크 초기화
        </button>
      </div>

      <BingoBoard
        title="일년 빙고 (3×3)"
        subtitle="올해 핵심 목표 9개"
        cells={data.cells}
        onToggle={onToggle}
        onEditText={onEditText}
        onQuickFill={onQuickFill}
      />

    </div>
  );
}
