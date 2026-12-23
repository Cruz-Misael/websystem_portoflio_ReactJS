"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowUpRight, Github, ChevronDown } from "lucide-react";
import {
  PROJECT_ORIGINS,
  originInfo,
  projectOrigin,
  projectTags,
  toEmbedUrl,
  type Project,
} from "@/lib/content-types";
import { ProjectMedia } from "@/components/FeaturedProjects";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";
import { FILTERS, type Filter } from "@/lib/project-filters";

export default function ProjectsView({
  projects,
  initialFilter = "todos",
}: {
  projects: Project[];
  initialFilter?: Filter;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [filter, setFilterState] = useState<Filter>(initialFilter);

  // O filtro fica no endereço, para o link poder ser compartilhado.
  function setFilter(f: Filter) {
    setFilterState(f);
    const url = new URL(window.location.href);
    if (f === "todos") url.searchParams.delete("origem");
    else url.searchParams.set("origem", f);
    url.hash = "";
    window.history.replaceState(null, "", url);
  }

  const withOrigin = useMemo(
    () => projects.map((p) => ({ p, origin: projectOrigin(p) })),
    [projects],
  );
  const own = withOrigin.filter((x) => originInfo(x.origin).side === "proprio").map((x) => x.p);
  const byCompany = PROJECT_ORIGINS.filter((o) => o.side === "empresa").map((o) => ({
    ...o,
    items: withOrigin.filter((x) => x.origin === o.id).map((x) => x.p),
  }));

  const count = (f: Filter) =>
    f === "todos"
      ? projects.length + PRODUCTS.length
      : f === "proprios"
        ? own.length + PRODUCTS.length
        : f === "empresas"
          ? byCompany.reduce((n, c) => n + c.items.length, 0)
          : withOrigin.filter((x) => x.origin === f).length;

  const showOwn = filter === "todos" || filter === "proprios";
  const companies = byCompany.filter(
    (c) =>
      c.items.length > 0 &&
      (filter === "todos" || filter === "empresas" || filter === c.id),
  );

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-32 pt-36 md:pt-44">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 max-w-2xl"
      >
        <p className="mb-3 text-sm font-medium text-accent-400">Portfólio</p>
        <h1 className="text-4xl font-semibold tracking-tight text-sheen md:text-5xl">
          Projetos
        </h1>
        <p className="mt-4 leading-relaxed text-zinc-400">
          Dois lados: os produtos que eu construo por conta própria, e o que
          entreguei nas empresas em que trabalhei, com o resultado de cada um.
        </p>
      </motion.div>

      <div className="mb-14 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <FilterChip
            key={f.id}
            active={filter === f.id}
            onClick={() => setFilter(f.id)}
            label={f.label}
            count={count(f.id)}
          />
        ))}
      </div>

      {showOwn && (
        <div className="mb-24">
          <PartTitle
            eyebrow="Por conta própria"
            title="Produtos e freelas"
            text="Faço do começo ao fim: entendo o problema, desenho a tela, escrevo o código, coloco no ar e cuido de quem usa."
          />
          <div className="max-w-3xl space-y-6">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {own.length > 0 && (
            <div className="mt-6 max-w-3xl space-y-6">
              {own.map((project) => (
                <ProjectArticle
                  key={project.id}
                  project={project}
                  open={openId === project.id}
                  onToggle={() => toggle(project.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {companies.length > 0 && (
        <div>
          <PartTitle
            eyebrow="No trabalho"
            title="O que entreguei nas empresas"
            text="Sistemas, automação e dados para a operação de quem me contratou."
          />
          <div className="space-y-16">
            {companies.map((c) => (
              <div key={c.id}>
                <h3 className="mb-6 flex items-baseline gap-3 text-xl font-semibold tracking-tight text-zinc-100">
                  {c.label}
                  <span className="text-sm font-normal text-zinc-500">
                    {c.items.length} {c.items.length === 1 ? "projeto" : "projetos"}
                  </span>
                </h3>
                <div className="space-y-6">
                  {c.items.map((project) => (
                    <ProjectArticle
                      key={project.id}
                      project={project}
                      open={openId === project.id}
                      onToggle={() => toggle(project.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function PartTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="mb-8 max-w-2xl border-t border-zinc-800 pt-8">
      <p className="text-xs font-medium uppercase tracking-wider text-accent-400">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100">{title}</h2>
      <p className="mt-2 leading-relaxed text-zinc-400">{text}</p>
    </div>
  );
}

function ProjectArticle({
  project,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: () => void;
}) {
  const tags = projectTags(project);
  return (
    <motion.article
      id={project.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur transition-colors duration-300 hover:border-zinc-700"
    >
      <div className="grid gap-0 md:grid-cols-2">
        {/* Média */}
        <div className="group relative aspect-video overflow-hidden bg-zinc-950 md:aspect-auto md:min-h-[320px]">
          <ProjectMedia project={project} />
        </div>

        {/* Conteúdo */}
        <div className="flex flex-col justify-center p-7 md:p-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-xs font-medium text-accent-400">
              {project.category}
            </span>
            <span className="h-1 w-1 rounded-full bg-zinc-700" />
            <span className="text-xs text-zinc-500">{project.year}</span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
            {project.title}
          </h2>

          <p className="mt-3 leading-relaxed text-zinc-400">
            {project.shortDesc}
          </p>

          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-zinc-800 bg-zinc-800/30 px-2.5 py-1 text-xs font-medium text-zinc-400"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {project.highlights.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-8 border-t border-zinc-800/60 pt-5">
              {project.highlights.map((h) => (
                <div key={h.label}>
                  <p className="text-xl font-semibold tracking-tight text-zinc-100">
                    {h.value}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {h.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-5">
            {project.longDesc && (
              <button
                onClick={onToggle}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 transition-colors hover:text-accent-500"
              >
                {open ? "Ocultar detalhes" : "Ver detalhes"}
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-zinc-100"
              >
                Site <ArrowUpRight size={15} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-zinc-100"
              >
                <Github size={15} /> Código
              </a>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden border-t border-zinc-800"
          >
            <div className="space-y-8 p-7 md:p-10">
              {toEmbedUrl(project.videoUrl) && (
                <div className="aspect-video overflow-hidden rounded-xl border border-zinc-800">
                  <iframe
                    src={toEmbedUrl(project.videoUrl)!}
                    title={project.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              )}

              <p className="whitespace-pre-line leading-relaxed text-zinc-300">
                {project.longDesc}
              </p>

              {project.gallery.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((m) =>
                    m.type === "video" ? (
                      <video
                        key={m.url}
                        src={m.url}
                        controls
                        className="rounded-xl border border-zinc-800"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={m.url}
                        src={m.url}
                        alt=""
                        className="rounded-xl border border-zinc-800"
                      />
                    ),
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
        active
          ? "border-accent-500 bg-accent-500 text-white shadow-[0_8px_24px_-8px_rgba(99,102,241,0.5)]"
          : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
      }`}
    >
      {label}
      <span
        className={`text-xs ${active ? "text-white/70" : "text-zinc-600"}`}
      >
        {count}
      </span>
    </button>
  );
}
