import { useEffect, useState } from "react";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section style={{
      position: "relative",
      height: "100vh",
      minHeight: 700,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    }}>
      {/* Background */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: `
          linear-gradient(160deg, rgba(15,31,22,0.65) 0%, rgba(29,51,38,0.48) 50%, rgba(50,85,60,0.35) 100%),
          url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1800&q=85&auto=format&fit=crop') center/cover no-repeat
        `,
        transform: loaded ? "scale(1)" : "scale(1.04)",
        transition: "transform 8s ease-out",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 50% 80%, rgba(29,51,38,0.22) 0%, transparent 70%)",
      }} />

      {/* Content */}
      <div style={{
        position: "relative",
        textAlign: "center",
        padding: "0 40px",
        maxWidth: 860,
        opacity: 0,
        transform: "translateY(30px)",
        animation: "fadeUp 1.2s 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      }}>
        <span style={{
          display: "inline-block",
          fontFamily: "var(--font-sans)",
          fontSize: 11,
          fontWeight: 300,
          letterSpacing: "0.32em",
          textTransform: "uppercase" as const,
          color: "rgba(255,255,255,0.65)",
          marginBottom: 28,
        }}>
          Criação de Eventos & Design — Porto
        </span>

        <h1 style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(52px, 7vw, 88px)",
          fontWeight: 300,
          lineHeight: 1.05,
          color: "white",
          letterSpacing: "-0.01em",
          marginBottom: 28,
        }}>
          Cada detalhe conta<br />
          uma <em style={{ fontStyle: "italic", color: "var(--color-rose-light)" }}>história de amor</em>
        </h1>

        <p style={{
          fontSize: 15,
          fontWeight: 300,
          letterSpacing: "0.06em",
          color: "rgba(255,255,255,0.72)",
          marginBottom: 52,
          lineHeight: 1.8,
        }}>
          Criamos experiências inesquecíveis para os momentos<br />
          que ficam para sempre na memória.
        </p>

        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#disponibilidade" style={{
            display: "inline-block",
            padding: "18px 48px",
            background: "var(--color-rose)",
            color: "white",
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            fontWeight: 300,
            letterSpacing: "0.26em",
            textTransform: "uppercase" as const,
            textDecoration: "none",
            transition: "background 0.3s",
          }}>
            Ver Disponibilidade
          </a>
          <a href="#contacto" style={{
            display: "inline-block",
            padding: "18px 48px",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.55)",
            color: "white",
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            fontWeight: 300,
            letterSpacing: "0.26em",
            textTransform: "uppercase" as const,
            textDecoration: "none",
            transition: "border-color 0.3s",
          }}>
            Pedir Orçamento
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: 44,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: 0,
        animation: "fadeIn 1s 1.6s forwards",
      }}>
        <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.45)" }}>
          Descubra
        </span>
        <div style={{
          width: 1, height: 48,
          background: "linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)",
          animation: "scrollPulse 2s 2s ease-in-out infinite",
        }} />
      </div>
    </section>
  );
}
