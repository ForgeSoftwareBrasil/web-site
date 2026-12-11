import { InstagramIcon, LinkedInIcon } from "@/components/icons";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  WHATSAPP_LINK,
} from "@/lib/constants";
import styles from "./Footer.module.scss";

export function Footer(): React.JSX.Element {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.flame} aria-hidden="true" />
          <div>
            <p className={styles.name}>Forge Software</p>
            <p className={styles.slogan}>Forjando o futuro do seu negócio</p>
          </div>
        </div>

        <ul className={styles.contact}>
          <li>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              WhatsApp {CONTACT_PHONE_DISPLAY}
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
        </ul>

        <ul className={styles.social}>
          <li>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Forge Software"
            >
              <InstagramIcon />
            </a>
          </li>
          <li>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn da Forge Software"
            >
              <LinkedInIcon />
            </a>
          </li>
        </ul>

        <p className={styles.rights}>© {year} Forge Software · Belo Horizonte, MG</p>
      </div>
    </footer>
  );
}
