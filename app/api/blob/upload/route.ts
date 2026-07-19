import { NextRequest, NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

// Fluxo de upload direto do navegador para o Vercel Blob (produção).
// O navegador pede um token aqui e envia o arquivo direto ao Blob,
// sem passar o corpo pela função serverless (permite vídeos grandes).
export const runtime = "nodejs";

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = (await req.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async () => {
        // Só quem está logado no admin pode obter token de upload.
        const ok = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
        if (!ok) throw new Error("Não autorizado");
        return {
          allowedContentTypes: ["image/*", "video/*"],
          addRandomSuffix: true,
          maximumSizeInBytes: 500 * 1024 * 1024, // 500 MB
        };
      },
      onUploadCompleted: async () => {
        // Nada a fazer: o cliente devolve a URL e o /api/content persiste.
      },
    });
    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 },
    );
  }
}
