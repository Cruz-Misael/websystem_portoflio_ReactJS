"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Globe,
  BarChart3,
  Brain,
  Code2,
  GraduationCap,
  ExternalLink,
  Quote,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import FeaturedProjects, { ProjectMedia } from "@/components/FeaturedProjects";
import { projectTags, type Project } from "@/lib/content-types";

const stats = [
  { value: "R$ 500k+", label: "em economia gerada" },
  { value: "5 países", label: "impactados em rollout" },
  { value: "240h+", label: "operacionais poupadas" },
];

const areas = [
  {
    icon: Globe,
    title: "Sites",
    desc: "Sites institucionais, landing pages e lojas que transmitem credibilidade e convertem visitantes em clientes.",
  },
  {
    icon: BarChart3,
    title: "Dados",
    desc: "Transformo dados brutos em visão clara de negócio, com dashboards que apoiam decisões reais.",
  },
  {
    icon: Brain,
    title: "Automações & IA",
    desc: "Reduzo esforço operacional com automações inteligentes e IA aplicada ao dia a dia.",
  },
  {
    icon: Code2,
    title: "Sistemas",
    desc: "Construo aplicações e APIs modernas, escaláveis e pensadas para crescer junto com o negócio.",
  },
];

const certifications = [
  {
    img: "/certificates/google_certificate.png",
    pdf: "/certificates/google_certificate.pdf",
    name: "Google",
    desc: "Using Python to Interact with the Operating System",
  },
  {
    img: "/certificates/databricks_certificate.png",
    pdf: "/certificates/databricks_certificate.pdf",
    name: "Databricks",
    desc: "Data Analysis with Databricks SQL",
  },
  {
    img: "/certificates/stanford_certificate.png",
    pdf: "/certificates/stanford_certificate.pdf",
    name: "Stanford",
    desc: "Supervised Machine Learning: Regression and Classification",
  },
];

