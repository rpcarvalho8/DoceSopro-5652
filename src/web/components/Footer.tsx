import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer style={{
      padding: "52px 60px",
      background: "var(--color-cream)",
      borderTop: "1px solid rgba(29,51,38,0.12)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Top row */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ color: "var(--color-ink)", marginBottom: 10 }}>
              <Logo height={44} />
            </div>
            <p style={{ fontSize: 13, color: "var(--color-muted)", fontStyle: "italic", fontFamily: "var(--font-serif)" }}>
              Celebrar nunca soube tão bem.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
              <a href="https://www.instagram.com/docesopro.eventos" target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--color-muted)", textDecoration: "none", fontSize: 12, fontWeight: 300, transition: "color 0.3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-rose)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Instagram
              </a>
              <a href="https://www.facebook.com/share/1CNAf6G5JF/" target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--color-muted)", textDecoration: "none", fontSize: 12, fontWeight: 300, transition: "color 0.3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-rose)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-rose)", marginBottom: 20, fontWeight: 300 }}>Navegação</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { href: "#sobre", label: "Sobre Nós" },
                { href: "#servicos", label: "Serviços" },
                { href: "#galeria", label: "Galeria" },
                { href: "#disponibilidade", label: "Disponibilidade" },
                { href: "#avaliacoes", label: "Avaliações" },
                { href: "#faq", label: "FAQ" },
              ].map((l) => (
                <a key={l.href} href={l.href} style={{ fontSize: 13, color: "var(--color-muted)", textDecoration: "none", fontWeight: 300, transition: "color 0.3s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-rose)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-rose)", marginBottom: 20, fontWeight: 300 }}>Serviços</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {["Casamentos", "Batizados", "Festas Elegantes", "Aniversários", "Eventos Corporativos"].map((s) => (
                <span key={s} style={{ fontSize: 13, color: "var(--color-muted)", fontWeight: 300 }}>{s}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-rose)", marginBottom: 20, fontWeight: 300 }}>Contacto</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="mailto:docesopro.eventos@gmail.com" style={{ fontSize: 13, color: "var(--color-muted)", textDecoration: "none", fontWeight: 300 }}>docesopro.eventos@gmail.com</a>
              <a href="tel:+351916022185" style={{ fontSize: 13, color: "var(--color-muted)", textDecoration: "none", fontWeight: 300 }}>916 022 185</a>
              <a href="tel:+351919238031" style={{ fontSize: 13, color: "var(--color-muted)", textDecoration: "none", fontWeight: 300 }}>919 238 031</a>
              <span style={{ fontSize: 13, color: "var(--color-muted)", fontWeight: 300 }}>Porto, Portugal</span>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ paddingTop: 24, borderTop: "1px solid rgba(29,51,38,0.08)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 11, color: "var(--color-muted)", fontWeight: 300 }}>
            © {new Date().getFullYear()} Doce Sopro. Todos os direitos reservados.
          </p>
          <a href="/admin" style={{ fontSize: 11, color: "rgba(29,51,38,0.3)", textDecoration: "none", fontWeight: 300 }}>
            Área Privada
          </a>
        </div>
      </div>
    </footer>
  );
}
