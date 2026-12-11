import type { Step } from "@/types";
import styles from "./Process.module.scss";

const STEPS: Step[] = [
  {
    title: "Alinhamento",
    description:
      "Entendemos o problema na sua linguagem e fechamos escopo, prazo e preço por escrito. 50% no aceite.",
  },
  {
    title: "Textos e informações",
    description:
      "Escrevemos o rascunho de todos os textos do sistema e você aprova. Você nos passa só o que é seu.",
  },
  {
    title: "Desenvolvimento",
    description:
      "Construímos o sistema. Você acompanha o andamento e fala direto com quem está programando.",
  },
  {
    title: "Testes com você",
    description:
      "Antes de ir para produção, você usa o sistema de verdade. O que precisar de ajuste, ajustamos.",
  },
  {
    title: "No ar",
    description:
      "Publicamos no momento de menor impacto para o seu negócio e entregamos um guia de uso e do que fazer se algo parar. 50% na entrega.",
  },
];

// The Pampulha marquee: a canopy that sways between the step numbers (one node per step).
const MARQUEE =
  "M36 0 C66 70 66 130 36 200 C6 270 6 330 36 400 C66 470 66 530 36 600 C6 670 6 730 36 800 C66 870 66 930 36 1000";

export function Process(): React.JSX.Element {
  return (
    <section className={styles.process} id="como-trabalhamos" aria-labelledby="processo-titulo">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 className={styles.title} id="processo-titulo">
            Do primeiro papo ao sistema no ar
          </h2>
          <p className={styles.lead}>
            Cinco etapas, sempre as mesmas, e você sabe em qual delas o seu projeto está.
          </p>
        </div>

        <div className={styles.steps} data-marquee="steps">
          <svg className={styles.marquee} viewBox="0 0 72 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.track} d={MARQUEE} pathLength={1} />
            <path className={styles.fill} d={MARQUEE} pathLength={1} />
          </svg>
          <ol>
          {STEPS.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.number} aria-hidden="true" data-marquee="step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.description}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
