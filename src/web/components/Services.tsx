const services = [
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" style={{ width: 44, height: 44 }}>
        <path d="M22 8c0 0-10 6-10 14s4.5 10 10 10 10-2 10-10S22 8 22 8z" stroke="var(--color-rose)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 30l-4 6M30 30l4 6" stroke="var(--color-rose)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M16 36h12" stroke="var(--color-rose)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    name: "Casamentos",
    desc: "Mesas de doces, bolos de noiva e buffets de luxo que tornam o vosso dia ainda mais especial e memorável.",
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" style={{ width: 44, height: 44 }}>
        <circle cx="22" cy="18" r="7" stroke="var(--color-rose)" strokeWidth="1.2" />
        <path d="M10 36c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="var(--color-rose)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M30 10l2-2M32 14h2M28 8v-2" stroke="var(--color-rose)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    name: "Batizados",
    desc: "Criações delicadas e personalizadas que celebram a chegada de uma nova vida com toda a ternura e elegância.",
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" style={{ width: 44, height: 44 }}>
        <path d="M8 32h28M12 32V20l10-10 10 10v12" stroke="var(--color-rose)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="18" y="24" width="8" height="8" rx="1" stroke="var(--color-rose)" strokeWidth="1.2" />
        <path d="M22 12v-4M18 10l4-4 4 4" stroke="var(--color-rose)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    name: "Festas Elegantes",
    desc: "Aniversários, eventos corporativos e reuniões íntimas com catering exclusivo e apresentação impecável.",
  },
];

export function Services() {
  return (
    <section id="servicos" style={{ background: "var(--color-nude)", padding: "110px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 70 }}>
          <p className="section-label reveal" style={{ justifyContent: "center" }}>O Que Fazemos</p>
          <h2 className="reveal reveal-delay-1" style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(36px, 3.5vw, 50px)",
            fontWeight: 300,
            color: "var(--color-ink)",
            marginBottom: 16,
          }}>
            Para cada celebração,<br />uma experiência única
          </h2>
          <p className="reveal reveal-delay-2" style={{ fontSize: 14, color: "var(--color-muted)", fontWeight: 300 }}>
            Desenhamos cada proposta de raiz, pensada para si.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }} className="services-grid">
          {services.map((s, i) => (
            <div
              key={s.name}
              className={`reveal${i > 0 ? ` reveal-delay-${i}` : ""}`}
              style={{
                background: "var(--color-cream)",
                padding: "52px 44px",
                position: "relative",
                overflow: "hidden",
                cursor: "default",
                transition: "background 0.4s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "white";
                const line = e.currentTarget.querySelector(".service-line") as HTMLElement;
                if (line) line.style.transform = "scaleX(1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--color-cream)";
                const line = e.currentTarget.querySelector(".service-line") as HTMLElement;
                if (line) line.style.transform = "scaleX(0)";
              }}
            >
              <div className="service-line" style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                height: 2, background: "var(--color-rose)",
                transform: "scaleX(0)",
                transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
              }} />
              <div style={{ marginBottom: 28 }}>{s.icon}</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 24, fontWeight: 400, color: "var(--color-ink)", marginBottom: 14 }}>{s.name}</h3>
              <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.8, color: "var(--color-muted)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
