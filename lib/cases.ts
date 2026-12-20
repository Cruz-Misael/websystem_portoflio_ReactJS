// Casos reais exibidos na home ("Como eu gero valor").
// Números são medidos ou tirados das telas; "estimado" quando é previsão.
// Prints ficam em public/casos/: sem nome de cliente, de colega nem segredo.

export type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type Case = {
  id: string;
  area: string;
  title: string;
  problem: string;
  action: string;
  result: string;
  metric?: { value: string; label: string };
  images: CaseImage[];
  post?: string; // slug de post no blog sobre o caso
};

export const PRINCIPLES = [
  {
    title: "Começo pelo ganho",
    text: "Pedido entra na fila com escopo e ganho estimado, e o time é medido todo mês por prazo, retrabalho e retorno.",
  },
  {
    title: "Construo a base antes do sistema",
    text: "Login único para todos os sistemas, dados tratados num lugar só e automação sem senha no código. Cada sistema novo sai mais rápido e mais seguro.",
  },
  {
    title: "Internalizo quando a conta fecha",
    text: "Se um software contratado custa mais do que construir e manter, a gente constrói, e a conta fica escrita no escopo.",
  },
];

export const CASES: Case[] = [
  {
    id: "manutencao-fttx",
    area: "Dados · Previsão",
    title: "Do relatório no Power BI a um sistema que prevê a demanda",
    problem:
      "O relatório de manutenção da rede de fibra vivia no Power BI: 8 abas fixas, dado atualizado 4 vezes ao dia e nenhuma estimativa do que vinha pela frente.",
    action:
      "Com o time, viramos o relatório num sistema web ligado direto ao ERP, com dado de minutos atrás e seis perguntas de previsão, como quantos reparos vão entrar e se o campo dá conta.",
    result:
      "A tela mede o próprio acerto: a faixa prometia 80% e acertou 68%. Em vez de esconder, virou meu TCC: com predição conformal adaptativa, a cobertura nas simulações chegou a 79%.",
    metric: { value: "68% → 79%", label: "acerto da faixa de previsão (simulação)" },
    images: [
      {
        src: "/casos/manutencao-antes-powerbi.webp", width: 1600, height: 733,
        alt: "Relatório de manutenção antigo no Power BI",
        caption: "Antes: Power BI",
      },
      {
        src: "/casos/manutencao-depois-web.webp", width: 1440, height: 660,
        alt: "Sistema web de manutenção com previsão de reparos por dia",
        caption: "Depois: sistema web com previsão",
      },
    ],
  },
  {
    id: "priorizacao-ia",
    area: "IA aplicada",
    title: "IA que lê o escopo e decide a fila",
    problem:
      "O volume de pedidos ao time de desenvolvimento tornava difícil dar prazo confiável, e quem pedia não enxergava onde estava a sua demanda.",
    action:
      "Construí a esteira em que a IA lê o PDF do escopo, dá nota de valor, detalhamento e organização, recalcula o ganho e aponta quando o próprio documento se contradiz. A fila ordena pelo ganho líquido.",
    result:
      "Prazos estimados pelo histórico do time, com mais previsibilidade e transparência para quem pede.",
    metric: { value: "R$ 82 mil", label: "de economia estimada" },
    images: [
      {
        src: "/casos/escopo-analise-ia.webp", width: 762, height: 335,
        alt: "Análise de escopo por IA com notas de valor, detalhamento e organização",
        caption: "Escopo analisado pela IA, com o ganho recalculado",
      },
    ],
  },
  {
    id: "reguas-whatsapp",
    area: "Automação · Dados",
    title: "Mensagem que chega ao cliente",
    problem:
      "Cada régua de WhatsApp era um fluxo escrito à mão, e a tela de agendamento do fornecedor só aceitava etiqueta ou arquivo, sem reconferir a base.",
    action:
      "Medi 233 mil mensagens de 2026: 82% saíam como marketing, até aviso de serviço como 2ª via de fatura. Depois montamos a plataforma de réguas, com o catálogo mostrando a categoria de cada modelo.",
    result:
      "Nas mensagens de marketing, a Meta recusou 6,7%; nas de utilidade, 0%. Recategorizar o modelo certo rende antes de qualquer sistema novo.",
    metric: { value: "6,7% → 0%", label: "de mensagens recusadas pela Meta" },
    images: [
      {
        src: "/casos/reguas-catalogo-hsm.webp", width: 1600, height: 950,
        alt: "Catálogo de modelos de mensagem com categoria e envios em 30 dias",
        caption: "Catálogo de modelos com a categoria de cada um",
      },
    ],
  },
  {
    id: "data-hub",
    area: "Plataforma de dados",
    title: "Uma plataforma de dados da casa",
    problem:
      "O dado tratado estava espalhado entre sistemas, e plataforma de mercado custa caro: o piloto no Databricks foi desligado pelo custo.",
    action:
      "Montei o Data Hub: catálogo em camadas bronze, prata e ouro, consulta em SQL, painéis e uma IA que responde com a permissão de quem pergunta. Roda em DuckDB sobre Parquet no nosso servidor, sem licença.",
    result:
      "Dado tratado num lugar só, com a camada e a origem de cada conjunto à vista, servindo os painéis e os sistemas do time.",
    metric: { value: "139", label: "conjuntos de dados no catálogo" },
    images: [
      {
        src: "/casos/datahub-catalogo.webp", width: 763, height: 440,
        alt: "Catálogo do Data Hub com conjuntos nas camadas ouro, prata e bronze",
        caption: "Catálogo com as camadas de cada conjunto",
      },
    ],
  },
  {
    id: "assinaturas",
    area: "Automação",
    title: "Assinatura de e-mail de 695 pessoas sem ninguém editar à mão",
    problem:
      "Manter a assinatura de centenas de pessoas igual e atualizada dependia de cada uma editar a sua.",
    action:
      "Construí o sistema que lê o Active Directory, aplica regras por nível, área e time e grava a assinatura no Gmail sozinho.",
    result:
      "Trocar o 0800 da empresa inteira virou mudar uma regra. Quem entra já ganha a assinatura certa.",
    metric: { value: "695", label: "pessoas com assinatura automática" },
    images: [
      {
        src: "/casos/assinaturas-regras.webp", width: 1600, height: 956,
        alt: "Tela de regras do sistema de assinaturas de e-mail",
        caption: "Regras somadas por prioridade",
      },
    ],
  },
];

// Números do time (Voalle: protocolos de Desenvolvimento, Inteligência e Automação).
export const TEAM_STATS = [
  { value: "13 → 64", label: "entregas por mês do time, do 1º sem/2025 ao 2º sem/2026" },
  { value: "45% → 76%", label: "das entregas dentro do prazo no mesmo período" },
  { value: "R$ 500 mil+", label: "de economia gerada nos meus projetos" },
];
