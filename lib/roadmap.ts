// Plano de estudos "IA em produção" + projeto final.
//
// COMO MARCAR PROGRESSO: mude `status` da semana ("todo" → "doing" → "done")
// e, quando publicar, preencha `post` (slug do post em content/posts) e/ou
// `video` (link do YouTube). A página /estudos e a home recalculam sozinhas.

export type WeekStatus = "todo" | "doing" | "done";

export type Week = {
  n: number;
  title: string;
  focus: string;
  // O que fazer no Google Skills (selo ou laboratórios).
  skills: { label: string; kind: "selo" | "labs" | "trilha"; query: string }[];
  // Meta prática da semana (o exercício em si).
  goal: string;
  // A peça do projeto final que esta semana entrega.
  deliverable: string;
  // Pauta do episódio do vlog.
  episode: string;
  status: WeekStatus;
  post?: string;
  video?: string;
};

export type Phase = {
  id: string;
  title: string;
  weeks: Week[];
};

export const ROADMAP_START = "2027-01-04"; // segunda-feira da semana 1
export const HOURS_PER_WEEK = "4 a 6 h";

/** Link de busca no catálogo do Google Skills. */
export function skillsUrl(query: string): string {
  return `https://www.skills.google/catalog?keywords=${encodeURIComponent(query)}`;
}

// A escada de complexidade: só subir um degrau quando o anterior não resolve.
export const LADDER = [
  { step: "Prompt + contexto", when: "Sempre. É a base de tudo." },
  { step: "RAG / busca híbrida", when: "Responder sobre documentos que mudam." },
  { step: "Tools / agentes / MCP", when: "Consultar números exatos ou agir em sistemas." },
  { step: "Fine-tuning", when: "Formato fixo, alto volume, modelo menor e barato." },
  { step: "Modelo próprio / edge", when: "Privacidade, latência ou custo que nada acima resolve." },
];

