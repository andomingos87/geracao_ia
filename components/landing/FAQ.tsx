import { Eyebrow } from "@/components/landing/icons";

const FAQS: { q: string; a: string; open?: boolean }[] = [
  {
    q: "Preciso saber programar?",
    a: "Não. Zero código. Os prompts já estão prontos — você só copia, cola na ferramenta (ChatGPT, Claude, etc.) e ajusta o que está entre colchetes pro seu caso.",
    open: true,
  },
  {
    q: "É realmente gratuito?",
    a: "Sim. Você cria a conta com e-mail, sem cartão, sem pegadinha. O acesso ao repositório free é permanente.",
  },
  {
    q: "Vou receber muito e-mail?",
    a: "Um por semana, com os prompts novos em destaque. Nada de spam. Cancela em um clique quando quiser.",
  },
  {
    q: "Não tenho tempo pra mais um curso.",
    a: "Boa — porque isto não é um curso. É um repositório que você consulta quando precisa. 10 minutos por dia já muda o que você consegue produzir.",
  },
  {
    q: "Já tentei IA antes e não funcionou. Por que vai funcionar agora?",
    a: "Porque antes você estava escrevendo prompt no escuro. Aqui o prompt já foi testado, tem contexto e instrução do que ajustar. A diferença é grande.",
  },
  {
    q: "Vou ter acesso a quais ferramentas?",
    a: "Os prompts funcionam em qualquer LLM (ChatGPT, Claude, Gemini, Copilot) e cobrem também ferramentas de imagem (Midjourney). Cada prompt indica em qual ferramenta foi testado.",
  },
];

export function FAQ() {
  return (
    <section data-screen-label="06 FAQ">
      <div className="container-narrow">
        <header className="section-header">
          <Eyebrow label="FAQ" />
          <h2 className="t-h1 text-(--color-text-primary)">
            Perguntas que todo mundo faz antes de criar a conta
          </h2>
        </header>

        <div className="faq-list">
          {FAQS.map((item) => (
            <details key={item.q} className="faq-item" open={item.open}>
              <summary>
                <h3 className="faq-q">{item.q}</h3>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-body t-body">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