const testimonials = [
  {
    quote:
      "Eu tive o prazer de trabalhar com o Misael durante o seu período de estágio no nosso time de Engenharia de Manufatura na unidade da John Deere em Montenegro. O Misael é uma pessoa extremamente comprometida e engajada, com facilidade de aprender e colaborativa. Isto permitiu seu aperfeiçoamento na área de programação, automação e nas tecnologias de Manufatura Aditiva e Digital Twin.",
    author: "Gustavo Balvedi",
    role: "Head Industry 4.0 · John Deere",
  },
  {
    quote:
      "É com grande satisfação que recomendo Misael Cruz. Ele atuou conosco durante 2 anos como estagiário na área de Engenharia de Fábrica. Agilidade, capacidade de aprender rapidamente, proatividade e trabalho em equipe são algumas das qualidades. Sua habilidade em resolver problemas de forma criativa e independente o destaca como um profissional confiável e eficiente.",
    author: "Rodrigo Pivetta",
    role: "Manufacturing Engineering Manager · John Deere",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function HomeView({
  featuredProjects,
}: {
  featuredProjects: Project[];
}) {
  return (
    <div>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 accent-glow" />
        <div className="pointer-events-none absolute inset-0 grid-fade" />

        <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center px-6 pb-20 pt-36 md:pt-40 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Coluna de texto */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-300 backdrop-blur"
              >
                <Sparkles size={14} className="text-accent-400" />
                Data • Automação • IA • Software
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.05 }}
                className="mt-8 text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl xl:text-6xl"
              >
                <span className="text-sheen">Construindo produtos</span>
                <br />
                <span className="text-sheen">inteligentes </span>
                <span className="text-accent-400">movidos por dados</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="mt-7 max-w-xl text-lg leading-relaxed text-zinc-400"
              >
                Sou Misael Cruz — analista de BI e desenvolvedor. Transformo
                dados, automações e IA em soluções modernas, escaláveis e
                orientadas a impacto real no negócio.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-9 flex flex-wrap gap-3"
              >
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3.5 font-medium text-white transition-all duration-300 hover:bg-accent-400 hover:shadow-[0_12px_32px_-8px_rgba(99,102,241,0.5)]"
                >
                  Ver projetos
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-6 py-3.5 font-medium text-zinc-200 backdrop-blur transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900"
                >
                  Vamos conversar
                </Link>
              </motion.div>

              {/* Stats compactos */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-zinc-800/70 pt-8"
              >
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-semibold tracking-tight text-zinc-100">
                      {s.value}
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Coluna do visual */}
            <HeroVisual project={featuredProjects[0]} />
          </div>
        </div>
      </section>

      <FeaturedProjects projects={featuredProjects} />

      {/* ---------------------------------------------------------------- */}
      {/* Áreas de impacto                                                 */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium text-accent-400">Serviços</p>
          <h2 className="text-3xl font-semibold tracking-tight text-sheen md:text-4xl">
            Da estratégia à execução
          </h2>
          <p className="mt-4 leading-relaxed text-zinc-400">
            Quatro frentes de atuação para resolver problemas reais de negócio —
            de sites e sistemas a dados, automação e IA.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((area, i) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="card rounded-xl border border-zinc-800 bg-zinc-900/40 p-7 backdrop-blur"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-accent-400">
                  <Icon size={20} />
                </div>
                <h3 className="mb-2 text-lg font-semibold tracking-tight">
                  {area.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {area.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Certificações                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 flex items-center gap-3"
        >
          <GraduationCap className="text-accent-400" size={26} />
          <h2 className="text-3xl font-semibold tracking-tight text-sheen md:text-4xl">
            Certificações
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.name}
              href={cert.pdf}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="card group block overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 backdrop-blur"
            >
              <div className="relative aspect-video overflow-hidden border-b border-zinc-800 bg-zinc-950">
                <Image
                  src={cert.img}
                  alt={`Certificado ${cert.name}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={85}
                  priority={i === 0}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/80 px-3 py-1.5 text-sm text-zinc-100">
                    <ExternalLink size={15} /> Abrir PDF
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-base font-semibold text-zinc-100">
                  {cert.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {cert.desc}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Recomendações                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-3xl font-semibold tracking-tight text-sheen md:text-4xl"
        >
          O que dizem sobre meu trabalho
        </motion.h2>

        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.author}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="card rounded-xl border border-zinc-800 bg-zinc-900/40 p-8 backdrop-blur"
            >
              <Quote size={22} className="mb-5 text-accent-400/60" />
              <blockquote className="leading-relaxed text-zinc-300">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-zinc-800/60 pt-4 text-sm">
                <span className="font-medium text-zinc-100">{t.author}</span>
                <span className="block text-zinc-500">{t.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* CTA final                                                        */}
      {/* ---------------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 px-8 py-16 text-center backdrop-blur md:py-20">
          <div className="pointer-events-none absolute inset-0 accent-glow" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-sheen md:text-4xl">
              Vamos transformar seus dados em resultado?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-zinc-400">
              Disponível para projetos de BI, automação, IA e desenvolvimento de
              software.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3.5 font-medium text-white transition-all duration-300 hover:bg-accent-400 hover:shadow-[0_12px_32px_-8px_rgba(99,102,241,0.5)]"
            >
              Entrar em contato
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Visual do hero: preview do projeto principal em card de vidro       */
/* inclinado, com chips de métrica flutuando.                          */
/* ------------------------------------------------------------------ */
function HeroVisual({ project }: { project?: Project }) {
  const topHighlight = project?.highlights?.[0];
  const topTag = project ? projectTags(project)[0] : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay: 0.2 }}
      className="relative hidden lg:block"
    >
      {/* Card principal */}
      <div className="group relative rotate-[1.5deg] rounded-2xl border border-zinc-800 bg-zinc-900/50 p-2 shadow-2xl shadow-black/40 backdrop-blur transition-transform duration-500 hover:rotate-0">
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
          {/* Barra estilo janela */}
          <div className="flex items-center gap-1.5 border-b border-zinc-800 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="ml-3 truncate text-xs text-zinc-500">
              {project?.title ?? "portfolio.app"}
            </span>
          </div>
          {/* Mídia do projeto */}
          <div className="relative aspect-[16/10] bg-zinc-950">
            {project ? (
              <ProjectMedia project={project} />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950">
                <BarChart3 size={56} className="text-zinc-700" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chip de métrica flutuante */}
      {topHighlight && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.7 },
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute -left-5 bottom-10 rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 shadow-xl shadow-black/30 backdrop-blur"
        >
          <p className="text-xl font-semibold tracking-tight text-zinc-100">
            {topHighlight.value}
          </p>
          <p className="text-xs text-zinc-500">{topHighlight.label}</p>
        </motion.div>
      )}

      {/* Chip de tecnologia flutuante */}
      {topTag && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.9 },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute -right-4 top-10 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-2 text-sm text-zinc-200 shadow-xl shadow-black/30 backdrop-blur"
        >
          <span className="h-2 w-2 rounded-full bg-accent-500" />
          {topTag}
        </motion.div>
      )}
    </motion.div>
  );
}
