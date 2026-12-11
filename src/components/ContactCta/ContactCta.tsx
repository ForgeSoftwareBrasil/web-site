import { WhatsAppIcon } from "@/components/icons";
import { Tile } from "@/components/Tile/Tile";
import { CONTACT_EMAIL, WHATSAPP_LINK } from "@/lib/constants";
import styles from "./ContactCta.module.scss";

export function ContactCta(): React.JSX.Element {
  return (
    <section className={styles.contact} id="contato" aria-labelledby="contato-titulo">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 className={styles.title} id="contato-titulo">
            Vamos conversar sobre o seu projeto?
          </h2>
          <p className={styles.text}>
            Estamos selecionando os primeiros projetos parceiros: condições especiais na proposta.
          </p>
          <div className={styles.actions}>
            <a className={styles.cta} href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className={styles.icon} />
              Conversar no WhatsApp
            </a>
            <a className={styles.mail} href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        <div className={styles.tiles} aria-hidden="true" data-marquee="end">
          <Tile shape="ring" turn={2} ground="violet" figure="white" />
          <Tile shape="quarter" turn={3} ground="deep" figure="violet" />
          <Tile shape="half" turn={1} ground="deep" figure="lilac" />
          <Tile shape="quarter" turn={1} ground="violet" figure="deep" />
        </div>
      </div>
    </section>
  );
}
