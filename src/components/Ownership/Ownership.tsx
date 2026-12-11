import styles from "./Ownership.module.scss";

const PROMISES = [
  {
    title: "Tudo no seu nome",
    text: "Contas, domínios, hospedagem e dados ficam no nome da sua empresa. Se um dia você sair, leva tudo.",
  },
  {
    title: "Custos às claras",
    text: "Hospedagem e serviços de terceiros são pagos direto por você e informados na proposta, mesmo quando são pequenos.",
  },
  {
    title: "Riscos por escrito",
    text: "Quando há caminhos técnicos com riscos diferentes, você vê os dois lado a lado, com custos, e escolhe.",
  },
  {
    title: "Mesmo preço para construir",
    text: "O desenvolvimento custa o mesmo nos dois planos. A diferença está só no que acontece depois da entrega.",
  },
];

const PLANS = [
  {
    id: "entrega",
    name: "Entrega",
    summary: "Você paga uma vez e fica dono do sistema, cuidando dele por conta própria.",
    items: [
      "Desenvolvimento, testes com você e publicação",
      "Guia de uso e do que fazer se algo parar",
      "Suporte depois da entrega por hora avulsa, sem prazo de atendimento garantido",
    ],
    recommended: false,
  },
  {
    id: "entrega-suporte",
    name: "Entrega + Suporte",
    summary: "Suporte sob demanda: mês sem ocorrência é mês sem cobrança.",
    items: [
      "Tudo do plano Entrega",
      "Prazo de início de atendimento definido por escrito na proposta",
      "Alertas automáticos: muitas vezes sabemos do problema antes de você",
      "Pequenos ajustes cobrados pelas horas usadas no mês",
    ],
    recommended: true,
  },
];

export function Ownership(): React.JSX.Element {
  return (
    <section className={styles.ownership} aria-labelledby="dono-titulo">
      <div className={styles.inner}>
        <h2 className={styles.title} id="dono-titulo">
          O que é seu fica <em>no seu nome</em>.
        </h2>

        <dl className={styles.promises}>
          {PROMISES.map((promise) => (
            <div key={promise.title} className={styles.promise}>
              <dt>{promise.title}</dt>
              <dd>{promise.text}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.plansHead}>
          <h3 className={styles.plansTitle}>Você escolhe o depois</h3>
          <p className={styles.plansNote}>Valores definidos caso a caso, sempre na proposta.</p>
        </div>

        <div className={styles.plans}>
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`${styles.plan} ${plan.recommended ? styles.recommended : ""}`}
            >
              <header className={styles.planHead}>
                <h4 className={styles.planName}>{plan.name}</h4>
                {plan.recommended ? (
                  <span className={styles.badge}>Recomendado</span>
                ) : (
                  <span className={`${styles.badge} ${styles.badgeSpacer}`} aria-hidden="true">
                    Recomendado
                  </span>
                )}
              </header>
              <p className={styles.planSummary}>{plan.summary}</p>
              <ul className={styles.planItems}>
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
