import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  addMonths,
  daysInMonth,
  formatDateKey,
  monthKey,
  startOfMonth,
  weekdayIndexMon0,
} from "../lib/date";
import { getSummary } from "../lib/storage";

export default function CalendarPage() {
  const navigate = useNavigate();
  const [cursor, setCursor] = useState(() => startOfMonth(new Date()));

  const mk = monthKey(cursor);
  const totalDays = daysInMonth(cursor);
  const offset = weekdayIndexMon0(startOfMonth(cursor));

  const cells = useMemo(() => {
    const arr: Array<{ dateKey: string | null; dayNum: number | null; lines?: number; done?: number; }> = [];
    for (let i = 0; i < offset; i++) arr.push({ dateKey: null, dayNum: null });

    for (let day = 1; day <= totalDays; day++) {
      const d = new Date(cursor.getFullYear(), cursor.getMonth(), day);
      const key = formatDateKey(d);
      const sum = getSummary("day", key);
      arr.push({ dateKey: key, dayNum: day, lines: sum?.linesCompleted ?? 0, done: sum?.doneCount ?? 0 });
    }

    while (arr.length < 42) arr.push({ dateKey: null, dayNum: null });
    return arr;
  }, [cursor, offset, totalDays]);

  const todayKey = formatDateKey(new Date());

  return (
    <div className="page">
      <div className="pageHeader">
        <button className="btnGhost" onClick={() => setCursor(addMonths(cursor, -1))}>←</button>
        <div className="dateTitle">{mk}</div>
        <button className="btnGhost" onClick={() => setCursor(addMonths(cursor, 1))}>→</button>
      </div>

      <div className="card">
        <div className="calendarHeader">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w) => (
            <div key={w} className="weekday">{w}</div>
          ))}
        </div>

        <div className="calendarGrid">
          {cells.map((c, idx) => {
            if (!c.dateKey) return <div key={idx} className="calCell empty" />;
            const isToday = c.dateKey === todayKey;
            return (
              <button
                key={c.dateKey}
                className={`calCell ${isToday ? "today" : ""}`}
                onClick={() => navigate(`/day/${c.dateKey}`)}
              >
                <div className="calTop">
                  <div className="calDay">{c.dayNum}</div>
                  <div className="badge">줄 {c.lines ?? 0}</div>
                </div>
                <div className="calBottom">완료 {c.done ?? 0}/9</div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
