import { Tile } from "@/components/Tile/Tile";
import { featuredServices, otherServices } from "@/data/services";
import styles from "./Services.module.scss";

export function Services(): React.JSX.Element {
  return (
    <section className={styles.services} id="servicos" aria-labelledby="servicos-titulo">
      <div className={styles.inner}>
        <h2 className={styles.title} id="servicos-titulo">
          O que a gente constrói
        </h2>

        <ul className={styles.featured}>
          {featuredServices.map((service) => (
            <li key={service.id} className={styles.row}>
              <Tile {...service.tile} className={styles.tile} />
              <h3 className={styles.name}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
            </li>
          ))}
        </ul>

        <div className={styles.more}>
          <h3 className={styles.moreTitle}>Também fazemos</h3>
          <ul className={styles.moreList}>
            {otherServices.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