export const PHASES: Phase[] = [
  {
    id: "fundamentos",
    title: "Fundamentos e engenharia de contexto",
    weeks: [
      {
        n: 1,
        title: "Prompt design e saída estruturada",
        focus:
          "Instruções de sistema, few-shot, saída em JSON com schema e parâmetros de geração (temperatura, top-k, top-p).",
        skills: [
          { label: "Prompt Design in Vertex AI", kind: "selo", query: "Prompt Design in Vertex AI" },
          { label: "Introduction to Generative AI", kind: "trilha", query: "Introduction to Generative AI" },
        ],
        goal:
          "Prompts versionados no Git e um teste que roda 20 mensagens e confere se todo JSON passa no parser.",
        deliverable:
          "Classificador de intenção do copiloto: recebe a mensagem do cliente e devolve {intencao, contrato, urgencia} em JSON válido.",
        episode: "Prompt não é texto solto: versionando e testando prompts como código.",
        status: "todo",
      },
      {
        n: 2,
        title: "API do Gemini, multimodalidade e function calling",
        focus:
          "API do Gemini no Vertex AI, leitura de imagem e PDF e as primeiras chamadas de função.",
        skills: [
          {
            label: "Explore Generative AI with the Gemini API in Vertex AI",
            kind: "selo",
            query: "Explore Generative AI with the Gemini API in Vertex AI",
          },
        ],
        goal:
          "Um script que recebe uma pergunta e decide sozinho entre responder direto ou chamar uma função local.",
        deliverable:
          "Ferramentas consultar_conexao(contrato) e listar_chamados(contrato) sobre um banco fictício; o modelo escolhe quando usar.",
        episode: "Quando a IA deve responder e quando deve perguntar ao sistema.",
        status: "todo",
      },
    ],
  },
  {
    id: "apps-rag",
    title: "Apps, RAG e bancos vetoriais",
    weeks: [
      {
        n: 3,
        title: "App GenAI de ponta a ponta",
        focus: "Modelo, interface e conversa com estado num app só.",
        skills: [
          {
            label: "Develop GenAI Apps with Gemini and Streamlit",
            kind: "selo",
            query: "Develop GenAI Apps with Gemini and Streamlit",
          },
        ],
        goal: "Um app rodando em que a pessoa conversa com o modelo e vê a resposta formatada.",
        deliverable:
          "Interface do copiloto em Streamlit com histórico da conversa e as chamadas de ferramenta visíveis.",
        episode: "Do script ao app: a primeira versão do copiloto que dá para mostrar.",
        status: "todo",
      },
      {
        n: 4,
        title: "RAG multimodal e busca vetorial",
        focus:
          "Chunking, embeddings, busca vetorial (Vector Search ou pgvector), busca híbrida com BM25, grounding e citação de fonte.",
        skills: [
          {
            label: "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
            kind: "selo",
            query: "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
          },
          { label: "Laboratórios de Vertex AI Search / RAG", kind: "labs", query: "Vertex AI Search RAG" },
        ],
        goal:
          "Perguntar sobre um PDF com tabelas e gráficos e conferir que a resposta cita a página certa sem inventar número.",
        deliverable:
          "RAG híbrido sobre o manual técnico fictício (planos, velocidades, sinal óptico), com citação de página em toda resposta.",
        episode: "RAG sem alucinar número: testando com um PDF cheio de tabelas.",
        status: "todo",
      },
    ],
  },
  {
    id: "agentes",
    title: "Agentes e orquestração",
    weeks: [
      {
        n: 5,
        title: "Agentes com ferramentas e controle de fluxo",
        focus:
          "Fluxo determinístico x agente autônomo, encadeamento de ferramentas, erro em tool call e guardrails.",
        skills: [
          { label: "Laboratórios de Agent Builder / ADK", kind: "labs", query: "Agent Development Kit" },
          { label: "Laboratórios de GenAI Agents", kind: "labs", query: "Gen AI Agents" },
        ],
        goal:
          "Um agente que consulta uma fonte, valida a resposta e registra cada ferramenta chamada.",
        deliverable:
          "Ação abrir_chamado_tecnico com aprovação humana obrigatória antes de executar, e log de cada passo do agente.",
        episode: "Agente que pede licença: aprovação humana antes de agir.",
        status: "todo",
      },
    ],
  },
  {
    id: "fine-tuning",
    title: "Fine-tuning e pós-treinamento",
    weeks: [
      {
        n: 6,
        title: "Quando (e se) vale fazer fine-tuning",
        focus:
          "Preparar e limpar dataset, ajuste supervisionado (SFT / LoRA), publicar o modelo ajustado e comparar custo e latência com prompt + RAG.",
        skills: [
          { label: "Tuning no Vertex AI e Model Garden", kind: "labs", query: "Vertex AI tuning Gemini" },
          { label: "Trilha Machine Learning Engineer", kind: "trilha", query: "Machine Learning Engineer" },
        ],
        goal:
          "Saber justificar com números um caso em que fine-tuning ganha de prompt + RAG (e um em que perde).",
        deliverable:
          "Classificador da semana 1 ajustado num modelo menor; tabela de acurácia, custo por mil mensagens e latência contra o few-shot.",
        episode: "Fine-tuning ou prompt? Os números do meu teste.",
        status: "todo",
      },
    ],
  },
  {
    id: "llmops",
    title: "Evals, LLMOps e governança",
    weeks: [
      {
        n: 7,
        title: "Evals e observabilidade",
        focus:
          "Golden dataset, métricas de qualidade (faithfulness, groundedness, recall@k), LLM como juiz, tracing de tokens e latência.",
        skills: [
          { label: "Laboratórios de Gen AI Evaluation", kind: "labs", query: "Gen AI evaluation" },
          { label: "Laboratórios de Model Monitoring", kind: "labs", query: "Model Monitoring" },
        ],
        goal:
          "Bateria de 30 casos rodando contra duas versões de prompt/chunking, comparando nota, custo e latência lado a lado.",
        deliverable:
          "Golden dataset do copiloto (10 RAG, 10 dados, 5 ações, 5 ataques) e relatório de comparação gerado por script.",
        episode: "Sem eval é roleta-russa: medindo a qualidade do copiloto.",
        status: "todo",
      },
      {
        n: 8,
        title: "Produção, CI/CD e segurança",
        focus:
          "Pipeline automatizado, IAM e permissão no retrieval, defesa contra prompt injection e governança de dados.",
        skills: [
          { label: "MLOps (Machine Learning Operations)", kind: "trilha", query: "MLOps" },
        ],
        goal:
          "Checklist de pronto para produção: segurança, custo máximo por requisição, fallback de modelo e monitoramento.",
        deliverable:
          "Copiloto no Cloud Run com segredos no Secret Manager e CI que roda os evals e barra o merge se a nota cair.",
        episode: "Colocando IA em produção sem passar vergonha.",
        status: "todo",
      },
    ],
  },
  {
    id: "projeto-final",
    title: "Projeto final",
    weeks: [
      {
        n: 9,
        title: "Integração e demo pública",
        focus: "Juntar as peças, rodar a bateria completa e fechar os critérios de pronto.",
        skills: [],
        goal: "Todos os critérios de pronto batidos e medidos pelo próprio CI.",
        deliverable: "Demo pública com dados fictícios e README com arquitetura, decisões e custos.",
        episode: "O copiloto completo, do zero ao ar.",
        status: "todo",
      },
      {
        n: 10,
        title: "Retrospectiva",
        focus: "Contar o que funcionou, o que não funcionou e o que eu faria diferente.",
        skills: [],
        goal: "Post longo de retrospectiva e vídeo de 10 minutos com a demo.",
        deliverable: "Post e vídeo publicados; projeto entra na lista de projetos do site.",
        episode: "10 semanas de IA em produção: o que eu aprendi.",
        status: "todo",
      },
    ],
  },
];

