import { useState } from "react";
import { Calendar } from "./Calendar";

const EVENT_TYPES = ["Casamento", "Batizado", "Festa Elegante", "Aniversário", "Evento Corporativo", "Outro"];

interface BookingFormProps {
  initialDate?: string;
}

export function BookingForm({ initialDate = "" }: BookingFormProps) {
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    guests: "",
    message: "",
  });
  const [step, setStep] = useState<1 | 2>(1);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedDate) { setError("Por favor selecione uma data no calendário."); return; }
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, eventDate: selectedDate }),
      });
      if (res.ok) { setSent(true); }
      else { setError("Erro ao enviar. Por favor tente novamente."); }
    } catch {
      setError("Erro de ligação. Por favor tente novamente.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div style={{ textAlign: "center", padding: "60px 40px" }}>
        <div style={{ fontSize: 48, marginBottom: 20 }}>🌸</div>
        <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 28, fontWeight: 300, color: "var(--color-ink)", marginBottom: 16 }}>
          Pedido recebido!
        </h3>
        <p style={{ fontSize: 15, color: "var(--color-muted)", lineHeight: 1.8, maxWidth: 400, margin: "0 auto" }}>
          Obrigada pelo seu contacto. Entraremos em contacto em breve para confirmar todos os detalhes do seu evento especial.
        </p>
        <p style={{ marginTop: 20, fontSize: 14, color: "var(--color-muted)" }}>
          📧 docesopro.eventos@gmail.com
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Step indicator */}
      <div style={{ display: "flex", gap: 0, marginBottom: 40, borderBottom: "1px solid rgba(29,51,38,0.1)" }}>
        {["Escolha a Data", "Os seus Dados"].map((label, i) => (
          <button
            key={i}
            onClick={() => setStep((i + 1) as 1 | 2)}
            style={{
              flex: 1, padding: "16px 0", background: "none", border: "none", cursor: "pointer",
              fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 300,
              letterSpacing: "0.18em", textTransform: "uppercase",
              color: step === i + 1 ? "var(--color-rose)" : "var(--color-muted)",
              borderBottom: step === i + 1 ? "2px solid var(--color-rose)" : "2px solid transparent",
              marginBottom: -1,
              transition: "all 0.3s",
            }}
          >
            {i + 1}. {label}
          </button>
        ))}
      </div>

      {step === 1 && (
        <div>
          <Calendar onDateSelect={(date) => { setSelectedDate(date); }} selectedDate={selectedDate} />
          {selectedDate && (
            <div style={{ textAlign: "center", marginTop: 24 }}>
              <p style={{ fontSize: 14, color: "var(--color-muted)", marginBottom: 20 }}>
                Data selecionada: <strong style={{ color: "var(--color-rose)" }}>{new Date(selectedDate + "T00:00:00").toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" })}</strong>
              </p>
              <button
                onClick={() => setStep(2)}
                style={{
                  padding: "16px 48px",
                  background: "var(--color-rose)",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font-sans)",
                  fontSize: 11,
                  fontWeight: 300,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                }}
              >
                Continuar →
              </button>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px" }} className="form-grid">
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Nome Completo *</label>
              <input className="ds-input" name="name" value={form.name} onChange={handleChange} placeholder="O seu nome" required />
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Email *</label>
              <input className="ds-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@exemplo.com" required />
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Telefone *</label>
              <input className="ds-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+351 9XX XXX XXX" required />
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Tipo de Evento *</label>
              <select className="ds-input" name="eventType" value={form.eventType} onChange={handleChange} required>
                <option value="">Selecione...</option>
                {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Data do Evento</label>
              <input className="ds-input" value={selectedDate ? new Date(selectedDate + "T00:00:00").toLocaleDateString("pt-PT") : ""} readOnly style={{ color: "var(--color-rose)" }} />
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Nº de Convidados</label>
              <input className="ds-input" name="guests" value={form.guests} onChange={handleChange} placeholder="Ex: 50-100" />
            </div>
          </div>

          <div style={{ marginBottom: 32 }}>
            <label style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Mensagem / Visão</label>
            <textarea
              className="ds-input"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Conte-nos a sua visão para o evento..."
              rows={4}
              style={{ resize: "none" }}
            />
          </div>

          {error && <p style={{ color: "#c0392b", fontSize: 13, marginBottom: 16 }}>{error}</p>}

          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <button type="button" onClick={() => setStep(1)} style={{
              padding: "16px 32px", background: "none",
              border: "1px solid rgba(29,51,38,0.3)",
              cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 300,
              letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-muted)",
            }}>
              ← Voltar
            </button>
            <button type="submit" disabled={sending} style={{
              flex: 1, padding: "16px 48px",
              background: sending ? "var(--color-muted)" : "var(--color-rose)",
              color: "white", border: "none", cursor: sending ? "not-allowed" : "pointer",
              fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 300,
              letterSpacing: "0.26em", textTransform: "uppercase",
              transition: "background 0.3s",
            }}>
              {sending ? "A enviar..." : "Enviar Pedido"}
            </button>
          </div>

          <style>{`
            @media (max-width: 600px) { .form-grid { grid-template-columns: 1fr !important; } }
          `}</style>
        </form>
      )}
    </div>
  );
}
