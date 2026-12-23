"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Briefcase,
  FolderKanban,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  LoaderCircle,
  Star,
  ExternalLink,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  PROJECT_GROUPS,
  PROJECT_ORIGINS,
  projectOrigin,
  type Content,
  type Highlight,
  type MediaItem,
  type Project,
} from "@/lib/content-types";
import MediaUploader from "./MediaUploader";

type Tab = "experiences" | "projects";

export default function AdminClient({
  initialContent,
  useBlob,
}: {
  initialContent: Content;
  useBlob: boolean;
}) {
  const router = useRouter();
  const [content, setContent] = useState<Content>(initialContent);
  const [tab, setTab] = useState<Tab>("projects");

  async function refresh() {
    const res = await fetch("/api/content", { cache: "no-store" });
    if (res.ok) setContent(await res.json());
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/configuracoes/login");
    router.refresh();
  }

  async function remove(kind: Tab, id: string) {
    const singular = kind === "projects" ? "project" : "experience";
    await fetch(`/api/content?kind=${singular}&id=${id}`, {
      method: "DELETE",
    });
    await refresh();
  }

  return (
    <section className="mx-auto max-w-5xl px-6 pt-28 pb-32">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Configurações</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Adicione experiências e projetos com fotos e vídeos.
            {!useBlob && (
              <span className="ml-1 text-amber-400/80">
                (modo local — uploads gravados em /public/uploads)
              </span>
            )}
          </p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-xl border border-zinc-800 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-600 transition"
        >
          <LogOut size={16} />
          Sair
        </button>
      </div>

      {/* Tabs */}
      <div className="mb-10 inline-flex rounded-xl border border-zinc-800 bg-zinc-900/50 p-1">
        <TabButton
          active={tab === "experiences"}
          onClick={() => setTab("experiences")}
          icon={<Briefcase size={16} />}
          label={`Experiências (${content.experiences.length})`}
        />
        <TabButton
          active={tab === "projects"}
          onClick={() => setTab("projects")}
          icon={<FolderKanban size={16} />}
          label={`Projetos (${content.projects.length})`}
        />
      </div>

      {tab === "experiences" ? (
        <ExperienceSection
          content={content}
          useBlob={useBlob}
          onSaved={refresh}
          onDelete={(id) => remove("experiences", id)}
        />
      ) : (
        <ProjectSection
          content={content}
          useBlob={useBlob}
          onSaved={refresh}
          onDelete={(id) => remove("projects", id)}
        />
      )}
    </section>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition ${
        active
          ? "bg-accent-500 text-white"
          : "text-zinc-400 hover:text-zinc-200"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Experiências
// ---------------------------------------------------------------------------

const emptyExperience = {
  role: "",
  company: "",
  period: "",
  description: "",
};

function ExperienceSection({
  content,
  useBlob,
  onSaved,
  onDelete,
}: {
  content: Content;
  useBlob: boolean;
  onSaved: () => Promise<void>;
  onDelete: (id: string) => void;
}) {
  const [form, setForm] = useState(emptyExperience);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "experience", data: { ...form, media } }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Falha ao salvar");
      }
      setForm(emptyExperience);
      setMedia([]);
      await onSaved();
      setSuccess("Experiência adicionada com sucesso!");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={submit}
        className="space-y-4 rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6"
      >
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Plus size={18} className="text-accent-400" /> Nova experiência
        </h2>

        <Field label="Cargo *">
          <input
            required
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className={inputCls}
            placeholder="Ex: Analista de BI"
          />
        </Field>
        <Field label="Empresa *">
          <input
            required
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className={inputCls}
            placeholder="Ex: Sebratel"
          />
        </Field>
        <Field label="Período">
          <input
            value={form.period}
            onChange={(e) => setForm({ ...form, period: e.target.value })}
            className={inputCls}
            placeholder="Ex: 2024 — Atual"
          />
        </Field>
        <Field label="Descrição">
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={`${inputCls} min-h-28 resize-y`}
            placeholder="O que você fez, resultados, tecnologias…"
          />
        </Field>
        <Field label="Fotos / vídeos">
          <MediaUploader
            useBlob={useBlob}
            multiple
            value={media}
            onChange={setMedia}
          />
        </Field>

        {error && <p className="text-sm text-red-400">{error}</p>}
        {success && (
          <p className="flex items-center gap-1.5 text-sm text-emerald-500">
            <CheckCircle2 size={15} /> {success}
          </p>
        )}

        <SubmitButton saving={saving} label="Adicionar experiência" />
      </motion.form>

      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-500">
          Experiências cadastradas
        </h3>
        {content.experiences.length === 0 && (
          <EmptyState text="Nenhuma experiência ainda." />
        )}
        {content.experiences.map((exp) => (
          <div
            key={exp.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium">{exp.role}</p>
                <p className="text-sm text-accent-400">
                  {exp.company}
                  {exp.period ? ` · ${exp.period}` : ""}
                </p>
              </div>
              <DeleteButton onClick={() => onDelete(exp.id)} />
            </div>
            {exp.description && (
              <p className="mt-3 line-clamp-3 text-sm text-zinc-400">
                {exp.description}
              </p>
            )}
            {exp.media.length > 0 && (
              <p className="mt-2 text-xs text-zinc-500">
                {exp.media.length} mídia(s) anexada(s)
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Projetos
// ---------------------------------------------------------------------------

const emptyProject = {
  title: "",
  year: String(new Date().getFullYear()),
  group: "sistemas",
  origin: "sebratel",
  category: "",
  shortDesc: "",
  longDesc: "",
  tags: "",
  videoUrl: "",
  liveUrl: "",
  repoUrl: "",
  featured: true,
};

function ProjectSection({
  content,
  useBlob,
  onSaved,
  onDelete,
}: {
  content: Content;
  useBlob: boolean;
  onSaved: () => Promise<void>;
  onDelete: (id: string) => void;
}) {
  const [form, setForm] = useState(emptyProject);
  const [cover, setCover] = useState<MediaItem[]>([]);
  const [gallery, setGallery] = useState<MediaItem[]>([]);
  const [highlights, setHighlights] = useState<Highlight[]>([
    { label: "", value: "" },
  ]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function setHighlight(i: number, patch: Partial<Highlight>) {
    setHighlights((hs) =>
      hs.map((h, idx) => (idx === i ? { ...h, ...patch } : h)),
    );
  }

  function resetForm() {
    setForm(emptyProject);
    setCover([]);
    setGallery([]);
    setHighlights([{ label: "", value: "" }]);
    setEditingId(null);
    setError("");
  }

  // Carrega um projeto existente no formulário para edição.
  function startEdit(p: Project) {
    setForm({
      title: p.title,
      year: p.year,
      group: p.group ?? "sistemas",
      origin: projectOrigin(p),
      category: p.category,
      shortDesc: p.shortDesc,
      longDesc: p.longDesc,
      tags: (p.tags ?? []).join(", "),
      videoUrl: p.videoUrl ?? "",
      liveUrl: p.liveUrl ?? "",
      repoUrl: p.repoUrl ?? "",
      featured: p.featured,
    });
    setCover(p.cover ? [p.cover] : []);
    setGallery(p.gallery ?? []);
    setHighlights(
      p.highlights.length ? p.highlights : [{ label: "", value: "" }],
    );
    setEditingId(p.id);
    setError("");
    setSuccess("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const wasEditing = !!editingId;
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const cleanHighlights = highlights.filter((h) => h.label && h.value);
      const res = await fetch("/api/content", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "project",
          ...(editingId ? { id: editingId } : {}),
          data: {
            ...form,
            tags: form.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean),
            cover: cover[0],
            gallery,
            highlights: cleanHighlights,
          },
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Falha ao salvar");
      }
      resetForm();
      await onSaved();
      setSuccess(
        wasEditing
          ? "Alterações salvas com sucesso!"
          : "Projeto adicionado com sucesso!",
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <motion.form
        ref={formRef}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={submit}
        className="space-y-4 rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            {editingId ? (
              <Pencil size={18} className="text-accent-400" />
            ) : (
              <Plus size={18} className="text-accent-400" />
            )}
            {editingId ? "Editar projeto" : "Novo projeto"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm text-zinc-400 hover:text-zinc-200 transition"
            >
              <X size={14} /> Cancelar
            </button>
          )}
        </div>

        <p className="text-xs text-zinc-500">
          Só o <span className="text-zinc-300">Título</span> é obrigatório (marcado
          com <span className="text-accent-400">*</span>). O resto é opcional.
        </p>

        <Field label="Título *">
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={inputCls}
            placeholder="Ex: Plataforma de IA"
          />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Ano">
            <input
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              className={inputCls}
            />
          </Field>
          <Field label="Área (filtro dos projetos)">
            <select
              value={form.group}
              onChange={(e) => setForm({ ...form, group: e.target.value })}
              className={inputCls}
            >
              {PROJECT_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Onde foi feito (separa empresa de conta própria)">
          <select
            value={form.origin}
            onChange={(e) => setForm({ ...form, origin: e.target.value })}
            className={inputCls}
          >
            {PROJECT_ORIGINS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Rótulo descritivo (aparece no card)">
          <input
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputCls}
            placeholder="Ex: Business Intelligence"
          />
        </Field>
        <Field label="Resumo (1 linha)">
          <input
            value={form.shortDesc}
            onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
            className={inputCls}
            placeholder="Descrição curta do projeto"
          />
        </Field>
        <Field label="Tecnologias (tags, separadas por vírgula)">
          <input
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            className={inputCls}
            placeholder="React, Power BI, n8n, Docker"
          />
        </Field>
        <Field label="Descrição completa">
          <textarea
            value={form.longDesc}
            onChange={(e) => setForm({ ...form, longDesc: e.target.value })}
            className={`${inputCls} min-h-32 resize-y`}
            placeholder="Contexto, solução e resultados…"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Link do site (opcional)">
            <input
              value={form.liveUrl}
              onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
              className={inputCls}
              placeholder="https://…"
            />
          </Field>
          <Field label="Repositório (opcional)">
            <input
              value={form.repoUrl}
              onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
              className={inputCls}
              placeholder="https://github.com/…"
            />
          </Field>
        </div>

        {/* Highlights */}
        <Field label="Destaques (números de impacto)">
          <div className="space-y-2">
            {highlights.map((h, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={h.label}
                  onChange={(e) => setHighlight(i, { label: e.target.value })}
                  className={inputCls}
                  placeholder="Rótulo (ex: Economia)"
                />
                <input
                  value={h.value}
                  onChange={(e) => setHighlight(i, { value: e.target.value })}
                  className={inputCls}
                  placeholder="Valor (ex: R$ 82 mil)"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setHighlights([...highlights, { label: "", value: "" }])
              }
              className="text-sm text-accent-400 hover:text-accent-300"
            >
              + adicionar destaque
            </button>
          </div>
        </Field>

        <Field label="Link do vídeo (YouTube/Vimeo)">
          <input
            value={form.videoUrl}
            onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
            className={inputCls}
            placeholder="https://youtube.com/watch?v=…"
          />
          <p className="mt-1.5 text-xs text-zinc-500">
            Recomendado para vídeos. Cole o link do YouTube/Vimeo — vira a capa
            do projeto e toca no player. Tem prioridade sobre a imagem abaixo.
          </p>
        </Field>

        <Field label="Imagem de capa (opcional, se não usar vídeo)">
          <MediaUploader
            useBlob={useBlob}
            value={cover}
            onChange={setCover}
            label="Enviar imagem"
          />
          <p className="mt-1.5 text-xs text-zinc-500">
            Máx. ~4,5 MB. Para vídeo, use o campo de link acima.
          </p>
        </Field>
        <Field label="Galeria (fotos/vídeos extras)">
          <MediaUploader
            useBlob={useBlob}
            multiple
            value={gallery}
            onChange={setGallery}
            label="Enviar mídia"
          />
        </Field>

        <label className="flex items-center gap-2 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            className="h-4 w-4 accent-[#6366f1]"
          />
          Destacar na página inicial
        </label>

        {error && <p className="text-sm text-red-400">{error}</p>}
        {success && (
          <p className="flex items-center gap-1.5 text-sm text-emerald-500">
            <CheckCircle2 size={15} /> {success}
          </p>
        )}

        <SubmitButton
          saving={saving}
          label={editingId ? "Salvar alterações" : "Adicionar projeto"}
        />
      </motion.form>

      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-500">
          Projetos cadastrados
        </h3>
        {content.projects.length === 0 && (
          <EmptyState text="Nenhum projeto ainda." />
        )}
        {content.projects.map((p) => (
          <div
            key={p.id}
            className={`rounded-2xl border p-5 transition-colors ${
              editingId === p.id
                ? "border-accent-500 bg-accent-500/5"
                : "border-zinc-800 bg-zinc-900/30"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 font-medium">
                  {p.title}
                  {p.featured && (
                    <Star size={14} className="text-amber-400" fill="currentColor" />
                  )}
                </p>
                <p className="text-sm text-accent-400">
                  {p.category} · {p.year}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <EditButton onClick={() => startEdit(p)} />
                <DeleteButton onClick={() => onDelete(p.id)} />
              </div>
            </div>
            {p.shortDesc && (
              <p className="mt-2 text-sm text-zinc-400">{p.shortDesc}</p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
              {p.cover && <span>capa: {p.cover.type}</span>}
              {p.gallery.length > 0 && <span>{p.gallery.length} na galeria</span>}
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-accent-400 hover:text-accent-300"
                >
                  <ExternalLink size={12} /> site
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// UI helpers
// ---------------------------------------------------------------------------

const inputCls =
  "w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm outline-none focus:border-accent-500 transition";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-zinc-400">{label}</label>
      {children}
    </div>
  );
}

function SubmitButton({ saving, label }: { saving: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={saving}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-3 font-medium text-white hover:bg-accent-400 disabled:opacity-60 transition"
    >
      {saving ? <LoaderCircle size={16} className="animate-spin" /> : <Plus size={16} />}
      {label}
    </button>
  );
}

function EditButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg p-2 text-zinc-500 hover:bg-accent-500/10 hover:text-accent-400 transition"
      title="Editar"
    >
      <Pencil size={16} />
    </button>
  );
}

function DeleteButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg p-2 text-zinc-500 hover:bg-red-500/10 hover:text-red-400 transition"
      title="Remover"
    >
      <Trash2 size={16} />
    </button>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-800 p-8 text-center text-sm text-zinc-600">
      {text}
    </div>
  );
}
