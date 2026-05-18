import { ArrowRight, Check, Eyebrow } from "@/components/landing/icons";

const FREE_BULLETS = [
  <>
    Acesso a <strong style={{ fontWeight: 600 }}>120+ prompts</strong>{" "}
    organizados por nicho e ferramenta (ChatGPT, Claude, Midjourney e outras)
  </>,
  <>Filtros por nicho, ferramenta e nível de experiência</>,
  <>Tutoriais rápidos de como ajustar cada prompt pro seu contexto</>,
  <>E-mail semanal com os novos prompts em destaque</>,
  <>Tudo gratuito. Sem cartão. Cancela quando quiser.</>,
];

export function Members() {
  return (
    <section data-screen-label="05 Área de Membros">
      <div className="container-base">
        <header className="section-header">
          <Eyebrow label="ÁREA DE MEMBROS" />
          <h2 className="t-h1 text-(--color-text-primary)">
            O que você desbloqueia ao criar sua conta
          </h2>
        </header>

        <div className="members-grid">
          <div className="members-card">
            <span className="badge badge-success">[ GRATUITO ]</span>
            <h3 className="t-h2 text-(--color-text-primary)">
              Repositório free, acesso permanente
            </h3>
            <ul className="members-list t-body text-(--color-text-primary)">
              {FREE_BULLETS.map((bullet, i) => (
                <li key={i}>
                  <Check className="check" size={20} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="pro-card">
            <span className="badge badge-accent">[ EM BREVE ]</span>
            <h3 className="t-h2 text-(--color-text-primary)">Geração IA Pro</h3>
            <p>
              Trilhas completas por objetivo (renda, produtividade, automação),
              biblioteca de prompts avançados, lives mensais com Anderson e
              comunidade fechada.
            </p>
            <a href="#" className="btn btn-secondary">
              Quero entrar na lista de espera
              <ArrowRight className="arrow" size={16} />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
