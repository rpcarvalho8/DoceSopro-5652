export function Marketing() {
  return (
    <section id="marketing" style={{ background: "var(--color-cream)", padding: "110px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p className="section-label reveal" style={{ justifyContent: "center" }}>Estratégia Digital</p>
          <h2 className="reveal reveal-delay-1" style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(34px, 3.2vw, 46px)",
            fontWeight: 300,
            color: "var(--color-ink)",
            marginBottom: 16,
          }}>
            Como <em style={{ fontStyle: "italic", color: "var(--color-rose-deep)" }}>chegamos até si</em>
          </h2>
          <p className="reveal reveal-delay-2" style={{ fontSize: 14, color: "var(--color-muted)", fontWeight: 300, maxWidth: 600, margin: "0 auto" }}>
            A Doce Sopro investe numa presença digital forte para que os noivos e famílias do Porto nos encontrem no momento certo.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }} className="mkt-grid">
          {[
            {
              icon: "🔍",
              title: "SEO Local",
              color: "var(--color-rose-light)",
              items: [
                "Google My Business otimizado para Porto",
                "Palavras-chave: 'catering casamento Porto', 'mesa de doces Porto'",
                "Avaliações Google integradas no site",
                "Schema markup para eventos",
                "Conteúdo de blog para posicionamento orgânico",
              ],
            },
            {
              icon: "📱",
              title: "Meta Ads (Instagram & Facebook)",
              color: "#e8f4e8",
              items: [
                "Campanhas de topo de funil com fotos de eventos",
                "Retargeting a visitantes do site",
                "Audiência: noivas/pais 25–45 anos, Porto e arredores",
                "Conteúdos: reels de eventos, bastidores, depoimentos",
                "Orçamento recomendado: 300–600€/mês",
              ],
            },
            {
              icon: "🎯",
              title: "Google Ads",
              color: "var(--color-nude)",
              items: [
                "Pesquisa: 'catering casamento Porto', 'buffet batizado'",
                "Display: remarketing com imagens de eventos",
                "Extensões de localização e chamada",
                "Rastreamento de conversões (pedidos de orçamento)",
                "Orçamento recomendado: 200–400€/mês",
              ],
            },
          ].map((card) => (
            <div
              key={card.title}
              className="reveal"
              style={{ background: card.color, padding: 40 }}
            >
              <div style={{ fontSize: 36, marginBottom: 20 }}>{card.icon}</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 22, fontWeight: 400, color: "var(--color-ink)", marginBottom: 20 }}>
                {card.title}
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {card.items.map((item) => (
                  <li key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ color: "var(--color-rose)", flexShrink: 0, marginTop: 2 }}>—</span>
                    <span style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.6, color: "#4A5E52" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quick wins */}
        <div className="reveal" style={{ marginTop: 60, background: "var(--color-rose)", padding: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }} className_2="mkt-cta-grid">
          <div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 28, fontWeight: 300, color: "white", marginBottom: 16 }}>
              Ações imediatas recomendadas
            </h3>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.8, fontWeight: 300 }}>
              Para maximizar a visibilidade da Doce Sopro no mercado do Porto, estas são as primeiras ações a implementar.
            </p>
          </div>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              "✓ Criar/verificar perfil Google My Business com fotos de eventos",
              "✓ Publicar 3x/semana no Instagram com reels de eventos",
              "✓ Pedir avaliações Google a clientes satisfeitos",
              "✓ Lançar campanha Meta Ads de 300€/mês para início",
              "✓ Criar lista de emails de clientes para newsletter sazonal",
            ].map((a) => (
              <li key={a} style={{ fontSize: 13, fontWeight: 300, color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>{a}</li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .mkt-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
