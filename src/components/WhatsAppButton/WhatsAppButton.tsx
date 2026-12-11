"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { WHATSAPP_LINK } from "@/lib/constants";
import styles from "./WhatsAppButton.module.scss";

// Appears only once the hero's own WhatsApp button has scrolled away, so the two never overlap.
export function WhatsAppButton(): React.JSX.Element {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    if (!heroCta) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(heroCta);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.button} ${visible ? styles.visible : ""}`}
      aria-label="Falar com a Forge Software no WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
    >
      <WhatsAppIcon className={styles.icon} />
    </a>
  );
}
