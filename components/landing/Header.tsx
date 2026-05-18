import Image from "next/image";
import { ArrowRight } from "@/components/landing/icons";

export function Header() {
  return (
    <header className="site-header" id="site-header">
      <div className="container-base site-header-inner">
        <a href="#top" aria-label="Geração IA — início">
          <Image
            className="logo"
            src="/brand/wordmark-horizontal-light.svg"
            alt="Geração IA"
            width={120}
            height={32}
            priority
          />
        </a>
        <div className="header-right">
          <a href="#" className="btn-ghost btn header-cta">
            Quero acesso gratuito
            <ArrowRight className="arrow" size={14} />
          </a>
          <a href="#" className="btn-ghost btn">
            Entrar
          </a>
        </div>
      </div>
    </header>
  );
}
