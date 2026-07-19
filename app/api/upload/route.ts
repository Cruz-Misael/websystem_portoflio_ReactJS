import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { uploadMedia } from "@/lib/store";

// Upload local (desenvolvimento): recebe multipart e grava em public/uploads.
// Em produção (Vercel) o upload é feito direto do navegador para o Blob
// (ver /api/blob/upload) para não esbarrar no limite de corpo das funções.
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

  const media = await uploadMedia(file);
  return NextResponse.json(media);
}
