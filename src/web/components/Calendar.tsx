import { useState, useEffect } from "react";

interface BlockedDate {
  id: number;
  date: string;
  reason: string;
}

interface CalendarProps {
  onDateSelect?: (date: string) => void;
  selectedDate?: string;
}

const MONTHS_PT = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const DAYS_PT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function Calendar({ onDateSelect, selectedDate }: CalendarProps) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);

  useEffect(() => {
    fetch("/api/blocked-dates")
      .then((r) => r.json())
      .then((data) => setBlockedDates(data))
      .catch(() => {});
  }, []);

  const blockedSet = new Set(blockedDates.map((b) => b.date));

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  function formatDate(d: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }

  function isPast(d: number) {
    const date = new Date(year, month, d);
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return date < t;
  }

  function isToday(d: number) {
    return year === today.getFullYear() && month === today.getMonth() && d === today.getDate();
  }

  function prev() {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }

  function next() {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  return (
    <div style={{ background: "white", padding: 32, maxWidth: 480, margin: "0 auto", boxShadow: "0 4px 40px rgba(15,31,22,0.08)" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
        <button onClick={prev} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-rose)", fontSize: 18, padding: "4px 8px" }}>‹</button>
        <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 22, fontWeight: 400, color: "var(--color-ink)" }}>
          {MONTHS_PT[month]} {year}
        </h3>
        <button onClick={next} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-rose)", fontSize: 18, padding: "4px 8px" }}>›</button>
      </div>

      {/* Day names */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 8 }}>
        {DAYS_PT.map((d) => (
          <div key={d} style={{ textAlign: "center", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-muted)", padding: "4px 0", fontWeight: 300 }}>
            {d}
          </div>
        ))}
      </div>

      {/* Days */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const dateStr = formatDate(d);
          const blocked = blockedSet.has(dateStr);
          const past = isPast(d);
          const today_ = isToday(d);
          const selected = selectedDate === dateStr;

          let bg = "transparent";
          let color = "var(--color-ink)";
          let border = "none";
          let cursor = "pointer";
          let textDecoration = "none";

          if (blocked) { bg = "#fdf0f0"; color = "#c0a0a0"; cursor = "not-allowed"; textDecoration = "line-through"; }
          else if (past) { color = "#ccc"; cursor = "not-allowed"; }
          else if (selected) { bg = "var(--color-rose)"; color = "white"; }
          else if (today_) { border = "1px solid var(--color-rose)"; color = "var(--color-rose)"; }

          return (
            <div
              key={i}
              className="calendar-day"
              style={{ background: bg, color, border, cursor, textDecoration }}
              onClick={() => {
                if (!blocked && !past && onDateSelect) onDateSelect(dateStr);
              }}
              title={blocked ? (blockedDates.find(b => b.date === dateStr)?.reason || "Ocupado") : ""}
            >
              {d}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 24, marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(29,51,38,0.1)", flexWrap: "wrap" }}>
        {[
          { color: "var(--color-rose)", label: "Selecionado" },
          { color: "#fdf0f0", border: "1px solid #f0c0c0", label: "Ocupado" },
          { color: "white", border: "1px solid var(--color-rose)", label: "Hoje" },
        ].map((l) => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 14, height: 14, borderRadius: "50%", background: l.color, border: l.border || "none" }} />
            <span style={{ fontSize: 11, color: "var(--color-muted)", fontWeight: 300 }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
