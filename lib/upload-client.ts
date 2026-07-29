"use client";
import type { MediaItem } from "./content-types";

/**
 * Faz upload de um arquivo pelo servidor (/api/upload).
 * O servidor grava no Vercel Blob (autenticação automática por OIDC via
 * BLOB_STORE_ID) em produção, ou em public/uploads no desenvolvimento.
 *
 * Limite de ~4,5 MB por arquivo (limite de corpo das funções da Vercel).
 * Para vídeos, use o campo "Link do vídeo" (YouTube/Vimeo) em vez de enviar arquivo.
 */
export async function uploadFile(
  file: File,
  useBlob: boolean,
): Promise<MediaItem> {
  void useBlob; // a storage é decidida no servidor; parâmetro mantido por compatibilidade

  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: form });

  if (res.status === 413) {
    throw new Error(
      "Arquivo grande demais (máx. ~4,5 MB). Para vídeos, use o campo “Link do vídeo”.",
    );
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Falha no upload");
  }
  return (await res.json()) as MediaItem;
}
