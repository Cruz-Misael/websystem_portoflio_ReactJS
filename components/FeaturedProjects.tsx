"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Play } from "lucide-react";
import {
  projectTags,
  toEmbedUrl,
  toVideoThumb,
  type Project,
} from "@/lib/content-types";

export default function FeaturedProjects({
  projects,
}: {
  projects: Project[];
}) {
  if (!projects || projects.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-8 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium text-accent-400">
            Trabalhos selecionados
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-sheen md:text-4xl">
            Projetos em destaque
          </h2>
          <p className="mt-4 leading-relaxed text-zinc-400">
            Alguns dos projetos onde gerei impacto direto usando dados,
            automação e tecnologia.
          </p>
        </div>
        <Link
          href="/projects"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
        >
          Ver todos
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </motion.div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {projects.map((project, i) => {
          const span = i === 0 ? "md:col-span-2" : "md:col-span-1";
          const wide = i === 2; // terceiro card ocupa a largura toda
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={wide ? "md:col-span-3" : span}
            >
              <ProjectCard project={project} horizontal={wide} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  horizontal,
}: {
  project: Project;
  horizontal: boolean;
}) {
  const tags = projectTags(project).slice(0, horizontal ? 8 : 4);

  return (
    <Link
      href="/projects"
      className={`card group flex h-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 backdrop-blur hover:-translate-y-1 ${
        horizontal ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-zinc-950 ${
          horizontal ? "aspect-video md:w-1/2" : "aspect-video"
        }`}
      >
        <ProjectMedia project={project} />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div
        className={`flex flex-1 flex-col p-6 ${
          horizontal ? "md:justify-center md:p-8" : ""
        }`}
      >
        <div className="mb-3 flex items-center gap-3">
          <span className="text-xs font-medium text-accent-400">
            {project.category}
          </span>
          <span className="h-1 w-1 rounded-full bg-zinc-700" />
          <span className="text-xs text-zinc-500">{project.year}</span>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-zinc-100 md:text-xl">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {project.shortDesc}
        </p>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-md border border-zinc-800 bg-zinc-800/30 px-2 py-0.5 text-[11px] font-medium text-zinc-400"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {project.highlights.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-5 border-t border-zinc-800/60 pt-4">
            {project.highlights.slice(0, 3).map((h) => (
              <div key={h.label}>
                <p className="text-sm font-semibold text-zinc-100">{h.value}</p>
                <p className="text-[11px] text-zinc-500">{h.label}</p>
              </div>
            ))}
          </div>
        )}

        <span className="mt-5 inline-flex items-center gap-1 text-sm text-zinc-400 transition-colors group-hover:text-accent-400">
          Ver projeto
          <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}

export function ProjectMedia({ project }: { project: Project }) {
  // Prioridade: link de vídeo (YouTube/Vimeo) exibido como capa clicável.
  const embed = toEmbedUrl(project.videoUrl);
  if (embed) {
    const thumb = toVideoThumb(project.videoUrl);
    return (
      <div className="relative h-full w-full">
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-zinc-900 to-zinc-950" />
        )}
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-transform duration-300 group-hover:scale-110">
            <Play size={22} fill="currentColor" className="ml-0.5" />
          </span>
        </span>
      </div>
    );
  }

  const cover = project.cover;
  if (cover?.type === "video") {
    return (
      <video
        src={cover.url}
        autoPlay
        muted
        loop
        playsInline
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  if (cover?.type === "image") {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={cover.url}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950">
      <span className="text-5xl font-bold text-zinc-700">
        {project.title.charAt(0)}
      </span>
    </div>
  );
}
