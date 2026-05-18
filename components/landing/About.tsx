import Image from "next/image";
import { Eyebrow } from "@/components/landing/icons";

export function About() {
  return (
    <section data-screen-label="04 Sobre">
      <div className="container-md">
        <div className="about-grid">
          <div
            className="about-photo"
            role="img"
            aria-label="Foto de Anderson Domingos (em breve)"
          >
            <span className="placeholder-label">[ FOTO EM BREVE ]</span>
            <Image
              className="glyph-img"
              src="/brand/glyph.svg"
              alt=""
              width={112}
              height={112}
            />
          </div>

          <div className="about-text">
            <Eyebrow label="SOBRE" />
            <h2 className="t-h1 text-(--color-text-primary)">
              Quem está por trás
            </h2>
            <p className="t-body-lg text-(--color-text-secondary)">
              <span className="lead-word">Sou</span> Anderson Domingos.
              Desenvolvedor há 8 anos — uso IA todo dia pra construir produtos
              reais, não pra dar palestra sobre o futuro.
            </p>
            <p className="t-body-lg text-(--color-text-secondary)">
              A Geração IA existe porque eu queria ter tido isso quando comecei:
              um lugar com prompts que funcionam, organizados, sem hype.
            </p>
            <p className="t-body-lg text-(--color-text-secondary)">
              Aqui você aprende o que eu uso. Sem teoria, sem promessa de
              resultado milagroso. Só o que aplica hoje.
            </p>
            <div className="about-social">
              <a href="#" aria-label="LinkedIn de Anderson">
                [ linkedin ]
              </a>
              <a href="#" aria-label="Instagram de Anderson">
                [ instagram ]
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
