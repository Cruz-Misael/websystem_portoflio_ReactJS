import "server-only";
import fs from "fs/promises";
import path from "path";
import { Content, EMPTY_CONTENT, MediaItem } from "./content-types";

/**
 * Camada de persistência com duas implementações escolhidas por ambiente:
 *  - Produção (Vercel): usa Vercel Blob (BLOB_READ_WRITE_TOKEN presente).
 *  - Desenvolvimento local: grava em disco (content/content.json e public/uploads).
 * O mesmo código roda nos dois lugares.
 */

// Blob habilitado quando há token clássico OU o modelo novo por OIDC
// (a Vercel injeta BLOB_STORE_ID + VERCEL_OIDC_TOKEN ao conectar o store).
const USE_BLOB =
  !!process.env.BLOB_READ_WRITE_TOKEN || !!process.env.BLOB_STORE_ID;
const CONTENT_BLOB_KEY = "content.json";

// --- Caminhos locais (dev) ---
const CONTENT_DIR = path.join(process.cwd(), "content");
const CONTENT_FILE = path.join(CONTENT_DIR, "content.json");
const SEED_FILE = path.join(CONTENT_DIR, "seed.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

// ---------------------------------------------------------------------------
// Leitura de conteúdo
// ---------------------------------------------------------------------------

export async function getContent(): Promise<Content> {
  if (USE_BLOB) {
    return getContentFromBlob();
  }
  return getContentFromDisk();
}

async function getContentFromBlob(): Promise<Content> {
  const { list } = await import("@vercel/blob");
  try {
    const { blobs } = await list({ prefix: CONTENT_BLOB_KEY });
    const match = blobs.find((b) => b.pathname === CONTENT_BLOB_KEY);
    if (!match) return await seedContent();
    // no-store para sempre pegar a versão mais recente
    const res = await fetch(`${match.url}?ts=${match.uploadedAt.getTime()}`, {
      cache: "no-store",
    });
    if (!res.ok) return EMPTY_CONTENT;
    return normalize((await res.json()) as Content);
  } catch {
    return EMPTY_CONTENT;
  }
}

async function getContentFromDisk(): Promise<Content> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    return normalize(JSON.parse(raw) as Content);
  } catch {
    // Primeira execução: semeia a partir do seed.json
    return await seedContent();
  }
}

/** Popula o storage com o conteúdo inicial (seed.json) na primeira vez. */
async function seedContent(): Promise<Content> {
  let seed: Content = EMPTY_CONTENT;
  try {
    const raw = await fs.readFile(SEED_FILE, "utf8");
    seed = normalize(JSON.parse(raw) as Content);
  } catch {
    seed = EMPTY_CONTENT;
  }
  // Tenta persistir o seed, mas NÃO derruba a página se o storage for
  // somente-leitura (ex.: filesystem da Vercel sem Blob configurado).
  // Nesse caso o conteúdo é servido a partir da memória.
  try {
    await saveContent(seed);
  } catch {
    // Sem persistência disponível: seguimos com o seed em memória.
  }
  return seed;
}

// ---------------------------------------------------------------------------
// Escrita de conteúdo
// ---------------------------------------------------------------------------

export async function saveContent(content: Content): Promise<void> {
  const data = JSON.stringify(normalize(content), null, 2);
  if (USE_BLOB) {
    const { put } = await import("@vercel/blob");
    await put(CONTENT_BLOB_KEY, data, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      // content.json é MUTÁVEL: sem isso o CDN do Blob serviria a 1ª versão
      // (o seed) por ~1 ano, ignorando edições/novos projetos. max-age=0 faz
      // o CDN revalidar sempre, então as gravações aparecem no ato.
      cacheControlMaxAge: 0,
    });
    return;
  }
  await fs.mkdir(CONTENT_DIR, { recursive: true });
  await fs.writeFile(CONTENT_FILE, data, "utf8");
}

// ---------------------------------------------------------------------------
// Upload de mídia
// ---------------------------------------------------------------------------

export async function uploadMedia(file: File): Promise<MediaItem> {
  const type: MediaItem["type"] = file.type.startsWith("video")
    ? "video"
    : "image";
  const safeName = sanitizeFileName(file.name);
  const key = `uploads/${Date.now()}-${safeName}`;

  if (USE_BLOB) {
    const { put } = await import("@vercel/blob");
    const blob = await put(key, file, {
      access: "public",
      addRandomSuffix: false,
      contentType: file.type || undefined,
    });
    return { type, url: blob.url, pathname: blob.pathname };
  }

  // Local: grava em public/uploads e serve por /uploads/...
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  const fileName = `${Date.now()}-${safeName}`;
  await fs.writeFile(path.join(UPLOADS_DIR, fileName), buffer);
  return { type, url: `/uploads/${fileName}`, pathname: `uploads/${fileName}` };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function sanitizeFileName(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Garante que arrays existam mesmo se o JSON estiver parcial. */
function normalize(c: Partial<Content> | null | undefined): Content {
  return {
    projects: Array.isArray(c?.projects) ? c!.projects : [],
    experiences: Array.isArray(c?.experiences) ? c!.experiences : [],
  };
}
