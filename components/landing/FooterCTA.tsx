import { ArrowRight } from "@/components/landing/icons";

export function FooterCTA() {
  return (
    <section data-screen-label="07 Footer CTA">
      <div className="container-md">
        <div className="footer-cta-wrap holo">
          <div className="footer-cta-glow" aria-hidden="true" />
          <div className="holo-spot" aria-hidden="true" />
          <div className="holo-sheen" aria-hidden="true" />
          <div className="holo-line" aria-hidden="true" />
          <span className="footer-cta-brackets left" aria-hidden="true">
            [
          </span>
          <span className="footer-cta-brackets right" aria-hidden="true">
            ]
          </span>

          <div className="footer-cta-content">
            <h2 className="t-display text-(--color-text-primary)">
              Você pode continuar adiando.
              <br />
              Ou pode começar agora.
            </h2>
            <p className="t-body-lg text-(--color-text-secondary)">
              IA não vai te esperar. Mas os prompts já estão prontos.
            </p>
            <a href="#" className="btn btn-lg">
              Quero acesso gratuito
              <ArrowRight className="arrow" size={20} />
            </a>
            <p className="t-caption footer-cta-micro">
              Sem cartão. Leva 30 segundos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
