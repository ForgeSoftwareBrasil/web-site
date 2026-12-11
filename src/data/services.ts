import type { Service } from "@/types";

export const featuredServices: Service[] = [
  {
    id: "software-sob-medida",
    title: "Software sob medida",
    description:
      "Sistemas web feitos para o jeito que a sua empresa trabalha: portais, painéis internos, plataformas SaaS. Você testa tudo antes de ir para produção.",
    tile: { shape: "quarter", turn: 0, ground: "mist", figure: "violet" },
  },
  {
    id: "apps-mobile",
    title: "Apps mobile",
    description:
      "Aplicativos para Android e iOS, para os seus clientes ou para a sua equipe em campo. Publicados nas lojas, com as contas no nome da sua empresa.",
    tile: { shape: "half", turn: 0, ground: "deep", figure: "mist" },
  },
  {
    id: "automacoes-ia",
    title: "Automações e IA",
    description:
      "Tarefas repetitivas viram fluxos automáticos: atendimento no WhatsApp, relatórios, planilhas conversando com sistemas, assistentes com IA.",
    tile: { shape: "ring", turn: 0, ground: "white", figure: "violet" },
  },
];

export const otherServices: string[] = [
  "Consultoria em TI",
  "Modernização de sistemas legados",
  "Integrações entre sistemas",
  "Sites e landing pages",
  "Sustentação e suporte",
];
