import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { getContent, saveContent } from "@/lib/store";
import { Content, Experience, PROJECT_GROUPS, PROJECT_ORIGINS, Project } from "@/lib/content-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function requireAuth(req: NextRequest): Promise<boolean> {
  return verifySession(req.cookies.get(SESSION_COOKIE)?.value);
}

function newId(prefix: string): string {
  const rand =
    typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${rand}`;
}

// Campos editáveis de um projeto (compartilhado entre criar e atualizar).
function projectFields(d: Record<string, unknown>) {
  return {
    year: String(d.year ?? new Date().getFullYear()),
    title: String(d.title),
    group: PROJECT_GROUPS.some((g) => g.id === d.group)
      ? (d.group as Project["group"])
      : "sistemas",
    origin: PROJECT_ORIGINS.some((o) => o.id === d.origin)
      ? (d.origin as Project["origin"])
      : undefined,
    category: String(d.category ?? "Projeto"),
    shortDesc: String(d.shortDesc ?? ""),
    longDesc: String(d.longDesc ?? ""),
    tags: Array.isArray(d.tags)
      ? (d.tags as string[]).map((t) => String(t).trim()).filter(Boolean)
      : [],
    cover: (d.cover as Project["cover"]) ?? undefined,
    videoUrl: d.videoUrl ? String(d.videoUrl) : "",
    gallery: Array.isArray(d.gallery) ? (d.gallery as Project["gallery"]) : [],
    highlights: Array.isArray(d.highlights)
      ? (d.highlights as Project["highlights"])
      : [],
    liveUrl: d.liveUrl ? String(d.liveUrl) : "",
    repoUrl: d.repoUrl ? String(d.repoUrl) : "",
    featured: Boolean(d.featured),
  } satisfies Omit<Project, "id" | "createdAt">;
}

// Campos editáveis de uma experiência.
function experienceFields(d: Record<string, unknown>) {
  return {
    role: String(d.role),
    company: String(d.company),
    period: String(d.period ?? ""),
    description: String(d.description ?? ""),
    media: Array.isArray(d.media) ? (d.media as Experience["media"]) : [],
  } satisfies Omit<Experience, "id" | "createdAt">;
}

// Salva o conteúdo; em caso de falha (ex.: credenciais do Blob), devolve
// a resposta 500 já com a mensagem real. Retorna null se salvou com sucesso.
async function persist(content: Content): Promise<NextResponse | null> {
  try {
    await saveContent(content);
    return null;
  } catch (e) {
    return NextResponse.json(
      { error: (e as Error)?.message || "Falha ao salvar no storage" },
      { status: 500 },
    );
  }
}

// GET — conteúdo completo (usado pelas páginas públicas e pelo admin)
export async function GET() {
  const content = await getContent();
  return NextResponse.json(content);
}

// POST — adiciona um projeto OU uma experiência.
// body: { kind: "project" | "experience", data: {...} }
export async function POST(req: NextRequest) {
  if (!(await requireAuth(req))) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  let payload: { kind?: string; data?: Record<string, unknown> };
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const content = await getContent();
  const nowIso = new Date().toISOString();

  if (payload.kind === "project") {
    const d = payload.data ?? {};
    if (!d.title) {
      return NextResponse.json(
        { error: "Título é obrigatório" },
        { status: 400 },
      );
    }
    const project: Project = {
      id: newId("proj"),
      ...projectFields(d),
      createdAt: nowIso,
    };
    content.projects.unshift(project);
    const err = await persist(content);
    if (err) return err;
    return NextResponse.json({ ok: true, item: project });
  }

  if (payload.kind === "experience") {
    const d = payload.data ?? {};
    if (!d.role || !d.company) {
      return NextResponse.json(
        { error: "Cargo e empresa são obrigatórios" },
        { status: 400 },
      );
    }
    const experience: Experience = {
      id: newId("exp"),
      ...experienceFields(d),
      createdAt: nowIso,
    };
    content.experiences.unshift(experience);
    const err = await persist(content);
    if (err) return err;
    return NextResponse.json({ ok: true, item: experience });
  }

  return NextResponse.json({ error: "Tipo inválido" }, { status: 400 });
}

// PUT — atualiza um projeto OU uma experiência existente.
// body: { kind: "project" | "experience", id: string, data: {...} }
export async function PUT(req: NextRequest) {
  if (!(await requireAuth(req))) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  let payload: { kind?: string; id?: string; data?: Record<string, unknown> };
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { kind, id, data: d = {} } = payload;
  if (!id) {
    return NextResponse.json({ error: "id é obrigatório" }, { status: 400 });
  }

  const content = await getContent();

  if (kind === "project") {
    if (!d.title) {
      return NextResponse.json(
        { error: "Título é obrigatório" },
        { status: 400 },
      );
    }
    const i = content.projects.findIndex((p) => p.id === id);
    if (i < 0) {
      return NextResponse.json(
        { error: "Projeto não encontrado" },
        { status: 404 },
      );
    }
    const updated: Project = {
      ...content.projects[i],
      ...projectFields(d),
    };
    content.projects[i] = updated;
    const err = await persist(content);
    if (err) return err;
    return NextResponse.json({ ok: true, item: updated });
  }

  if (kind === "experience") {
    if (!d.role || !d.company) {
      return NextResponse.json(
        { error: "Cargo e empresa são obrigatórios" },
        { status: 400 },
      );
    }
    const i = content.experiences.findIndex((e) => e.id === id);
    if (i < 0) {
      return NextResponse.json(
        { error: "Experiência não encontrada" },
        { status: 404 },
      );
    }
    const updated: Experience = {
      ...content.experiences[i],
      ...experienceFields(d),
    };
    content.experiences[i] = updated;
    const err = await persist(content);
    if (err) return err;
    return NextResponse.json({ ok: true, item: updated });
  }

  return NextResponse.json({ error: "Tipo inválido" }, { status: 400 });
}

// DELETE — remove item por id. body: { kind, id }
export async function DELETE(req: NextRequest) {
  if (!(await requireAuth(req))) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const kind = searchParams.get("kind");
  const id = searchParams.get("id");
  if (!kind || !id) {
    return NextResponse.json(
      { error: "kind e id são obrigatórios" },
      { status: 400 },
    );
  }

  const content = await getContent();
  if (kind === "project") {
    content.projects = content.projects.filter((p) => p.id !== id);
  } else if (kind === "experience") {
    content.experiences = content.experiences.filter((e) => e.id !== id);
  } else {
    return NextResponse.json({ error: "Tipo inválido" }, { status: 400 });
  }
  const err = await persist(content);
  if (err) return err;
  return NextResponse.json({ ok: true });
}
