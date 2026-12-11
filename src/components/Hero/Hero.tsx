import { WhatsAppIcon } from "@/components/icons";
import { TilePanel } from "@/components/TilePanel/TilePanel";
import { WHATSAPP_LINK } from "@/lib/constants";
import styles from "./Hero.module.scss";

const NAV = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-trabalhamos", label: "Como trabalhamos" },
  { href: "#quem-somos", label: "Quem somos" },
];

export function Hero(): React.JSX.Element {
  return (
    <header className={styles.hero}>
      <nav className={styles.nav} aria-label="Principal">
        <a href="#" className={styles.brand} aria-label="Forge Software, início">
          <span className={styles.flame} aria-hidden="true" />
          Forge Software
        </a>
        <ul className={styles.links}>
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <a className={styles.navCta} href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
          Fale com a gente
        </a>
      </nav>

      <div className={styles.inner}>
        <h1 className={styles.title}>
          Software sob medida, feito por quem <em>fala com você</em>.
        </h1>
        <div className={styles.art} data-marquee="start">
          <TilePanel />
        </div>
        <div className={styles.copy}>
          <p className={styles.lead}>
            Sistemas, apps e automações com IA para startups e empresas. Você conversa direto com os
            dois sócios que escrevem o seu código, e tudo o que construímos fica no seu nome.
          </p>
          <div className={styles.actions}>
            <a id="hero-cta" className={styles.cta} href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className={styles.ctaIcon} />
              Conversar no WhatsApp
            </a>
            <a className={styles.secondary} href="#como-trabalhamos">
              Ver como trabalhamos
            </a>
          </div>
          <p className={styles.place}>Software house em Belo Horizonte, MG</p>
        </div>
      </div>
    </header>
  );
}
