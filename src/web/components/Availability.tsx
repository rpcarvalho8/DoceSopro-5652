import { useState } from "react";
import { Calendar } from "./Calendar";
import { BookingForm } from "./BookingForm";

export function Availability() {
  const [selectedDate, setSelectedDate] = useState("");
  const [showForm, setShowForm] = useState(false);

  function handleDateSelect(date: string) {
    setSelectedDate(date);
    setShowForm(false);
  }

  return (
    <section id="disponibilidade" style={{ background: "var(--color-nude)", padding: "110px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }} className="avail-grid">
          {/* Left: info + calendar */}
          <div>
            <p className="section-label reveal">Disponibilidade</p>
            <h2 className="reveal reveal-delay-1" style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(34px, 3.2vw, 46px)",
              fontWeight: 300,
              color: "var(--color-ink)",
              marginBottom: 20,
              lineHeight: 1.18,
            }}>
              Verifique a nossa<br />
              <em style={{ fontStyle: "italic", color: "var(--color-rose-deep)" }}>disponibilidade</em>
            </h2>
            <p className="reveal reveal-delay-2" style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: "#4A5E52", marginBottom: 40 }}>
              Selecione uma data disponível para o seu evento. As datas a vermelho já estão reservadas. Clique numa data livre para iniciar o seu pedido de orçamento.
            </p>

            <div className="reveal reveal-delay-3">
              <Calendar onDateSelect={handleDateSelect} selectedDate={selectedDate} />
            </div>

            {selectedDate && !showForm && (
              <div style={{ marginTop: 24, textAlign: "center" }}>
                <p style={{ fontSize: 14, color: "var(--color-muted)", marginBottom: 16 }}>
                  Data selecionada:{" "}
                  <strong style={{ color: "var(--color-rose)" }}>
                    {new Date(selectedDate + "T00:00:00").toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" })}
                  </strong>
                </p>
                <button
                  onClick={() => setShowForm(true)}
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
                  Pedir Orçamento para esta Data
                </button>
              </div>
            )}
          </div>

          {/* Right: form or info */}
          <div>
            {showForm ? (
              <div style={{ background: "white", padding: 48, boxShadow: "0 4px 40px rgba(15,31,22,0.08)" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 26, fontWeight: 300, color: "var(--color-ink)", marginBottom: 8 }}>
                  Pedido de Orçamento
                </h3>
                <p style={{ fontSize: 14, color: "var(--color-muted)", marginBottom: 32 }}>
                  Preencha os dados abaixo e entraremos em contacto brevemente.
                </p>
                <BookingForm initialDate={selectedDate} />
              </div>
            ) : (
              <div style={{ padding: "40px 0" }}>
                <div style={{ marginBottom: 40 }}>
                  <p className="section-label" style={{ marginBottom: 16 }}>Google Calendar</p>
                  <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.8, color: "#4A5E52", marginBottom: 20 }}>
                    A nossa disponibilidade está sincronizada em tempo real. As datas bloqueadas refletem os eventos já agendados.
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  {[
                    { icon: "📅", title: "Disponibilidade em tempo real", desc: "Calendário sincronizado com os nossos eventos confirmados." },
                    { icon: "⚡", title: "Resposta em 24 horas", desc: "Respondemos a todos os pedidos de orçamento rapidamente." },
                    { icon: "✨", title: "Proposta personalizada", desc: "Cada proposta é criada exclusivamente para si." },
                    { icon: "💬", title: "Reunião sem compromisso", desc: "Oferecemos uma reunião inicial gratuita para conhecer a sua visão." },
                  ].map((item) => (
                    <div key={item.title} style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                      <span style={{ fontSize: 24, flexShrink: 0 }}>{item.icon}</span>
                      <div>
                        <h4 style={{ fontFamily: "var(--font-serif)", fontSize: 18, fontWeight: 400, color: "var(--color-ink)", marginBottom: 6 }}>{item.title}</h4>
                        <p style={{ fontSize: 14, fontWeight: 300, color: "var(--color-muted)", lineHeight: 1.7 }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .avail-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
