const PURPLE_ITEMS: [string, string][] = [
  ["MARKETING", "Plano de conteúdo mensal completo"],
  ["VENDAS", "Pitch de vendas em 3 frases"],
  ["FREELANCER", "Proposta comercial profissional"],
  ["RH", "Descrição de vaga objetiva"],
  ["CONTEÚDO", "Roteiro de Reels com gancho"],
  ["E-COMMERCE", "Descrição de produto que vende"],
  ["EDUCAÇÃO", "Plano de aula em 5 passos"],
  ["COPY", "Headline em 7 variações"],
];

const DARK_ITEMS: [string, string][] = [
  ["EMAIL", "Sequência de boas-vindas"],
  ["DESIGN", "Brief criativo estruturado"],
  ["ESTRATÉGIA", "Análise SWOT em 2 minutos"],
  ["ATENDIMENTO", "Resposta a reclamação difícil"],
  ["PRODUTO", "Roadmap em uma página"],
  ["FINANCEIRO", "Análise de fluxo de caixa"],
  ["JURÍDICO", "Contrato simples revisado"],
  ["DEV", "Code review estruturado"],
];

function Track({ items }: { items: [string, string][] }) {
  return (
    <div className="marquee">
      <div className="marquee-track" data-marquee-loop aria-hidden="true">
        {items.map(([tag, title], i) => (
          <span key={`${tag}-${i}`} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <span className="marquee-item">
              <span className="tag">[ {tag} ]</span> {title}
            </span>
            <span className="marquee-dot">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquees() {
  return (
    <section className="marquee-diagonals" data-screen-label="035 Marquees">
      <div className="marquee-band band-purple">
        <Track items={PURPLE_ITEMS} />
      </div>
      <div className="marquee-band band-dark">
        <Track items={DARK_ITEMS} />
      </div>
    </section>
  );
}
