"use client";
import { upload } from "@vercel/blob/client";
import type { MediaItem } from "./content-types";

/**
 * Normaliza o nome do arquivo para um caminho seguro no storage:
 * remove acentos, espaços, parênteses e demais caracteres problemáticos
 * (que causam 400 Bad Request no Vercel Blob).
 */
function sanitizeFileName(name: string): string {
  const dot = name.lastIndexOf(".");
  const base = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : "";
  const cleanBase = base
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // remove acentos
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  const cleanExt = ext.toLowerCase().replace(/[^a-z0-9.]+/g, "");
  return `${cleanBase || "arquivo"}${cleanExt}`;
}

/**
 * Faz upload de um arquivo a partir do navegador e devolve o MediaItem.
 * - useBlob=true (produção): envia direto ao Vercel Blob (sem limite da função).
 * - useBlob=false (dev): envia multipart para /api/upload (grava em public/uploads).
 */
export async function uploadFile(
  file: File,
  useBlob: boolean,
): Promise<MediaItem> {
  const type: MediaItem["type"] = file.type.startsWith("video")
    ? "video"
    : "image";

  if (useBlob) {
    const safeName = sanitizeFileName(file.name);
    const blob = await upload(`uploads/${safeName}`, file, {
      access: "public",
      handleUploadUrl: "/api/blob/upload",
      contentType: file.type || undefined,
    });
    return { type, url: blob.url, pathname: blob.pathname };
  }

  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: form });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Falha no upload");
  }
  return (await res.json()) as MediaItem;
}
