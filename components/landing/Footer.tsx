import Image from "next/image";
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/landing/icons";

export function Footer() {
  return (
    <footer className="site-footer" data-screen-label="08 Footer">
      <div className="container-base">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image
              className="logo"
              src="/brand/wordmark-horizontal-light.svg"
              alt="Geração IA"
              width={105}
              height={28}
            />
            <p className="t-caption">
              Repositório de prompts pra quem quer usar IA hoje.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navegar</h4>
            <ul>
              <li>
                <a href="#">Entrar</a>
              </li>
              <li>
                <a href="#">Termos de uso</a>
              </li>
              <li>
                <a href="#">Política de privacidade</a>
              </li>
              <li>
                <a href="mailto:contato@andersondomingos.com.br">Contato</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Social</h4>
            <div className="footer-social">
              <a href="#" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="YouTube">
                <YoutubeIcon />
              </a>
              <a href="#" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Geração IA. Construído por Anderson Domingos.</span>
          <span className="footer-watermark">[ GERAÇÃO IA ]</span>
        </div>
      </div>
    </footer>
  );
}
