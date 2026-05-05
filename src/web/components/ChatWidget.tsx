import { useState } from "react";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Olá! 👋 Bem-vinda à Doce Sopro. Como posso ajudar?" },
  ]);
  const [input, setInput] = useState("");

  const quickReplies = [
    "Quero um orçamento",
    "Ver disponibilidade",
    "Que serviços oferecem?",
    "Entrar em contacto",
  ];

  function sendMessage(text: string) {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages((m) => [...m, { from: "user", text: msg }]);
    setInput("");

    // Auto-reply
    setTimeout(() => {
      let reply = "Obrigada pela sua mensagem! Para mais informações, por favor contacte-nos através de docesopro.eventos@gmail.com ou ligue para 916 022 185.";
      if (msg.toLowerCase().includes("orçamento") || msg.toLowerCase().includes("orcamento")) {
        reply = "Para pedir um orçamento, utilize o nosso formulário na secção 'Disponibilidade' — é rápido e fácil! 💚 Ou contacte-nos: docesopro.eventos@gmail.com";
      } else if (msg.toLowerCase().includes("disponibilidade") || msg.toLowerCase().includes("data")) {
        reply = "Pode verificar a nossa disponibilidade no calendário interativo da secção 'Disponibilidade'. As datas a vermelho já estão reservadas. 📅";
      } else if (msg.toLowerCase().includes("serviço") || msg.toLowerCase().includes("servico") || msg.toLowerCase().includes("oferecem")) {
        reply = "Criamos experiências únicas para Casamentos 💍, Batizados 🍼 e Festas Elegantes ✨. Cada proposta é feita à medida!";
      } else if (msg.toLowerCase().includes("contacto") || msg.toLowerCase().includes("telefone") || msg.toLowerCase().includes("email")) {
        reply = "📧 docesopro.eventos@gmail.com\n📞 916 022 185 / 919 238 031\n📍 Porto, Portugal";
      }
      setMessages((m) => [...m, { from: "bot", text: reply }]);
    }, 800);
  }

  return (
    <>
      {/* Chat window */}
      {open && (
        <div style={{
          position: "fixed",
          bottom: 96,
          right: 24,
          width: 340,
          maxHeight: 480,
          background: "white",
          boxShadow: "0 8px 48px rgba(15,31,22,0.16)",
          display: "flex",
          flexDirection: "column",
          zIndex: 999,
          overflow: "hidden",
        }}>
          {/* Header */}
          <div style={{ background: "var(--color-rose)", padding: "20px 24px", display: "flex", alignItems: "center", gap: 12, justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--color-rose-light)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🌸</div>
              <div>
                <p style={{ color: "white", fontSize: 14, fontWeight: 300, letterSpacing: "0.04em" }}>Doce Sopro</p>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, fontWeight: 300 }}>Normalmente responde em minutos</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 18 }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                <div style={{
                  maxWidth: "80%",
                  padding: "10px 14px",
                  background: m.from === "user" ? "var(--color-rose)" : "var(--color-nude)",
                  color: m.from === "user" ? "white" : "var(--color-ink)",
                  fontSize: 13, fontWeight: 300, lineHeight: 1.6,
                  whiteSpace: "pre-line",
                }}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick replies */}
          <div style={{ padding: "8px 16px", borderTop: "1px solid rgba(29,51,38,0.06)", display: "flex", gap: 8, flexWrap: "wrap" }}>
            {quickReplies.map((r) => (
              <button key={r} onClick={() => sendMessage(r)} style={{
                padding: "6px 12px", background: "var(--color-nude)",
                border: "1px solid rgba(29,51,38,0.12)", cursor: "pointer",
                fontSize: 11, fontWeight: 300, color: "var(--color-rose)",
                fontFamily: "var(--font-sans)", letterSpacing: "0.04em",
                transition: "all 0.2s",
              }}>
                {r}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(29,51,38,0.08)", display: "flex", gap: 8 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage("")}
              placeholder="Escreva uma mensagem..."
              style={{
                flex: 1, border: "1px solid rgba(29,51,38,0.15)", padding: "8px 12px",
                fontSize: 13, fontWeight: 300, fontFamily: "var(--font-sans)",
                background: "transparent", outline: "none", color: "var(--color-ink)",
              }}
            />
            <button onClick={() => sendMessage("")} style={{
              padding: "8px 16px", background: "var(--color-rose)", color: "white",
              border: "none", cursor: "pointer", fontSize: 13,
            }}>
              ›
            </button>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "var(--color-rose)",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          boxShadow: "0 4px 24px rgba(29,51,38,0.3)",
          animation: "chatPulse 3s infinite",
          transition: "transform 0.3s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        aria-label="Chat"
      >
        {open ? "✕" : "💬"}
      </button>
    </>
  );
}
