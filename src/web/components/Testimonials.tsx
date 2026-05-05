import { useState, useEffect } from "react";

interface Testimonial {
  id: number;
  name: string;
  eventType: string;
  date: string;
  content: string;
  rating: number;
}

function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="star" style={{ fontSize: 16, color: i < n ? "#d4a853" : "#e0e0e0" }}>★</span>
      ))}
    </div>
  );
}

const FALLBACK: Testimonial[] = [
  { id: 1, name: "Ana & Rodrigo", eventType: "Casamento", date: "Setembro 2024", content: "A Doce Sopro transformou o nosso casamento num sonho. Cada detalhe foi tratado com um cuidado e uma beleza que nunca esqueceremos.", rating: 5 },
  { id: 2, name: "Família Oliveira", eventType: "Batizado", date: "Março 2024", content: "Ficámos encantados com a delicadeza e perfeição de cada peça. Os nossos convidados não paravam de elogiar!", rating: 5 },
  { id: 3, name: "Marta Ferreira", eventType: "Festa Elegante", date: "Dezembro 2023", content: "Profissionalismo e criatividade em estado puro. A Doce Sopro fez do aniversário da minha mãe um momento verdadeiramente especial.", rating: 5 },
  { id: 4, name: "Carlos & Sofia", eventType: "Casamento", date: "Junho 2024", content: "Simplesmente perfeito. A mesa de doces foi o elemento mais fotografado do nosso casamento. Obrigado por tudo!", rating: 5 },
];

export function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>(FALLBACK);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((data) => { if (data.length > 0) setItems(data); })
      .catch(() => {});
  }, []);

  function go(dir: 1 | -1) {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + dir + items.length) % items.length);
      setAnimating(false);
    }, 200);
  }

  const t = items[current];

  return (
    <section id="avaliacoes" style={{ background: "var(--color-cream)", padding: "120px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p className="section-label reveal" style={{ justifyContent: "center" }}>Avaliações</p>
          <h2 className="reveal reveal-delay-1" style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(34px, 3.2vw, 46px)",
            fontWeight: 300,
            color: "var(--color-ink)",
          }}>
            O que dizem os nossos <em style={{ fontStyle: "italic", color: "var(--color-rose-deep)" }}>clientes</em>
          </h2>
        </div>

        {/* Main quote */}
        <div style={{ textAlign: "center", maxWidth: 820, margin: "0 auto", opacity: animating ? 0 : 1, transition: "opacity 0.2s" }}>
          <span style={{ fontFamily: "var(--font-serif)", fontSize: 100, lineHeight: 0.6, color: "var(--color-rose-light)", display: "block", marginBottom: 24, fontStyle: "italic" }}>"</span>
          <Stars n={t.rating} />
          <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px, 2.4vw, 28px)", fontWeight: 300, fontStyle: "italic", lineHeight: 1.55, color: "var(--color-ink)", marginBottom: 32 }}>
            {t.content}
          </p>
          <p style={{ fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: "var(--color-muted)" }}>
            <strong style={{ color: "var(--color-rose-deep)", fontWeight: 300 }}>{t.name}</strong>
            {t.eventType && <> &nbsp;·&nbsp; {t.eventType}</>}
            {t.date && <>, {t.date}</>}
          </p>
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, marginTop: 48 }}>
          <button onClick={() => go(-1)} style={{
            width: 48, height: 48, borderRadius: "50%",
            border: "1px solid rgba(29,51,38,0.2)",
            background: "none", cursor: "pointer", fontSize: 18, color: "var(--color-rose)",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.3s",
          }}>‹</button>

          <div style={{ display: "flex", gap: 8 }}>
            {items.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} style={{
                width: i === current ? 24 : 8, height: 8,
                borderRadius: 4,
                background: i === current ? "var(--color-rose)" : "var(--color-rose-light)",
                border: "none", cursor: "pointer",
                transition: "all 0.4s",
              }} />
            ))}
          </div>

          <button onClick={() => go(1)} style={{
            width: 48, height: 48, borderRadius: "50%",
            border: "1px solid rgba(29,51,38,0.2)",
            background: "none", cursor: "pointer", fontSize: 18, color: "var(--color-rose)",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.3s",
          }}>›</button>
        </div>

        {/* All cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginTop: 64 }} className="testi-grid">
          {items.map((item, i) => (
            <div
              key={item.id}
              className="reveal"
              style={{
                background: i === current ? "var(--color-rose)" : "white",
                padding: 32,
                cursor: "pointer",
                transition: "all 0.4s",
              }}
              onClick={() => setCurrent(i)}
            >
              <Stars n={item.rating} />
              <p style={{
                fontSize: 14, fontWeight: 300, lineHeight: 1.7,
                color: i === current ? "rgba(255,255,255,0.9)" : "var(--color-muted)",
                marginBottom: 20,
                fontStyle: "italic",
                fontFamily: "var(--font-serif)",
              }}>
                "{item.content.length > 100 ? item.content.slice(0, 100) + "…" : item.content}"
              </p>
              <p style={{
                fontSize: 12, fontWeight: 300,
                color: i === current ? "rgba(255,255,255,0.7)" : "var(--color-muted)",
                letterSpacing: "0.06em",
              }}>
                <strong style={{ color: i === current ? "white" : "var(--color-ink)", fontWeight: 400 }}>{item.name}</strong>
                {item.eventType && <><br />{item.eventType}{item.date ? `, ${item.date}` : ""}</>}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .testi-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 560px) { .testi-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
