import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Eventos" },
    { href: "#galeria", label: "Galeria" },
    { href: "#disponibilidade", label: "Disponibilidade" },
    { href: "#avaliacoes", label: "Avaliações" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: scrolled ? "16px 60px" : "24px 60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(247,250,248,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(29,51,38,0.12)" : "none",
        transition: "all 0.4s ease",
      }}
    >
      <a href="#" style={{ textDecoration: "none", color: scrolled ? "var(--color-ink)" : "white" }}>
        <Logo height={44} />
      </a>

      {/* Desktop links */}
      <ul style={{ display: "flex", gap: 36, listStyle: "none", margin: 0 }} className="hidden md:flex">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              style={{
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: scrolled ? "var(--color-muted)" : "rgba(255,255,255,0.8)",
                textDecoration: "none",
                transition: "color 0.3s",
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-rose)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = scrolled ? "var(--color-muted)" : "rgba(255,255,255,0.8)")}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "none", border: "none", cursor: "pointer",
          color: scrolled ? "var(--color-ink)" : "white",
          fontSize: 24, lineHeight: 1, padding: 8,
        }}
        className="md:hidden"
        aria-label="Menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "var(--color-cream)",
          zIndex: 200,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
        }}>
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: "absolute", top: 24, right: 24,
              background: "none", border: "none", cursor: "pointer",
              fontSize: 24, color: "var(--color-ink)",
            }}
          >✕</button>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 32,
                fontWeight: 300,
                color: "var(--color-ink)",
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
