const photos = [
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop", alt: "Mesa de casamento" },
  { src: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&q=80&auto=format&fit=crop", alt: "Detalhes de doces" },
  { src: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80&auto=format&fit=crop", alt: "Bolo elegante" },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80&auto=format&fit=crop", alt: "Celebração" },
  { src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80&auto=format&fit=crop", alt: "Mesa de doces" },
  { src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80&auto=format&fit=crop", alt: "Pastelaria fina" },
];

export function Gallery() {
  return (
    <section id="galeria" style={{ background: "var(--color-cream)" }}>
      {/* Header */}
      <div style={{ textAlign: "center", padding: "80px 60px 48px" }}>
        <p className="section-label reveal" style={{ justifyContent: "center" }}>O Nosso Trabalho</p>
        <h2 className="reveal reveal-delay-1" style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(34px, 3.2vw, 46px)",
          fontWeight: 300,
          color: "var(--color-ink)",
          marginBottom: 16,
        }}>
          Momentos que <em style={{ fontStyle: "italic", color: "var(--color-rose-deep)" }}>criamos juntos</em>
        </h2>
        <p className="reveal reveal-delay-2" style={{ fontSize: 14, color: "var(--color-muted)", fontWeight: 300 }}>
          Cada imagem conta uma história de cuidado e dedicação.
        </p>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr", height: 460, overflow: "hidden" }} className="gallery-grid">
        {photos.slice(0, 4).map((p) => (
          <div key={p.src} style={{ position: "relative", overflow: "hidden" }}
            onMouseEnter={(e) => {
              const img = e.currentTarget.querySelector("img") as HTMLImageElement;
              if (img) { img.style.transform = "scale(1)"; img.style.filter = "saturate(0.9) brightness(1)"; }
            }}
            onMouseLeave={(e) => {
              const img = e.currentTarget.querySelector("img") as HTMLImageElement;
              if (img) { img.style.transform = "scale(1.05)"; img.style.filter = "saturate(0.75) brightness(0.95)"; }
            }}
          >
            <img src={p.src} alt={p.alt} style={{
              width: "100%", height: "100%", objectFit: "cover",
              transform: "scale(1.05)",
              transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), filter 0.8s",
              filter: "saturate(0.75) brightness(0.95)",
            }} />
          </div>
        ))}
      </div>

      {/* Second row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", height: 340, overflow: "hidden" }} className="gallery-grid2">
        {photos.slice(4, 6).map((p) => (
          <div key={p.src} style={{ position: "relative", overflow: "hidden" }}
            onMouseEnter={(e) => {
              const img = e.currentTarget.querySelector("img") as HTMLImageElement;
              if (img) { img.style.transform = "scale(1)"; img.style.filter = "saturate(0.9) brightness(1)"; }
            }}
            onMouseLeave={(e) => {
              const img = e.currentTarget.querySelector("img") as HTMLImageElement;
              if (img) { img.style.transform = "scale(1.05)"; img.style.filter = "saturate(0.75) brightness(0.95)"; }
            }}
          >
            <img src={p.src} alt={p.alt} style={{
              width: "100%", height: "100%", objectFit: "cover",
              transform: "scale(1.05)",
              transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), filter 0.8s",
              filter: "saturate(0.75) brightness(0.95)",
            }} />
          </div>
        ))}
      </div>

      {/* Video section */}
      <div style={{ padding: "80px 60px", maxWidth: 1000, margin: "0 auto" }}>
        <p className="section-label reveal" style={{ justifyContent: "center", marginBottom: 40 }}>Vídeo</p>
        <div className="reveal" style={{
          position: "relative",
          paddingBottom: "56.25%",
          background: "var(--color-nude)",
          borderRadius: 0,
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            background: `
              linear-gradient(160deg, rgba(15,31,22,0.65) 0%, rgba(29,51,38,0.48) 100%),
              url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1000&q=80&auto=format&fit=crop') center/cover
            `,
          }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              border: "2px solid rgba(255,255,255,0.7)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
              transition: "background 0.3s",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M10 7l14 7-14 7V7z" fill="white" />
              </svg>
            </div>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 20, fontFamily: "var(--font-sans)", fontWeight: 300 }}>
              Ver o nosso trabalho
            </p>
          </div>
        </div>
        <p style={{ textAlign: "center", fontSize: 12, color: "var(--color-muted)", marginTop: 20, fontStyle: "italic", fontFamily: "var(--font-serif)" }}>
          Siga-nos no Instagram{" "}
          <a href="https://www.instagram.com/docesopro.eventos" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-rose)", textDecoration: "none" }}>
            @docesopro.eventos
          </a>{" "}
          para ver os últimos trabalhos.
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .gallery-grid { grid-template-columns: 1fr 1fr !important; height: 360px !important; }
          .gallery-grid2 { height: 200px !important; }
        }
      `}</style>
    </section>
  );
}
