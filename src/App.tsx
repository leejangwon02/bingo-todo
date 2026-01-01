import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import CalendarPage from "./pages/CalendarPage";
import DayPage from "./pages/DayPage";
import MonthPage from "./pages/MonthPage";
import YearPage from "./pages/YearPage";
import { formatDateKey, monthKey, yearKey } from "./lib/date";
import CalendarGatePage from "./pages/CalendarGatepage";


type TabKey = "day" | "calendar" | "month" | "year";

function TabBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const active: TabKey =
    location.pathname.startsWith("/calendar") ? "calendar" :
    location.pathname.startsWith("/month") ? "month" :
    location.pathname.startsWith("/year") ? "year" :
    "day";

  return (
    <div className="tabbar">
      <button className={`tab ${active === "day" ? "active" : ""}`} onClick={() => navigate(`/day/${formatDateKey(new Date())}`)}>
        하루
      </button>
      {/* <button className={`tab ${active === "calendar" ? "active" : ""}`} onClick={() => navigate("/calendar")}>
        달력
      </button> */}
      <button className={`tab ${active === "calendar" ? "active" : ""}`} onClick={() => navigate("/calendar-gate", { state: { from: location.pathname } })}>
      달력
      </button>
      <button className={`tab ${active === "month" ? "active" : ""}`} onClick={() => navigate(`/month/${monthKey(new Date())}`)}>
        한달
      </button>
      <button className={`tab ${active === "year" ? "active" : ""}`} onClick={() => navigate(`/year/${yearKey(new Date())}`)}>
        일년
      </button>
    </div>
  );
}

export default function App() {
  return (
    <div className="appShell">
      <header className="topbar">
        <div className="brand">
          <div className="brandTitle">Bingo Todo</div>
          <div className="brandSub">3×3 고정 · 하루/한달/일년 계획 + 달력 기록</div>
        </div>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to={`/day/${formatDateKey(new Date())}`} replace />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/calendar-gate" element={<CalendarGatePage />} />
          <Route path="/day/:dateKey" element={<DayPage />} />
          <Route path="/month/:monthKey" element={<MonthPage />} />
          <Route path="/year/:yearKey" element={<YearPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <TabBar />
    </div>
  );
}
