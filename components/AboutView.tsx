"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import PhotoGallery from "@/components/PhotoGallery";
import type { Experience } from "@/lib/content-types";
import { PHOTO_GROUPS, PORTRAIT } from "@/lib/photos";

const skillGroups = [
  {
    title: "Liderança & Gestão",
    skills: ["Priorização por ganho", "KPIs e metas do time", "Trilhas de carreira e PDI", "Roadmap e programas"],
  },
  {
    title: "Dados & BI",
    skills: ["Power BI", "Databricks", "DAX", "SQL", "OEE"],
  },
  {
    title: "Desenvolvimento",
    skills: ["React", "Vite", "Spring Boot", "APIs RESTful", "MariaDB"],
  },
  {
    title: "Automação & IA",
    skills: ["n8n", "Gemini", "Python", "Machine Learning"],
  },
  {
    title: "Infra & Ferramentas",
    skills: ["Docker", "Git", "Digital Twin"],
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function AboutView({
  experiences,
}: {
  experiences: Experience[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-32 pt-36 md:pt-44">
      {/* Intro + competências */}
      <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="mb-3 text-sm font-medium text-accent-400">Sobre mim</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-sheen md:text-5xl">
            Lidero um time que constrói o que a empresa usa todo dia
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-300">
            Sou Tech Lead de dados, automação e IA na Sebratel. Lidero o time de
            Desenvolvimento e Inteligência: sistemas, automação de processos e
            inteligência de dados.
          </p>
          <p className="mt-4 leading-relaxed text-zinc-400">
            Meu trabalho tem três partes: decidir o que vale construir pelo
            ganho, montar a base em que o time constrói rápido e com segurança,
            e medir se a entrega mudou alguma coisa. Comecei em BI e Indústria
            4.0 na John Deere, com times de vários países, e sigo programando
            no dia a dia.
          </p>
        </motion.div>

        {/* Retrato + painel de competências */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.15 }}
          className="space-y-6"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            <Image
              src={PORTRAIT.src}
              alt={PORTRAIT.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-7 backdrop-blur md:p-8">
          <h2 className="mb-6 text-sm font-medium uppercase tracking-wider text-zinc-500">
            Competências técnicas
          </h2>
          <div className="space-y-6">
            {skillGroups.map((g) => (
              <div key={g.title}>
                <p className="mb-2.5 text-sm font-medium text-zinc-200">
                  {g.title}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-zinc-800 bg-zinc-800/30 px-2.5 py-1 text-xs font-medium text-zinc-400 transition-colors duration-300 hover:border-accent-500/40 hover:text-zinc-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          </div>
        </motion.div>
      </div>

      {/* Trajetória */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-28 max-w-3xl"
      >
        <h2 className="mb-12 text-3xl font-semibold tracking-tight text-sheen md:text-4xl">
          Minha trajetória
        </h2>

        {experiences.length === 0 ? (
          <p className="text-zinc-500">Experiências em breve.</p>
        ) : (
          <div className="space-y-10 border-l border-zinc-800 pl-8 md:pl-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative">
                <span className="absolute -left-[2.55rem] top-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950 text-accent-400 md:-left-[3.05rem]">
                  <Briefcase size={11} />
                </span>
                <span className="text-xs font-medium text-accent-400">
                  {exp.period}
                </span>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-100">
                  {exp.role}
                  <span className="font-normal text-zinc-500"> · {exp.company}</span>
                </h3>
                {exp.description && (
                  <p className="mt-2 leading-relaxed text-zinc-400">
                    {exp.description}
                  </p>
                )}
                {exp.media.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {exp.media.map((m) =>
                      m.type === "video" ? (
                        <video
                          key={m.url}
                          src={m.url}
                          controls
                          className="rounded-lg border border-zinc-800"
                        />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={m.url}
                          src={m.url}
                          alt=""
                          className="rounded-lg border border-zinc-800 object-cover"
                        />
                      ),
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Fotos */}
      <div id="fotos" className="mt-28 max-w-4xl scroll-mt-28">
        <h2 className="text-3xl font-semibold tracking-tight text-sheen md:text-4xl">
          Fotos
        </h2>
        <div className="mt-10 space-y-14">
          {PHOTO_GROUPS.map((g) => (
            <section key={g.id}>
              <h3 className="text-lg font-semibold tracking-tight text-zinc-100">{g.title}</h3>
              <p className="mb-5 mt-1 text-sm text-zinc-500">{g.intro}</p>
              <PhotoGallery photos={g.photos} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
