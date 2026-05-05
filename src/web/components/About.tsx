export function About() {
  return (
    <section id="sobre" style={{ padding: "130px 60px 100px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 80,
        alignItems: "center",
      }} className="about-grid">
        {/* Visual */}
        <div className="reveal" style={{ position: "relative" }}>
          <img
            src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=85&auto=format&fit=crop"
            alt="Mesa de doces elegante"
            style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", filter: "saturate(0.85) brightness(1.03)", display: "block" }}
          />
          <img
            src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80&auto=format&fit=crop"
            alt="Detalhe de pastelaria"
            style={{
              position: "absolute", bottom: -36, right: -36,
              width: "48%", aspectRatio: "1", objectFit: "cover",
              border: "6px solid var(--color-cream)",
              filter: "saturate(0.85) brightness(1.03)",
            }}
          />
          <div style={{
            position: "absolute", top: -20, left: -20,
            width: 96, height: 96, borderRadius: "50%",
            background: "var(--color-rose-light)",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: 28, fontWeight: 300, color: "var(--color-rose-deep)", lineHeight: 1 }}>12</span>
            <span style={{ fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-rose-deep)", fontWeight: 300 }}>anos</span>
          </div>
        </div>

        {/* Text */}
        <div style={{ paddingTop: 20 }}>
          <p className="section-label reveal">A Nossa História</p>
          <h2 className="reveal reveal-delay-1" style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(34px, 3.2vw, 46px)",
            fontWeight: 300,
            lineHeight: 1.18,
            color: "var(--color-ink)",
            marginBottom: 28,
          }}>
            Mais do que doces —<br />
            <em style={{ fontStyle: "italic", color: "var(--color-rose-deep)" }}>momentos que ficam</em>
          </h2>
          <p className="reveal reveal-delay-2" style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: "#4A5E52", marginBottom: 20 }}>
            Na Doce Sopro, acreditamos que cada celebração merece ser tratada como obra de arte. Desde o primeiro encontro até ao último sorriso, acompanhamos cada detalhe com a mesma dedicação e paixão com que criamos as nossas peças.
          </p>
          <p className="reveal reveal-delay-2" style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: "#4A5E52", marginBottom: 28 }}>
            A nossa equipa trabalha exclusivamente para si, criando experiências únicas que refletem a sua história, os seus gostos e a essência do vosso momento especial.
          </p>

          <div className="reveal reveal-delay-3" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20,
            marginTop: 40, paddingTop: 40,
            borderTop: "1px solid rgba(29,51,38,0.15)",
          }}>
            {[
              { num: "+400", label: "eventos realizados" },
              { num: "100%", label: "feito à mão" },
              { num: "48h", label: "de atenção total" },
              { num: "∞", label: "amor em cada peça" },
            ].map((v) => (
              <div key={v.label}>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: 32, fontWeight: 300, color: "var(--color-rose-deep)", lineHeight: 1, marginBottom: 4 }}>{v.num}</div>
                <div style={{ fontSize: 12, letterSpacing: "0.1em", color: "var(--color-muted)", fontWeight: 300 }}>{v.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
