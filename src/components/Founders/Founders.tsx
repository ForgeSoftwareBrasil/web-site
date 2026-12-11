import Image from "next/image";
import { LinkedInIcon } from "@/components/icons";
import { Tile, type TileSpec } from "@/components/Tile/Tile";
import arthurPhoto from "../../../public/equipe/arthur.jpg";
import philippePhoto from "../../../public/equipe/philippe.jpg";
import styles from "./Founders.module.scss";

const FOUNDERS = [
  {
    name: "Arthur Ramos",
    photo: arthurPhoto,
    linkedin: "https://www.linkedin.com/in/arthur-ramos-dev/",
    tile: { shape: "quarter", turn: 1, ground: "mist", figure: "violet" } as TileSpec,
  },
  {
    name: "Philippe Faria",
    photo: philippePhoto,
    linkedin: "https://www.linkedin.com/in/philippe-lucas-santos-faria/",
    tile: { shape: "half", turn: 2, ground: "deep", figure: "mist" } as TileSpec,
  },
];

export function Founders(): React.JSX.Element {
  return (
    <section className={styles.founders} id="quem-somos" aria-labelledby="quem-titulo">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 className={styles.title} id="quem-titulo">
            Você fala com quem escreve o código
          </h2>
          <p className={styles.text}>
            A Forge é nova, e a gente prefere dizer isso logo. Somos dois sócios formados em
            Sistemas de Informação pela UFMG. Sem intermediário e sem júnior escondido: quem
            conversa com você é quem constrói o seu sistema.
          </p>
          <p className={styles.text}>
            Queremos ser a software house em que você confia de olhos fechados. Isso começa com
            cada projeto feito como se fosse o único.
          </p>
        </div>

        <ul className={styles.people}>
          {FOUNDERS.map((person) => (
            <li key={person.name} className={styles.person}>
              <div className={styles.portrait}>
                <Image
                  src={person.photo}
                  alt={`Foto de ${person.name}`}
                  className={styles.photo}
                  sizes="(min-width: 1024px) 240px, 45vw"
                  placeholder="blur"
                />
                <Tile {...person.tile} className={styles.tile} />
              </div>
              <h3 className={styles.name}>{person.name}</h3>
              <p className={styles.role}>Sócio-fundador · Sistemas de Informação, UFMG</p>
              <a
                className={styles.linkedin}
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon className={styles.linkedinIcon} />
                LinkedIn
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
