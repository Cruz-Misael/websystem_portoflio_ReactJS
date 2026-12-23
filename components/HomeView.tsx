import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Youtube } from "lucide-react";
import CaseCard from "@/components/CaseCard";
import PhotoGallery from "@/components/PhotoGallery";
import PostCard from "@/components/PostCard";
import ProductCard from "@/components/ProductCard";
import { CASES, PRINCIPLES, TEAM_STATS } from "@/lib/cases";
import {
  originInfo,
  projectOrigin,
  projectTags,
  type Experience,
  type Project,
} from "@/lib/content-types";
import { HOME_DEERE, HOME_LIFE, HOME_TEAM } from "@/lib/photos";
import type { PostMeta } from "@/lib/posts";
import { PRODUCTS } from "@/lib/products";
import { PROFILE } from "@/lib/profile";
import type { Week } from "@/lib/roadmap";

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
      "…o Misael é uma pessoa extremamente comprometida e engajada, com facilidade de aprender e colaborativa. Isto permitiu seu aperfeiçoamento na área de programação, automação e nas tecnologias de Manufatura Aditiva e Digital Twin.",
    author: "Gustavo Balvedi",
    role: "Head Industry 4.0 · John Deere",
  },
  {
    quote:
      "…agilidade, capacidade de aprender rapidamente, proatividade e trabalho em equipe são algumas das qualidades. Sua habilidade em resolver problemas de forma criativa e independente o destaca como um profissional confiável e eficiente.",
    author: "Rodrigo Pivetta",
    role: "Manufacturing Engineering Manager · John Deere",
  },
];

type Props = {
  hasPhoto: boolean;
  workProjects: Project[];
  ownProjects: Project[];
  experiences: Experience[];
  posts: PostMeta[];
  study: { done: number; total: number; current: Week };
};

