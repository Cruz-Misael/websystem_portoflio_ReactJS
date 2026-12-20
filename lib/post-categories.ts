// Categorias do blog (módulo sem dependência de servidor: usado também no cliente).

export const POST_CATEGORY_LABELS = {
  projetos: "Projetos",
  "ia-em-producao": "IA em produção",
  dados: "Dados",
  automacao: "Automação",
  carreira: "Carreira",
} as const;

export type PostCategory = keyof typeof POST_CATEGORY_LABELS;
