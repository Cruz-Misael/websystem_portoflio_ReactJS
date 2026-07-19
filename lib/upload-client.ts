"use client";
import { upload } from "@vercel/blob/client";
import type { MediaItem } from "./content-types";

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
    const blob = await upload(`uploads/${file.name}`, file, {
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