export default function HomeView({
  hasPhoto,
  workProjects,
  ownProjects,
  experiences,
  posts,
  study,
}: Props) {
  const socials = [
    { icon: Github, label: "GitHub", href: PROFILE.links.github },
    { icon: Linkedin, label: "LinkedIn", href: PROFILE.links.linkedin },
    { icon: Youtube, label: "YouTube", href: PROFILE.links.youtube },
  ].filter((s) => s.href);

  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-28 md:pt-36">
      {/* Apresentação */}
      <section className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        <Avatar hasPhoto={hasPhoto} />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Oi! Eu sou o {PROFILE.firstName} :)
          </h1>
          <p className="mt-2 text-zinc-400">{PROFILE.role}</p>
        </div>
      </section>

      <div className="mt-7 space-y-4 text-[1.0625rem] leading-relaxed text-zinc-300">
        <p>
          <span className="font-medium text-zinc-100">No trabalho</span>, lidero
          o time de Desenvolvimento e Inteligência da Sebratel, um provedor de
          internet: sistemas, automação de processos e dados que o resto da
          empresa usa todo dia. Antes, passei pela John Deere, no time de
          Indústria 4.0.
        </p>
        <p>
          <span className="font-medium text-zinc-100">Por conta própria</span>,
          construo produtos do zero: o Nexus Store, que roda numa loja de
          verdade, o Nexus House, o app que organiza a minha casa, e o Nexus
          Schedule, uma agenda online para pequenos negócios.
        </p>
        <p>
          Aqui eu mostro os dois lados por escrito e em vídeo, e estudo IA em
          produção em público.
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-3.5 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <s.icon size={15} /> {s.label}
          </a>
        ))}
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-600"
        >
          Fale comigo
        </Link>
      </div>

      {/* Os dois lados */}
      <nav aria-label="Os dois lados do meu trabalho" className="mt-10 grid gap-3 sm:grid-cols-2">
        <SideLink
          href="#trabalho"
          n="01"
          eyebrow="No trabalho"
          title="Sebratel e John Deere"
          text="Sistemas, automação e dados para a operação de quem me contrata, com resultado medido em entrega, prazo e dinheiro."
        />
        <SideLink
          href="#produtos"
          n="02"
          eyebrow="Por conta própria"
          title={PRODUCTS.map((p) => p.name).join(", ").replace(/, ([^,]*)$/, " e $1")}
          text="Produtos que eu desenho, construo e mantenho sozinho, do banco de dados à página de venda."
        />
      </nav>

      {/* 01 · No trabalho */}
      <PartHeader
        id="trabalho"
        n="01"
        eyebrow="No trabalho"
        title="O que entrego para as empresas"
        text="Hoje na Sebratel, liderando o time de Desenvolvimento e Inteligência. Antes, na John Deere."
      />

      {/* Números do time */}
      <section className="mt-8 grid gap-6 border-y border-zinc-800 py-7 sm:grid-cols-3">
        {TEAM_STATS.map((s) => (
          <div key={s.label}>
            <p className="text-2xl font-semibold tracking-tight text-zinc-100">{s.value}</p>
            <p className="mt-1 text-sm leading-snug text-zinc-500">{s.label}</p>
          </div>
        ))}
      </section>

      {/* O time por trás dos números */}
      <div className="mt-8">
        <PhotoGallery photos={HOME_TEAM} />
        <p className="mt-3 text-sm text-zinc-500">
          O time por trás desses números.{" "}
          <Link href="/about#fotos" className="text-zinc-400 underline-offset-4 hover:text-zinc-100 hover:underline">
            Mais fotos
          </Link>
        </p>
      </div>

      {/* Como eu gero valor */}
      <Section title="Como eu gero valor">
        <div className="grid gap-4 sm:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <div key={p.title}>
              <p className="text-xs tabular-nums text-accent-400">0{i + 1}</p>
              <p className="mt-1 font-semibold text-zinc-100">{p.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{p.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm font-medium uppercase tracking-wider text-zinc-500">
          Casos reais
        </p>
        <div className="mt-4 space-y-5">
          {CASES.map((c) => (
            <CaseCard key={c.id} item={c} />
          ))}
        </div>
      </Section>

      {/* Outros projetos no trabalho */}
      {workProjects.length > 0 && (
        <Section title="Outros projetos no trabalho" href="/projects?origem=empresas" linkLabel="ver todos">
          <div className="space-y-3">
            {workProjects.map((p) => (
              <ProjectRow key={p.id} project={p} />
            ))}
          </div>
        </Section>
      )}

      {/* 02 · Por conta própria */}
      <PartHeader
        id="produtos"
        n="02"
        eyebrow="Por conta própria"
        title="Produtos que eu construo"
        text="Fora do emprego, faço produto do começo ao fim: entendo o problema, desenho a tela, escrevo o código, coloco no ar e cuido de quem usa."
      />
      <div className="mt-8 space-y-6">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {ownProjects.length > 0 && (
        <div className="mt-10">
          <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">
            Freelas e outros projetos
          </p>
          <div className="mt-4 space-y-3">
            {ownProjects.map((p) => (
              <ProjectRow key={p.id} project={p} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-20 border-t border-zinc-800" />

      {/* Estudando agora */}
      <Section title="O que estou estudando" href="/estudos" linkLabel="ver o roteiro">
        <Link
          href="/estudos"
          className="block rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-colors hover:border-accent-500/40"
        >
          <p className="font-medium text-zinc-100">
            IA em produção com o Google Skills
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            10 semanas, de prompt e RAG até agentes, fine-tuning e LLMOps,
            terminando num copiloto de suporte para provedor de internet
            construído em público.
          </p>
          <div className="mt-4 flex items-center gap-3 text-xs text-zinc-500">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-accent-500"
                style={{ width: `${Math.round((study.done / study.total) * 100)}%` }}
              />
            </div>
            <span className="shrink-0 tabular-nums">
              {study.done === 0 ? "começa na" : "agora:"} semana {study.current.n}
            </span>
          </div>
        </Link>
      </Section>

      {/* Blog */}
      <Section title="Artigos e vídeos" href="/blog" linkLabel="ver todos">
        {posts.length === 0 ? (
          <p className="text-zinc-500">O primeiro post sai em breve.</p>
        ) : (
          <div className="space-y-2">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        )}
      </Section>

      {/* Experiência */}
      {experiences.length > 0 && (
        <Section title="Experiência" href="/about" linkLabel="mais sobre mim">
          <ol className="space-y-8 border-l border-zinc-800 pl-6">
            {experiences.map((e) => (
              <li key={e.id} className="relative">
                <span className="absolute -left-[1.85rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent-500 bg-zinc-950" />
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {e.period}
                </p>
                <p className="mt-1 font-semibold text-zinc-100">
                  {e.role} <span className="font-normal text-zinc-500">· {e.company}</span>
                </p>
                {e.description && (
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{e.description}</p>
                )}
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <PhotoGallery photos={HOME_DEERE} />
            <p className="mt-3 text-sm text-zinc-500">
              Na John Deere, no time de Indústria 4.0.{" "}
              <Link href="/about#fotos" className="text-zinc-400 underline-offset-4 hover:text-zinc-100 hover:underline">
                Mais fotos
              </Link>
            </p>
          </div>
        </Section>
      )}

      {/* Certificações */}
      <Section title="Certificações">
        <div className="grid gap-3 sm:grid-cols-3">
          {certifications.map((c) => (
            <a
              key={c.name}
              href={c.pdf}
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden rounded-xl border border-zinc-800 transition-colors hover:border-accent-500/40"
            >
              <div className="relative aspect-video bg-zinc-900">
                <Image
                  src={c.img}
                  alt={`Certificado ${c.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <p className="flex items-center gap-1 text-sm font-medium text-zinc-100">
                  {c.name}
                  <ArrowUpRight size={13} className="text-zinc-500 group-hover:text-accent-400" />
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">{c.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </Section>

      {/* Fora do trabalho */}
      <Section title="Fora do trabalho" href="/about#fotos" linkLabel="ver todas as fotos">
        <p className="-mt-1 mb-5 text-zinc-400">
          Jiu-jitsu, corrida e evento de tecnologia sempre que dá.
        </p>
        <PhotoGallery photos={HOME_LIFE} target={3} />
      </Section>

      {/* Recomendações */}
      <Section title="O que dizem sobre meu trabalho">
        <div className="space-y-6">
          {testimonials.map((t) => (
            <figure key={t.author} className="border-l-2 border-accent-500/50 pl-5">
              <blockquote className="leading-relaxed text-zinc-300">“{t.quote}”</blockquote>
              <figcaption className="mt-2 text-sm">
                <span className="font-medium text-zinc-100">{t.author}</span>
                <span className="text-zinc-500"> · {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </div>
  );
}

function SideLink({
  href,
  n,
  eyebrow,
  title,
  text,
}: {
  href: string;
  n: string;
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <a
      href={href}
      className="group block rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition-colors hover:border-accent-500/40"
    >
      <p className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-accent-400">
        <span>
          {n} · {eyebrow}
        </span>
        <ArrowRight size={14} className="rotate-90 text-zinc-500 transition-transform group-hover:translate-y-0.5" />
      </p>
      <p className="mt-2 font-semibold text-zinc-100">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{text}</p>
    </a>
  );
}

function PartHeader({
  id,
  n,
  eyebrow,
  title,
  text,
}: {
  id: string;
  n: string;
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <header id={id} className="mt-24 scroll-mt-24 border-t border-zinc-800 pt-10">
      <p className="text-xs font-medium uppercase tracking-wider text-accent-400">
        {n} · {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-zinc-400">{text}</p>
    </header>
  );
}

function Section({
  title,
  href,
  linkLabel,
  children,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {href && (
          <Link
            href={href}
            className="group inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-100"
          >
            {linkLabel}
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Avatar({ hasPhoto }: { hasPhoto: boolean }) {
  if (hasPhoto) {
    return (
      <Image
        src={PROFILE.photo}
        alt={PROFILE.name}
        width={112}
        height={112}
        priority
        className="h-24 w-24 shrink-0 rounded-full border border-zinc-800 object-cover sm:h-28 sm:w-28"
      />
    );
  }
  const initials = PROFILE.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-gradient-to-br from-accent-500/25 to-accent-500/5 text-2xl font-semibold text-accent-400 sm:h-28 sm:w-28">
      {initials}
    </div>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const tags = projectTags(project).slice(0, 5);
  const origin = originInfo(projectOrigin(project));
  return (
    <Link
      href={`/projects?origem=${origin.side === "empresa" ? "empresas" : "proprios"}#${project.id}`}
      className="block rounded-xl border border-zinc-800 p-5 transition-colors hover:border-accent-500/40"
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold text-zinc-100">{project.title}</p>
        <span className="shrink-0 text-xs tabular-nums text-zinc-500">{project.year}</span>
      </div>
      <p className="mt-1 text-sm text-zinc-500">
        <span className="text-zinc-300">{origin.label}</span> · {project.category}
      </p>
      {project.highlights.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
          {project.highlights.map((h) => (
            <p key={h.label} className="text-sm">
              <span className="font-semibold text-zinc-100">{h.value}</span>{" "}
              <span className="text-zinc-500">{h.label.toLowerCase()}</span>
            </p>
          ))}
        </div>
      )}
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="rounded-md bg-zinc-800/60 px-2 py-0.5 text-xs text-zinc-400">
              {t}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
