// Produtos próprios: o que eu desenho, construo e mantenho por conta própria,
// fora do emprego. Os projetos feitos para empresas ficam no painel (/configuracoes).
//
// Imagens em public/produtos/. Site: print do topo da página pública.
// Telas: prints do app com dados de exemplo (nunca dado real de cliente ou da casa).

export type ProductStatus = "em-uso" | "uso-proprio" | "prototipo";

export const STATUS_LABEL: Record<ProductStatus, string> = {
  "em-uso": "Em uso por cliente",
  "uso-proprio": "Uso diário em casa",
  prototipo: "Protótipo",
};

export type Product = {
  id: string;
  name: string;
  year: string;
  status: ProductStatus;
  statusNote: string;
  tagline: string;
  problem: string;
  features: string[];
  stack: string[];
  color: string; // cor da marca do produto, usada só como detalhe
  site?: string;
  repo?: string;
  image: { src: string; alt: string };
  screens?: { src: string; alt: string }[];
};

export const PRODUCTS: Product[] = [
  {
    id: "nexus-store",
    name: "Nexus Store",
    year: "2026",
    status: "em-uso",
    statusNote: "Roda numa loja de moda íntima que vende por consignado.",
    tagline: "Sistema de gestão para lojas de varejo, feito para quem vende por consignado.",
    problem:
      "Loja que vende por consignado precisa controlar a mala, o acerto e a cobrança de cada revendedora, e sistema de loja genérico não entende consignado.",
    features: [
      "Caixa com leitor de código de barras, Pix e cartão, e recibo na impressora térmica ou em PDF.",
      "Consignado de ponta a ponta: a revendedora leva a mala, devolve o que não vendeu e o acerto calcula o saldo.",
      "Cobrança de acerto atrasado pelo WhatsApp, com a mensagem pronta, e por e-mail automático.",
      "Painel com faturamento, margem, ruptura de estoque e pico de vendas por hora.",
      "Assinatura mensal por Pix, com bloqueio automático depois de 10 dias em atraso.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind", "Vercel"],
    color: "#7c3aed",
    site: "https://websystem-nexus-stores-next-js.vercel.app",
    repo: "https://github.com/Cruz-Misael/websystem_NexusStores_NextJS",
    image: {
      src: "/produtos/nexus-store-site.webp",
      alt: "Página do Nexus Store: Venda mais. Gerencie menos. Cresça sempre.",
    },
  },
  {
    id: "nexus-house",
    name: "Nexus House",
    year: "2026",
    status: "uso-proprio",
    statusNote: "Uso todo dia em casa, no lugar da planilha que a gente mantinha havia anos.",
    tagline: "A casa inteira no celular: dinheiro, tarefas, compras, treino e comida num lugar só.",
    problem:
      "As finanças da casa viviam numa planilha de anos, boa no computador e ruim no celular, que é onde o gasto acontece.",
    features: [
      "8 módulos: finanças, tarefas, compras, manutenção, metas, treino, refeições e guarda-roupa.",
      "Gasto lançado em três toques, com a divisão do casal proporcional ao que cada um ganhou no mês.",
      "IA que calcula calorias e proteína pela foto do prato e monta looks só com as peças do guarda-roupa.",
      "Cada pessoa tem um personagem que sobe de nível com o que faz pela casa.",
      "Instala no iPhone como app, sem App Store. A chave da IA fica com cada casa, nunca no código.",
    ],
    stack: ["React", "Vite", "Firebase", "Firestore", "Gemini", "PWA"],
    color: "#4f46e5",
    site: "https://financas-app-9420f.web.app",
    image: {
      src: "/produtos/nexus-house-site.webp",
      alt: "Página do Nexus House: A casa inteira, no celular.",
    },
    screens: [
      { src: "/produtos/nexus-house-financas.webp", alt: "Tela de finanças com o resumo do mês e os lançamentos" },
      { src: "/produtos/nexus-house-tarefas.webp", alt: "Tela de tarefas da semana com o placar de pontos" },
      { src: "/produtos/nexus-house-treino.webp", alt: "Tela de treino com os exercícios feitos hoje" },
      { src: "/produtos/nexus-house-refeicoes.webp", alt: "Tela de refeições com calorias e proteína do dia" },
    ],
  },
  {
    id: "nexus-schedule",
    name: "Nexus Schedule",
    year: "2026",
    status: "prototipo",
    statusNote: "Primeira versão no ar, ainda sem cliente.",
    tagline: "Agenda online para barbearias, salões, terapeutas e personal trainers.",
    problem:
      "Profissional autônomo marca horário por mensagem e anota no Google Agenda, sem histórico do cliente nem visão do faturamento.",
    features: [
      "O cliente escolhe o serviço e o horário sozinho, sem precisar mandar mensagem.",
      "Painel do negócio com calendário, serviços, horários livres, equipe e clientes.",
      "Relatórios de atendimentos e faturamento.",
      "Assistente de IA que tira dúvidas sobre como usar o sistema.",
    ],
    stack: ["React", "Vite", "TypeScript", "Supabase", "TanStack Query", "Tailwind"],
    color: "#16a34a",
    site: "https://websystem-react-js-scheduling-plata.vercel.app",
    repo: "https://github.com/Cruz-Misael/websystem_NexusSchedule_ReactJS",
    image: {
      src: "/produtos/nexus-schedule-site.webp",
      alt: "Página do Nexus Scheduling: Chega de Google Agenda. Seu negócio merece mais.",
    },
  },
];
