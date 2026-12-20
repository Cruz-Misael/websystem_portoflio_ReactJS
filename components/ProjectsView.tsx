"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowUpRight, Github, ChevronDown } from "lucide-react";
import {
  PROJECT_GROUPS,
  projectGroup,
  projectTags,
  toEmbedUrl,
  type Project,
  type ProjectGroupId,
} from "@/lib/content-types";
import { ProjectMedia } from "@/components/FeaturedProjects";

type Filter = ProjectGroupId | "all";

export default function ProjectsView({ projects }: { projects: Project[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  // Contagem por área — dirige o número exibido em cada aba.
  const counts = useMemo(() => {
    const acc: Record<string, number> = {};
    for (const p of projects) {
      const g = projectGroup(p);
      acc[g] = (acc[g] ?? 0) + 1;
    }
    return acc;
  }, [projects]);

  const visible =
    filter === "all"
      ? projects
      : projects.filter((p) => projectGroup(p) === filter);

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
          Casos onde dados, automação e engenharia viraram resultado
          mensurável. Filtre por área de atuação.
        </p>
      </motion.div>

      {/* Filtro por área de atuação */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-14 flex flex-wrap gap-2"
      >
        <FilterChip
          active={filter === "all"}
          onClick={() => setFilter("all")}
          label="Todos"
          count={projects.length}
        />
        {PROJECT_GROUPS.map((g) => (
          <FilterChip
            key={g.id}
            active={filter === g.id}
            onClick={() => setFilter(g.id)}
            label={g.label}
            count={counts[g.id] ?? 0}
          />
        ))}
      </motion.div>

      {visible.length === 0 && (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 px-8 py-16 text-center">
          <p className="text-zinc-400">
            Novos projetos desta área em breve.
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Atuo nesta frente — fale comigo para conversarmos sobre o seu
            projeto.
          </p>
        </div>
      )}

      <div className="space-y-6">
        {visible.map((project, i) => {
          const tags = projectTags(project);
          const open = openId === project.id;
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: (i % 3) * 0.06, duration: 0.5 }}
              className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur transition-colors duration-300 hover:border-zinc-700"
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
                        onClick={() => setOpenId(open ? null : project.id)}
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
        })}
      </div>
    </section>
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
