import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { POST_CATEGORY_LABELS, type PostCategory } from "./post-categories";

export type { PostCategory };

/**
 * Blog de projetos: cada post é um arquivo Markdown em content/posts/<slug>.md.
 * O nome do arquivo vira a URL (/blog/<slug>). Arquivos que começam com "_"
 * são ignorados (modelos/rascunhos fora do ar). Ver content/posts/README.md.
 */

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type Heading = { id: string; text: string; level: 2 | 3 };

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // AAAA-MM-DD
  category: PostCategory;
  tags: string[];
  youtube?: string; // link do vídeo do vlog sobre o post
  cover?: string; // imagem de capa (usada quando não há vídeo)
  readingMinutes: number;
};

export type Post = PostMeta & { body: string; headings: Heading[] };

function readPostFile(file: string): Post | null {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  if (data.draft === true) return null;

  const category = (data.category ?? "projetos") as PostCategory;
  const words = content.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: normalizeDate(data.date),
    category: category in POST_CATEGORY_LABELS ? category : "projetos",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    youtube: data.youtube ? String(data.youtube) : undefined,
    cover: data.cover ? String(data.cover) : undefined,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    body: content,
    headings: extractHeadings(content),
  };
}

/** Posts publicados, do mais novo para o mais antigo. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "README.md")
    .map(readPostFile)
    .filter((p): p is Post => p !== null)
    // Mais novo primeiro; no mesmo dia, ordem fixa pelo slug.
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export function getPostMetas(): PostMeta[] {
  return getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    category: p.category,
    tags: p.tags,
    youtube: p.youtube,
    cover: p.cover,
    readingMinutes: p.readingMinutes,
  }));
}

export function getPost(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}

/** Títulos ## e ### com os mesmos ids que o rehype-slug gera no corpo. */
function extractHeadings(markdown: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let inCode = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (line.trim().startsWith("```")) inCode = !inCode;
    if (inCode) continue;
    const m = line.match(/^(##|###)\s+(.+?)\s*#*\s*$/);
    if (!m) continue;
    const text = m[2].replace(/[*_`]/g, "");
    headings.push({
      id: slugger.slug(text),
      text,
      level: m[1].length as 2 | 3,
    });
  }
  return headings;
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value))
    return value.slice(0, 10);
  return "1970-01-01";
}
