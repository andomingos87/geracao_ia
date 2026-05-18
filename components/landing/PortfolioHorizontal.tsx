/* eslint-disable @next/next/no-img-element */
import { Eyebrow } from "@/components/landing/icons";

type Tile =
  | {
      kind: "photo";
      size: "wide" | "std";
      seed: string;
      width: number;
      height: number;
      alt: string;
      tag: string;
      title: string;
      sub: string;
      ig?: { handle: string; avatar: string };
    }
  | {
      kind: "logo";
      bg: 1 | 2 | 3;
      mark: React.ReactNode;
      sub: string;
      alt: string;
    };

const TILES: Tile[] = [
  {
    kind: "photo",
    size: "wide",
    seed: "geracao-hero",
    width: 900,
    height: 700,
    alt: "Direção de arte em tons indigo e neutros",
    tag: "[ DIREÇÃO DE ARTE ]",
    title: 'Campanha "Setembro Azul"',
    sub: "CLIENTE · LUMA STUDIO",
  },
  {
    kind: "logo",
    bg: 2,
    alt: "Identidade — Nodo",
    mark: (
      <>
        <span className="br">[</span>
        <span className="nm">nodo</span>
        <span className="br">]</span>
      </>
    ),
    sub: "IDENTIDADE · 2025",
  },
  {
    kind: "photo",
    size: "std",
    seed: "geracao-ig1",
    width: 600,
    height: 700,
    alt: "Post de Instagram em layout editorial",
    tag: "[ INSTAGRAM ]",
    title: 'Carrossel — "5 prompts pra escrever melhor"',
    sub: "2.4K CURTIDAS · 312 SALVOS",
    ig: { handle: "@andersondoingos", avatar: "A" },
  },
  {
    kind: "photo",
    size: "wide",
    seed: "geracao-prod1",
    width: 1200,
    height: 700,
    alt: "Mockup de embalagem em ambiente minimalista",
    tag: "[ PRODUTO ]",
    title: "Embalagem — Casa Norte Café",
    sub: "PACKAGING · 2025",
  },
  {
    kind: "logo",
    bg: 1,
    alt: "Identidade — Praia Tech",
    mark: (
      <>
        <span className="nm">praia/</span>
        <span className="br">tech</span>
      </>
    ),
    sub: "IDENTIDADE · 2024",
  },
  {
    kind: "photo",
    size: "std",
    seed: "geracao-ig2",
    width: 600,
    height: 700,
    alt: "Post tipográfico com texto em destaque",
    tag: "[ INSTAGRAM ]",
    title: 'Reels — "ChatGPT vs Claude"',
    sub: "18K VIEWS · 1.1K CURTIDAS",
    ig: { handle: "@andersondoingos", avatar: "A" },
  },
  {
    kind: "logo",
    bg: 3,
    alt: "Identidade — Mesa Bistrô",
    mark: (
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        <span className="nm">Mesa</span>
        <span className="br" style={{ fontFamily: "var(--font-mono)" }}>
          .
        </span>
      </span>
    ),
    sub: "IDENTIDADE · 2025",
  },
  {
    kind: "photo",
    size: "wide",
    seed: "geracao-web1",
    width: 1200,
    height: 700,
    alt: "Mockup de website em tela de desktop",
    tag: "[ WEBSITE ]",
    title: "Landing — Studio Verão",
    sub: "WEB · 2025",
  },
];

export function PortfolioHorizontal() {
  return (
    <section className="portfolio-horizontal" data-screen-label="045 Portfólio">
      <div className="ph-sticky">
        <header className="ph-header">
          <Eyebrow label="PORTFÓLIO" />
          <h2 className="t-h1 text-(--color-text-primary)">
            Feito com Geração IA
          </h2>
          <p>
            Posts, identidades visuais, fotos e produtos criados a partir dos
            prompts da biblioteca.
          </p>
        </header>

        <div className="ph-track-wrap">
          <div className="ph-track">
            {TILES.map((tile, idx) => {
              if (tile.kind === "logo") {
                return (
                  <a
                    key={idx}
                    href="#"
                    className={`ph-tile size-logo logo-tile logo-bg-${tile.bg}`}
                    aria-label={tile.alt}
                  >
                    <div className="logo-mark">{tile.mark}</div>
                    <div className="portfolio-meta">
                      <p className="portfolio-sub">{tile.sub}</p>
                    </div>
                  </a>
                );
              }
              return (
                <a
                  key={idx}
                  href="#"
                  className={`ph-tile size-${tile.size}`}
                  aria-label={tile.alt}
                >
                  <img
                    className="portfolio-img"
                    src={`https://picsum.photos/seed/${tile.seed}/${tile.width}/${tile.height}`}
                    alt={tile.alt}
                    loading="lazy"
                    width={tile.width}
                    height={tile.height}
                  />
                  <div className="portfolio-overlay" />
                  {tile.ig && (
                    <div className="ig-head">
                      <span className="ig-avatar">{tile.ig.avatar}</span>
                      <span className="ig-handle">{tile.ig.handle}</span>
                    </div>
                  )}
                  <span className="badge portfolio-tag">{tile.tag}</span>
                  <div className="portfolio-meta">
                    <h3 className="portfolio-title">{tile.title}</h3>
                    <p className="portfolio-sub">{tile.sub}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="ph-progress" aria-hidden="true">
          <span>SCROLL</span>
          <span className="ph-progress-bar" />
          <span>↓</span>
        </div>
      </div>
    </section>
  );
}
