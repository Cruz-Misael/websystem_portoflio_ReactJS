// Modelo de conteúdo do portfólio.
// Tudo que aparece nas páginas públicas vem daqui e é editável pelo /admin.

export type MediaItem = {
  type: "video" | "image";
  url: string;
  // pathname interno no storage (usado para eventual remoção); opcional para mídia externa
  pathname?: string;
};

export type Highlight = {
  label: string;
  value: string;
};

// ---------------------------------------------------------------------------
// Áreas de atuação (as 4 "linhas de serviço" exibidas na tela de Projetos).
// O `id` é estável (usado em filtros/URLs); o `label` é o que aparece na tela.
// ---------------------------------------------------------------------------
export type ProjectGroupId = "sites" | "dados" | "automacoes-ia" | "sistemas";

export const PROJECT_GROUPS: { id: ProjectGroupId; label: string }[] = [
  { id: "sites", label: "Sites" },
  { id: "dados", label: "Dados" },
  { id: "automacoes-ia", label: "Automações & IA" },
  { id: "sistemas", label: "Sistemas" },
];

// ---------------------------------------------------------------------------
// Onde o projeto foi feito. Separa o que entreguei como funcionário do que
// faço por conta própria (freela e produtos).
// ---------------------------------------------------------------------------
export type ProjectOrigin = "sebratel" | "john-deere" | "freela" | "pessoal";
export type ProjectSide = "empresa" | "proprio";

export const PROJECT_ORIGINS: { id: ProjectOrigin; label: string; side: ProjectSide }[] = [
  { id: "sebratel", label: "Sebratel", side: "empresa" },
  { id: "john-deere", label: "John Deere", side: "empresa" },
  { id: "freela", label: "Freela", side: "proprio" },
  { id: "pessoal", label: "Projeto pessoal", side: "proprio" },
];

export type Project = {
  id: string;
  year: string;
  title: string;
  // Área de atuação para o filtro da tela de Projetos.
  group?: ProjectGroupId;
  // Onde foi feito (empresa, freela ou pessoal). Sem valor: ver projectOrigin().
  origin?: ProjectOrigin;
  // Rótulo descritivo livre exibido no card (ex: "Business Intelligence").
  category: string;
  shortDesc: string;
  longDesc: string;
  // tags de tecnologia exibidas no card (opcional; derivadas de shortDesc se ausente)
  tags?: string[];
  // mídia principal exibida no card (vídeo ou imagem)
  cover?: MediaItem;
  // link de vídeo (YouTube/Vimeo) usado como capa/preview — tem prioridade sobre cover
  videoUrl?: string;
  // mídia extra exibida ao abrir os detalhes
  gallery: MediaItem[];
  highlights: Highlight[];
  liveUrl?: string; // link do site/produto no ar ("meus sites")
  repoUrl?: string; // link do repositório
  featured: boolean; // aparece na home
  createdAt: string; // ISO
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string; // ex: "2022 — 2024"
  description: string;
  media: MediaItem[];
  createdAt: string; // ISO
};

export type Content = {
  projects: Project[];
  experiences: Experience[];
};

export const EMPTY_CONTENT: Content = {
  projects: [],
  experiences: [],
};

/**
 * Tags de tecnologia de um projeto. Usa `tags` se existir; caso contrário
 * deriva de `shortDesc` quebrando por separadores comuns (•, |, ,) — mas só
 * quando o resumo parece uma lista de tecnologias (sem frases longas).
 */
/**
 * Área de atuação de um projeto. Usa `group` se definido; caso contrário
 * infere a partir do texto de `category` (compatibilidade com dados antigos).
 * Fallback final: "sistemas".
 */
export function projectGroup(p: Project): ProjectGroupId {
  if (p.group) return p.group;
  const c = (p.category || "").toLowerCase();
  if (/(site|landing|web ?site|institucional|e-?commerce|loja)/.test(c))
    return "sites";
  if (/(dado|bi|business intelligence|dashboard|power ?bi|anal[íi]tic)/.test(c))
    return "dados";
  if (/(automa|ia|a\.i|intelig[êe]ncia)/.test(c)) return "automacoes-ia";
  return "sistemas";
}

// Projetos cadastrados antes do campo "origin" existir.
const ORIGIN_BY_TITLE: Record<string, ProjectOrigin> = {
  "ai-powered task prioritization platform": "sebratel",
  "automação de indicadores via apis": "sebratel",
  "plataforma de recrutamento e seleção": "sebratel",
  "justo rateio": "freela",
  "dashboard de oee industrial": "john-deere",
  "manufacturing design tracking tool": "john-deere",
  "analises de pré-tratamento pintura": "john-deere",
  "fap electrônica": "john-deere",
  "sistema de rastreio de ferramentas": "john-deere",
  "manutenção produtiva total": "john-deere",
};

/** Onde o projeto foi feito: usa `origin`; senão a lista acima; senão o ano. */
export function projectOrigin(p: Project): ProjectOrigin {
  if (p.origin && PROJECT_ORIGINS.some((o) => o.id === p.origin)) return p.origin;
  const known = ORIGIN_BY_TITLE[(p.title || "").trim().toLowerCase()];
  if (known) return known;
  const text = `${p.shortDesc} ${p.longDesc}`.toLowerCase();
  if (/freela|freelance/.test(text)) return "freela";
  return Number(p.year) <= 2023 ? "john-deere" : "sebratel";
}

export function originInfo(id: ProjectOrigin) {
  return PROJECT_ORIGINS.find((o) => o.id === id)!;
}

export function groupLabel(id: ProjectGroupId): string {
  return PROJECT_GROUPS.find((g) => g.id === id)?.label ?? id;
}

/** ID do vídeo do YouTube a partir de várias formas de URL. */
function youtubeId(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/,
  );
  return m ? m[1] : null;
}

/** ID do vídeo do Vimeo. */
function vimeoId(url: string): string | null {
  const m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return m ? m[1] : null;
}

/**
 * Converte um link de YouTube/Vimeo em URL embutível (iframe/player).
 * Retorna null se a URL não for reconhecida.
 */
export function toEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const u = url.trim();
  const yt = youtubeId(u);
  if (yt) return `https://www.youtube.com/embed/${yt}`;
  const vm = vimeoId(u);
  if (vm) return `https://player.vimeo.com/video/${vm}`;
  return null;
}

/**
 * Miniatura estática do vídeo (para usar como capa leve e clicável).
 * Só o YouTube tem thumbnail derivável por URL; caso contrário retorna null.
 */
export function toVideoThumb(url?: string): string | null {
  if (!url) return null;
  const yt = youtubeId(url.trim());
  return yt ? `https://img.youtube.com/vi/${yt}/hqdefault.jpg` : null;
}

export function projectTags(p: Project): string[] {
  if (p.tags && p.tags.length > 0) return p.tags;
  const raw = p.shortDesc || "";
  const parts = raw
    .split(/[•|,]/)
    .map((s) => s.replace(/^[-\s]+|[-\s]+$/g, "").trim())
    .filter(Boolean);
  // Evita transformar uma frase em "tag": descarta itens muito longos.
  const looksLikeStack = parts.length >= 2 && parts.every((s) => s.length <= 22);
  return looksLikeStack ? parts : [];
}