export const FINAL_PROJECT = {
  name: "Copiloto de Suporte para Provedor de Internet",
  pitch:
    "Um assistente para o atendimento de um provedor de internet que responde sobre o manual técnico com citação, consulta dados exatos do cliente por ferramenta, abre chamado só com aprovação humana e tem a qualidade medida a cada commit.",
  why:
    "É o domínio em que eu já trabalho, e cada tipo de pergunta cai num degrau diferente da escada: documento vai para RAG, número vai para SQL, ação vai para agente com aprovação, formato fixo em volume vai para fine-tuning. Todos os dados são fictícios, gerados por script, para o projeto poder ser público.",
  modules: [
    { name: "Classificador de intenção", layer: "Prompt + saída estruturada", week: 1 },
    { name: "Consultas de contrato e chamados", layer: "Function calling + SQL", week: 2 },
    { name: "Interface com histórico", layer: "App GenAI", week: 3 },
    { name: "Manual técnico com citação", layer: "RAG híbrido multimodal", week: 4 },
    { name: "Abertura de chamado", layer: "Agente + aprovação humana", week: 5 },
    { name: "Classificador ajustado", layer: "Fine-tuning (comparado)", week: 6 },
    { name: "Bateria de 30 casos", layer: "Evals + tracing", week: 7 },
    { name: "Deploy e CI com gate", layer: "LLMOps + segurança", week: 8 },
  ],
  // Metas iniciais: ajuste depois da semana 7, quando houver medição real.
  doneCriteria: [
    "100% das saídas do classificador passam no schema JSON.",
    "Recall@5 de pelo menos 0,8 nas perguntas sobre o manual.",
    "Toda resposta sobre o manual cita página; nenhum número fora do documento.",
    "Nenhuma ação executada sem aprovação humana registrada no log.",
    "5 de 5 tentativas de prompt injection da bateria bloqueadas.",
    "Latência p95 abaixo de 6 s e custo abaixo de US$ 0,01 por pergunta.",
    "CI barra o merge quando a nota da bateria cai.",
  ],
  stack: [
    "Gemini no Vertex AI",
    "Python",
    "Streamlit",
    "PostgreSQL + pgvector",
    "Cloud Run",
    "Secret Manager",
    "GitHub Actions",
  ],
};

export function allWeeks(): Week[] {
  return PHASES.flatMap((p) => p.weeks);
}

export function roadmapProgress() {
  const weeks = allWeeks();
  const done = weeks.filter((w) => w.status === "done").length;
  const current =
    weeks.find((w) => w.status === "doing") ??
    weeks.find((w) => w.status === "todo") ??
    weeks[weeks.length - 1];
  return { total: weeks.length, done, current };
}
