import { ArrowRight, Check, CopyIcon, Eyebrow } from "@/components/landing/icons";

export function Hero() {
  return (
    <section className="hero" data-screen-label="01 Hero">
      <div className="hero-glow" aria-hidden="true" />
      <span className="hero-bracket tl" aria-hidden="true">
        [
      </span>
      <span className="hero-bracket br" aria-hidden="true">
        ]
      </span>

      <div className="container-base">
        <div className="hero-grid">
          <div className="hero-copy">
            <Eyebrow label="GERAÇÃO IA · REPOSITÓRIO GRATUITO" />
            <h1 className="t-display hero-headline text-(--color-text-primary)">
              Em 2025, não saber usar IA é como
              <br />
              não saber usar o Google em 2010.
            </h1>
            <p className="t-body-lg hero-sub text-(--color-text-secondary)">
              Não é sobre virar programador. É sobre saber o que pedir pra IA —
              e ter os prompts prontos pra quando você precisar.
            </p>

            <ul className="hero-bullets t-body text-(--color-text-primary)">
              <li>
                <Check className="check" />
                <span>
                  <strong style={{ fontWeight: 600 }}>120+ prompts</strong>{" "}
                  organizados por nicho — copia, ajusta e usa
                </span>
              </li>
              <li>
                <Check className="check" />
                <span>
                  Novos prompts{" "}
                  <strong style={{ fontWeight: 600 }}>toda semana</strong>,
                  baseados no que está funcionando agora
                </span>
              </li>
              <li>
                <Check className="check" />
                <span>
                  Acesso imediato — sem código, sem curso longo, sem promessa
                  vazia
                </span>
              </li>
            </ul>

            <div className="hero-cta-row">
              <a href="#" className="btn">
                Quero acesso gratuito
                <ArrowRight className="arrow" size={18} />
              </a>
            </div>
            <p className="t-caption hero-micro text-(--color-text-muted)">
              Sem cartão. Leva 30 segundos.
            </p>
          </div>

          <div className="mockup-wrap" aria-hidden="true">
            <div className="prompt-card-back" />
            <article className="prompt-card">
              <div className="prompt-card-head">
                <span className="badge">[ NOVO ]</span>
                <span className="prompt-card-niche">MARKETING</span>
              </div>
              <h3 className="t-h3 prompt-card-title">
                Plano de conteúdo mensal completo
              </h3>
              <pre className="prompt-snippet">{`Aja como um estrategista de conteúdo
sênior. Crie um plano editorial de
30 dias para o nicho [SEU NICHO],
considerando 3 pilares de tema, 4
formatos por semana e CTAs claros…`}</pre>
              <div className="prompt-card-foot">
                <CopyIcon />
                <span>Copiar prompt</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
