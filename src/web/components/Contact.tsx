export function Contact() {
  return (
    <section id="contacto" style={{
      background: "var(--color-ink)",
      padding: "110px 60px",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        background: `
          radial-gradient(ellipse 60% 80% at 20% 50%, rgba(29,51,38,0.4) 0%, transparent 70%),
          radial-gradient(ellipse 40% 60% at 80% 50%, rgba(50,90,65,0.2) 0%, transparent 70%)
        `,
      }} />
      <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
        <span className="reveal" style={{
          fontSize: 10, letterSpacing: "0.32em", textTransform: "uppercase",
          color: "var(--color-rose-light)", marginBottom: 28, display: "block",
        }}>
          Vamos Celebrar Juntos
        </span>
        <h2 className="reveal reveal-delay-1" style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(38px, 4vw, 56px)",
          fontWeight: 300,
          color: "white",
          lineHeight: 1.15,
          marginBottom: 20,
          letterSpacing: "-0.01em",
        }}>
          O seu momento especial<br />
          merece <em style={{ fontStyle: "italic", color: "var(--color-rose-light)" }}>o melhor</em>
        </h2>
        <p className="reveal reveal-delay-2" style={{
          fontSize: 14, color: "rgba(255,255,255,0.5)", fontWeight: 300,
          lineHeight: 1.8, marginBottom: 48, letterSpacing: "0.03em",
        }}>
          Partilhe connosco a data, o tipo de evento e a sua visão.<br />
          Criamos uma proposta exclusiva, pensada só para si.
        </p>

        <div className="reveal reveal-delay-3" style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginBottom: 60 }}>
          <a href="#disponibilidade" style={{
            display: "inline-block", padding: "20px 52px",
            background: "var(--color-rose)", color: "white",
            fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 300,
            letterSpacing: "0.26em", textTransform: "uppercase", textDecoration: "none",
            transition: "background 0.3s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-rose-deep)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--color-rose)")}
          >
            Verificar Disponibilidade
          </a>
          <a href="mailto:docesopro.eventos@gmail.com" style={{
            display: "inline-block", padding: "20px 52px",
            background: "transparent", color: "white",
            border: "1px solid rgba(255,255,255,0.4)",
            fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 300,
            letterSpacing: "0.26em", textTransform: "uppercase", textDecoration: "none",
            transition: "border-color 0.3s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.8)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)")}
          >
            Enviar Email
          </a>
        </div>

        {/* Contact info */}
        <div className="reveal reveal-delay-3" style={{
          display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap",
          paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.1)",
        }}>
          {[
            { icon: "📧", label: "docesopro.eventos@gmail.com", href: "mailto:docesopro.eventos@gmail.com" },
            { icon: "📞", label: "916 022 185", href: "tel:+351916022185" },
            { icon: "📞", label: "919 238 031", href: "tel:+351919238031" },
            { icon: "📍", label: "Porto, Portugal", href: null },
          ].map((c) => (
            <div key={c.label} style={{ textAlign: "center" }}>
              <span style={{ fontSize: 20, display: "block", marginBottom: 8 }}>{c.icon}</span>
              {c.href ? (
                <a href={c.href} style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", textDecoration: "none", fontWeight: 300, letterSpacing: "0.04em" }}>{c.label}</a>
              ) : (
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>{c.label}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
