import { useState, useEffect } from "react";
import { Logo } from "../../components/Logo";

const ADMIN_PASSWORD = "docesopro2025";

interface Booking {
  id: number;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  message: string;
  status: string;
  createdAt: string;
}

interface BlockedDate {
  id: number;
  date: string;
  reason: string;
}

interface Testimonial {
  id: number;
  name: string;
  eventType: string;
  date: string;
  content: string;
  rating: number;
  approved: boolean;
}

type Tab = "bookings" | "calendar" | "testimonials";

export default function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);
  const [tab, setTab] = useState<Tab>("bookings");

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const [newDate, setNewDate] = useState("");
  const [newReason, setNewReason] = useState("");

  function login() {
    if (pw === ADMIN_PASSWORD) { setAuth(true); setPwError(false); }
    else setPwError(true);
  }

  useEffect(() => {
    if (!auth) return;
    fetchAll();
  }, [auth]);

  async function fetchAll() {
    const [b, d, t] = await Promise.all([
      fetch("/api/bookings").then((r) => r.json()).catch(() => []),
      fetch("/api/blocked-dates").then((r) => r.json()).catch(() => []),
      fetch("/api/testimonials/all").then((r) => r.json()).catch(() => []),
    ]);
    setBookings(b);
    setBlockedDates(d);
    setTestimonials(t);
  }

  async function updateBookingStatus(id: number, status: string) {
    await fetch(`/api/bookings/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    fetchAll();
  }

  async function deleteBooking(id: number) {
    if (!confirm("Eliminar este pedido?")) return;
    await fetch(`/api/bookings/${id}`, { method: "DELETE" });
    fetchAll();
  }

  async function addBlockedDate() {
    if (!newDate) return;
    await fetch("/api/blocked-dates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: newDate, reason: newReason || "Ocupado" }),
    });
    setNewDate(""); setNewReason("");
    fetchAll();
  }

  async function removeBlockedDate(id: number) {
    await fetch(`/api/blocked-dates/${id}`, { method: "DELETE" });
    fetchAll();
  }

  async function toggleTestimonial(id: number, approved: boolean) {
    await fetch(`/api/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved: !approved }),
    });
    fetchAll();
  }

  async function deleteTestimonial(id: number) {
    if (!confirm("Eliminar esta avaliação?")) return;
    await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    fetchAll();
  }

  const statusColors: Record<string, string> = {
    pending: "#f59e0b",
    confirmed: "#10b981",
    cancelled: "#ef4444",
  };
  const statusLabels: Record<string, string> = {
    pending: "Pendente",
    confirmed: "Confirmado",
    cancelled: "Cancelado",
  };

  if (!auth) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--color-cream)",
      }}>
        <div style={{ textAlign: "center", maxWidth: 380, padding: 48, background: "white", boxShadow: "0 4px 40px rgba(15,31,22,0.08)" }}>
          <div style={{ marginBottom: 32, color: "var(--color-ink)" }}>
            <Logo height={52} />
          </div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 26, fontWeight: 300, color: "var(--color-ink)", marginBottom: 8 }}>Área Privada</h1>
          <p style={{ fontSize: 13, color: "var(--color-muted)", marginBottom: 32, fontWeight: 300 }}>Acesso restrito à equipa Doce Sopro</p>
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
            placeholder="Palavra-passe"
            className="ds-input"
            style={{ marginBottom: 8 }}
          />
          {pwError && <p style={{ color: "#ef4444", fontSize: 12, marginBottom: 12 }}>Palavra-passe incorreta</p>}
          <button onClick={login} style={{
            width: "100%", padding: "16px 0", marginTop: 20,
            background: "var(--color-rose)", color: "white", border: "none",
            cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 11,
            fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase",
          }}>
            Entrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8faf8" }}>
      {/* Admin nav */}
      <nav style={{ background: "var(--color-rose)", padding: "16px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ color: "white" }}><Logo height={36} /></div>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: "0.2em", textTransform: "uppercase" }}>Painel Admin</span>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <a href="/" style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", textDecoration: "none", letterSpacing: "0.1em" }}>← Voltar ao Site</a>
          <button onClick={() => setAuth(false)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.7)", padding: "6px 16px", cursor: "pointer", fontSize: 11, fontFamily: "var(--font-sans)" }}>Sair</button>
        </div>
      </nav>

      {/* Stats */}
      <div style={{ padding: "32px 40px 0", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="stats-grid">
        {[
          { label: "Total Pedidos", value: bookings.length },
          { label: "Pendentes", value: bookings.filter((b) => b.status === "pending").length },
          { label: "Confirmados", value: bookings.filter((b) => b.status === "confirmed").length },
          { label: "Datas Bloqueadas", value: blockedDates.length },
        ].map((s) => (
          <div key={s.label} style={{ background: "white", padding: "24px 28px", boxShadow: "0 2px 12px rgba(15,31,22,0.06)" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: 36, fontWeight: 300, color: "var(--color-rose)", lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-muted)", marginTop: 6, fontWeight: 300 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ padding: "32px 40px 0" }}>
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid rgba(29,51,38,0.1)" }}>
          {(["bookings", "calendar", "testimonials"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "14px 32px", background: "none", border: "none", cursor: "pointer",
              fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 300,
              letterSpacing: "0.18em", textTransform: "uppercase",
              color: tab === t ? "var(--color-rose)" : "var(--color-muted)",
              borderBottom: tab === t ? "2px solid var(--color-rose)" : "2px solid transparent",
              marginBottom: -1,
            }}>
              {t === "bookings" ? "Pedidos" : t === "calendar" ? "Calendário" : "Avaliações"}
            </button>
          ))}
        </div>

        {/* BOOKINGS */}
        {tab === "bookings" && (
          <div style={{ paddingTop: 32 }}>
            <div style={{ background: "white", padding: 32, boxShadow: "0 2px 12px rgba(15,31,22,0.06)", overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    {["Nome", "Email", "Telefone", "Evento", "Data", "Convidados", "Mensagem", "Estado", "Ações"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 && (
                    <tr><td colSpan={9} style={{ textAlign: "center", color: "var(--color-muted)", padding: 40 }}>Nenhum pedido ainda.</td></tr>
                  )}
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 400 }}>{b.name}</td>
                      <td><a href={`mailto:${b.email}`} style={{ color: "var(--color-rose)", textDecoration: "none" }}>{b.email}</a></td>
                      <td><a href={`tel:${b.phone}`} style={{ color: "var(--color-rose)", textDecoration: "none" }}>{b.phone}</a></td>
                      <td>{b.eventType}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{b.eventDate ? new Date(b.eventDate + "T00:00:00").toLocaleDateString("pt-PT") : "-"}</td>
                      <td>{b.guests || "-"}</td>
                      <td style={{ maxWidth: 200, fontSize: 12 }}>{b.message || "-"}</td>
                      <td>
                        <span style={{
                          padding: "4px 10px", fontSize: 11, fontWeight: 300,
                          background: statusColors[b.status] + "22",
                          color: statusColors[b.status],
                          borderRadius: 0,
                        }}>
                          {statusLabels[b.status] || b.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {b.status !== "confirmed" && (
                            <button onClick={() => updateBookingStatus(b.id, "confirmed")} style={{
                              padding: "4px 10px", background: "#10b98122", color: "#10b981",
                              border: "none", cursor: "pointer", fontSize: 11, fontFamily: "var(--font-sans)",
                            }}>Confirmar</button>
                          )}
                          {b.status !== "cancelled" && (
                            <button onClick={() => updateBookingStatus(b.id, "cancelled")} style={{
                              padding: "4px 10px", background: "#ef444422", color: "#ef4444",
                              border: "none", cursor: "pointer", fontSize: 11, fontFamily: "var(--font-sans)",
                            }}>Cancelar</button>
                          )}
                          <button onClick={() => deleteBooking(b.id)} style={{
                            padding: "4px 10px", background: "#f1f1f1", color: "#888",
                            border: "none", cursor: "pointer", fontSize: 11, fontFamily: "var(--font-sans)",
                          }}>Apagar</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CALENDAR */}
        {tab === "calendar" && (
          <div style={{ paddingTop: 32, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }} className="cal-admin-grid">
            {/* Add date */}
            <div style={{ background: "white", padding: 32, boxShadow: "0 2px 12px rgba(15,31,22,0.06)" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 20, fontWeight: 400, color: "var(--color-ink)", marginBottom: 24 }}>Bloquear Data</h3>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Data</label>
                <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} className="ds-input" />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Motivo</label>
                <input value={newReason} onChange={(e) => setNewReason(e.target.value)} placeholder="Ex: Casamento, Férias..." className="ds-input" />
              </div>
              <button onClick={addBlockedDate} style={{
                width: "100%", padding: "14px 0",
                background: "var(--color-rose)", color: "white", border: "none",
                cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 11,
                fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase",
              }}>
                Bloquear Data
              </button>
            </div>

            {/* List */}
            <div style={{ background: "white", padding: 32, boxShadow: "0 2px 12px rgba(15,31,22,0.06)" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 20, fontWeight: 400, color: "var(--color-ink)", marginBottom: 24 }}>Datas Bloqueadas ({blockedDates.length})</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 320, overflowY: "auto" }}>
                {blockedDates.length === 0 && <p style={{ fontSize: 13, color: "var(--color-muted)", fontWeight: 300 }}>Nenhuma data bloqueada.</p>}
                {blockedDates.sort((a, b) => a.date.localeCompare(b.date)).map((d) => (
                  <div key={d.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(29,51,38,0.06)" }}>
                    <div>
                      <span style={{ fontSize: 14, fontWeight: 400, color: "var(--color-ink)" }}>
                        {new Date(d.date + "T00:00:00").toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" })}
                      </span>
                      <span style={{ fontSize: 12, color: "var(--color-muted)", marginLeft: 12, fontWeight: 300 }}>{d.reason}</span>
                    </div>
                    <button onClick={() => removeBlockedDate(d.id)} style={{
                      padding: "4px 12px", background: "#ef444422", color: "#ef4444",
                      border: "none", cursor: "pointer", fontSize: 11,
                    }}>✕</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TESTIMONIALS */}
        {tab === "testimonials" && (
          <div style={{ paddingTop: 32 }}>
            <div style={{ background: "white", padding: 32, boxShadow: "0 2px 12px rgba(15,31,22,0.06)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
                {testimonials.length === 0 && <p style={{ fontSize: 13, color: "var(--color-muted)", fontWeight: 300 }}>Nenhuma avaliação ainda.</p>}
                {testimonials.map((t) => (
                  <div key={t.id} style={{ border: "1px solid rgba(29,51,38,0.1)", padding: 24, position: "relative" }}>
                    <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} style={{ color: i < t.rating ? "#d4a853" : "#e0e0e0" }}>★</span>
                      ))}
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.7, color: "var(--color-muted)", fontStyle: "italic", marginBottom: 12 }}>"{t.content}"</p>
                    <p style={{ fontSize: 12, fontWeight: 400, color: "var(--color-ink)" }}>{t.name}</p>
                    {t.eventType && <p style={{ fontSize: 11, color: "var(--color-muted)", fontWeight: 300 }}>{t.eventType}{t.date ? `, ${t.date}` : ""}</p>}
                    <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                      <button onClick={() => toggleTestimonial(t.id, t.approved)} style={{
                        padding: "6px 16px", fontSize: 11, cursor: "pointer", border: "none",
                        background: t.approved ? "#ef444422" : "#10b98122",
                        color: t.approved ? "#ef4444" : "#10b981",
                        fontFamily: "var(--font-sans)",
                      }}>
                        {t.approved ? "Ocultar" : "Publicar"}
                      </button>
                      <button onClick={() => deleteTestimonial(t.id)} style={{
                        padding: "6px 12px", background: "#f1f1f1", color: "#888",
                        border: "none", cursor: "pointer", fontSize: 11,
                      }}>Apagar</button>
                    </div>
                    {t.approved && (
                      <div style={{ position: "absolute", top: 16, right: 16, background: "#10b98122", color: "#10b981", fontSize: 10, padding: "2px 8px", letterSpacing: "0.1em" }}>
                        PUBLICADO
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ height: 80 }} />

      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .cal-admin-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
