import {
  CopyIcon,
  Eyebrow,
  GridIcon,
  RefreshIcon,
} from "@/components/landing/icons";

const SOLUTIONS = [
  {
    icon: <GridIcon />,
    title: "Por nicho.",
    body: "Marketing, vendas, criação de conteúdo, RH, educação, e-commerce, freelancer. Você acha o seu em 10 segundos.",
  },
  {
    icon: <CopyIcon size={22} />,
    title: "Pronto pra usar.",
    body: "Cada prompt vem com contexto: pra que serve, como ajustar, qual resultado esperar. Sem adivinhação.",
  },
  {
    icon: <RefreshIcon />,
    title: "Sempre atualizado.",
    body: "Novos prompts toda semana, baseados no que está funcionando agora. Você nunca volta pra encontrar a mesma coisa de antes.",
  },
];

export function Solution() {
  return (
    <section data-screen-label="03 Solução">
      <div className="container-base">
        <header className="section-header">
          <Eyebrow label="A SOLUÇÃO" />
          <h2 className="t-h1 text-(--color-text-primary)">
            Um repositório de prompts prontos, por nicho, atualizado toda
            semana.
          </h2>
          <p className="t-body-lg text-(--color-text-secondary)">
            Você não precisa descobrir o prompt certo — ele já existe. Você só
            precisa pegar, ajustar e usar.
          </p>
        </header>

        <div className="solution-grid">
          {SOLUTIONS.map((s) => (
            <article key={s.title} className="card">
              <div className="card-icon" aria-hidden="true">
                {s.icon}
              </div>
              <h3 className="t-h3 text-(--color-text-primary)">{s.title}</h3>
              <p className="t-body text-(--color-text-secondary)">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
