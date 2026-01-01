import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const STORAGE_KEY = "coupang_seen_ymd_v1";

function ymd(d = new Date()) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function getSeenToday(): boolean {
  return localStorage.getItem(STORAGE_KEY) === ymd();
}

function setSeenToday() {
  localStorage.setItem(STORAGE_KEY, ymd());
}

export default function CalendarGatePage() {
  const nav = useNavigate();
  const loc = useLocation();

  // 어디서 왔는지 기억해서 "이전"으로 돌아가기
  const from = (loc.state as any)?.from || "/";

  // ✅ 오늘 이미 봤는지
  const seenToday = useMemo(() => getSeenToday(), []);

  // ✅ 오늘 이미 봤다면 게이트를 스킵하고 바로 달력으로
  useEffect(() => {
    if (seenToday) {
      nav("/calendar", { replace: true });
    }
  }, [seenToday, nav]);

  const openCoupangAndGoCalendar = () => {
    const coupangUrl = "https://link.coupang.com/a/djY0Tv";

    window.open(coupangUrl, "_blank", "noopener,noreferrer");

    // 클릭 기준으로 '오늘 봄' 기록
    setSeenToday();

    nav("/calendar", { replace: true });
  };

  const goBack = () => {
    nav(from, { replace: true });
  };

  // ✅ 이미 봤으면 useEffect가 즉시 보내지만, 깜빡임 방지로 null 처리도 가능
  // if (seenToday) return null;

  return (
    <div className="page">
      <div className="card">
        <div className="cardHeader">
          <div>
            <div className="cardTitle">달력으로 이동</div>
            <div className="cardSub">
              달력 이용 전에 생산성 도구 추천을 볼 수 있어요.
              <br />
              <span style={{ color: "rgba(255,255,255,0.7)" }}>
                (이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다)
              </span>
            </div>
          </div>
        </div>

        <div className="toolbarRow">
          <button className="btnSoft" onClick={goBack}>이전으로</button>

          <button className="btn" onClick={openCoupangAndGoCalendar}>
            쿠팡 보고 달력 보기
          </button>
        </div>

        <div className="hint">
          쿠팡 보고 달력 보기 선택 시 오늘은 달력 기능을 바로 사용할 수 있어요.
        </div>
      </div>
    </div>
  );
}
