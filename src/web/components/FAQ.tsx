import { useState } from "react";

const faqs = [
  {
    q: "Com quanto tempo de antecedência devo fazer o pedido?",
    a: "Recomendamos um mínimo de 3 meses para eventos de grande dimensão como casamentos e 1 mês para eventos mais pequenos. Quanto mais cedo, melhor para garantir a sua data.",
  },
  {
    q: "A Doce Sopro faz entregas no Porto e arredores?",
    a: "Sim, fazemos entregas e montagem em todo o Porto e região Norte. Para eventos fora desta área, por favor contacte-nos para verificar disponibilidade.",
  },
  {
    q: "É possível personalizar os sabores e a decoração?",
    a: "Absolutamente! Cada proposta é criada de raiz para si. Adaptamos sabores, cores, temas e apresentação à sua visão e ao tema do evento.",
  },
  {
    q: "Como funciona o processo de pedido de orçamento?",
    a: "Selecione a sua data no calendário, preencha o formulário com os detalhes do evento e envie o pedido. Entraremos em contacto em menos de 24 horas com uma proposta personalizada.",
  },
  {
    q: "É possível fazer uma degustação antes do evento?",
    a: "Sim, oferecemos sessões de degustação mediante marcação. É a melhor forma de garantir que tudo está ao seu gosto antes do grande dia.",
  },
  {
    q: "Qual é a política de cancelamento?",
    a: "Cancelamentos até 30 dias antes do evento têm reembolso total do sinal. Entre 15 e 30 dias, 50% do valor. Menos de 15 dias, o sinal não é reembolsável. Consulte os nossos termos completos.",
  },
  {
    q: "Trabalham com dietas específicas (sem glúten, vegan, etc.)?",
    a: "Sim, preparamos opções para intolerâncias alimentares e dietas específicas. Por favor indique as necessidades no formulário de pedido para que possamos incluir na proposta.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" style={{ background: "var(--color-nude)", padding: "110px 60px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p className="section-label reveal" style={{ justifyContent: "center" }}>Perguntas Frequentes</p>
          <h2 className="reveal reveal-delay-1" style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(34px, 3.2vw, 46px)",
            fontWeight: 300,
            color: "var(--color-ink)",
          }}>
            Tem <em style={{ fontStyle: "italic", color: "var(--color-rose-deep)" }}>dúvidas?</em>
          </h2>
        </div>

        <div>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                borderBottom: "1px solid rgba(29,51,38,0.12)",
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "24px 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  textAlign: "left",
                }}
              >
                <span style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 19,
                  fontWeight: 400,
                  color: open === i ? "var(--color-rose)" : "var(--color-ink)",
                  transition: "color 0.3s",
                  lineHeight: 1.4,
                }}>
                  {faq.q}
                </span>
                <span style={{
                  fontSize: 20,
                  color: "var(--color-rose)",
                  flexShrink: 0,
                  transform: open === i ? "rotate(45deg)" : "rotate(0)",
                  transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 28, height: 28,
                }}>
                  +
                </span>
              </button>
              <div style={{
                maxHeight: open === i ? 300 : 0,
                overflow: "hidden",
                transition: "max-height 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
              }}>
                <p style={{
                  fontSize: 15,
                  fontWeight: 300,
                  lineHeight: 1.8,
                  color: "#4A5E52",
                  paddingBottom: 24,
                }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 60 }}>
          <p style={{ fontSize: 14, color: "var(--color-muted)", marginBottom: 20 }}>Não encontrou resposta à sua dúvida?</p>
          <a href="#contacto" style={{
            display: "inline-block",
            padding: "16px 48px",
            background: "var(--color-rose)",
            color: "white",
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            fontWeight: 300,
            letterSpacing: "0.26em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}>
            Fale Connosco
          </a>
        </div>
      </div>
    </section>
  );
}
