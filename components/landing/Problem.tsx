import { Eyebrow } from "@/components/landing/icons";

export function Problem() {
  return (
    <section data-screen-label="02 Problema">
      <div className="container-narrow">
        <div className="problem-eyebrow-wrap">
          <Eyebrow label="O PROBLEMA" />
        </div>

        <h2 className="t-h1 problem-headline text-(--color-text-primary)">
          Você já abriu o ChatGPT,
          <br />
          não soube o que perguntar e fechou.
        </h2>
        <p
          className="t-h3 problem-sub text-(--color-brand)"
          style={{ fontWeight: 500 }}
        >
          Não foi culpa sua.
        </p>

        <p className="t-body-lg problem-intro text-(--color-text-secondary)">
          Toda vez que você tenta usar IA do zero, três coisas acontecem:
        </p>

        <ol className="problem-list t-body text-(--color-text-primary)">
          <li>
            <span className="problem-num">01</span>
            <span>
              Você olha pra caixa de texto em branco e não sabe o que digitar.
            </span>
          </li>
          <li>
            <span className="problem-num">02</span>
            <span>
              Quando digita, o resultado vem genérico — nada que dê pra usar de
              verdade no seu trabalho.
            </span>
          </li>
          <li>
            <span className="problem-num">03</span>
            <span>
              Em vez de testar de novo, você fecha a aba e volta pro Google.
            </span>
          </li>
        </ol>

        <div className="problem-close">
          <p className="t-h3 text-(--color-text-primary)">
            O problema não é a IA. É que ninguém te mostrou o que pedir pra ela.
          </p>
        </div>
      </div>
    </section>
  );
}
