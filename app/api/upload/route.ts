import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { uploadMedia } from "@/lib/store";

// Upload de mídia via servidor. Grava no Vercel Blob (auth OIDC via
// BLOB_STORE_ID) em produção, ou em public/uploads no desenvolvimento.
// Limite de ~4,5 MB por arquivo (corpo das funções da Vercel) — vídeos
// devem ser referenciados por link (YouTube/Vimeo), não enviados como arquivo.
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!(await verifySession(req.cookies.get(SESSION_COOKIE)?.value))) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Nenhum arquivo enviado" },
      { status: 400 },
    );
  }

  try {
    const media = await uploadMedia(file);
    return NextResponse.json(media);
  } catch (e) {
    // Superfície do erro real (ex.: credenciais do Blob) para diagnóstico.
    return NextResponse.json(
      { error: (e as Error)?.message || "Falha ao gravar no storage" },
      { status: 500 },
    );
  }
}
