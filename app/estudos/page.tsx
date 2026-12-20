import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Circle, CircleDot, Play } from "lucide-react";
import {
  FINAL_PROJECT,
  HOURS_PER_WEEK,
  LADDER,
  PHASES,
  ROADMAP_START,
  roadmapProgress,
  skillsUrl,
  type Week,
} from "@/lib/roadmap";
import { formatPostDate } from "@/lib/format";
import { PROFILE } from "@/lib/profile";

export const metadata: Metadata = {
  title: `Estudos: IA em produção — ${PROFILE.name}`,
  description:
    "Meu roteiro de 10 semanas de IA em produção no Google Skills, com um projeto final construído em público.",
};

const KIND_LABEL = { selo: "Selo", labs: "Labs", trilha: "Trilha" } as const;

export default function EstudosPage() {
  const { total, done, current } = roadmapProgress();
  const pct = Math.round((done / total) * 100);

  return (
    <div className="mx-auto max-w-3xl px-6 pb-28 pt-32 md:pt-36">
      <p className="text-sm font-medium text-accent-400">Estudando em público</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
        IA em produção, em 10 semanas
      </h1>
      <p className="mt-4 leading-relaxed text-zinc-400">
        Trabalhar com IA em produção pede menos palpite sobre qual modelo é
        melhor e mais engenharia de sistemas. Este é o meu roteiro no{" "}
        <a
          href="https://www.skills.google"
          target="_blank"
          rel="noreferrer"
          className="text-accent-400 underline underline-offset-2"
        >
          Google Skills
        </a>
        , com {HOURS_PER_WEEK} por semana a partir de {formatPostDate(ROADMAP_START)}.
        Cada semana entrega uma peça de um projeto final, um post e um episódio
        do vlog.
      </p>

      {/* Progresso */}
      <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <div className="flex items-baseline justify-between gap-4 text-sm">
          <span className="text-zinc-400">
            {done === 0 ? "Começa na " : "Agora: "}
            <span className="font-medium text-zinc-100">
              semana {current.n} · {current.title}
            </span>
          </span>
          <span className="shrink-0 tabular-nums text-zinc-500">
            {done}/{total} semanas
          </span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full rounded-full bg-accent-500" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Escada */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">A regra que guia o plano</h2>
        <p className="mt-2 text-zinc-400">
          Só subir um degrau quando o anterior não resolve o problema.
        </p>
        <ol className="mt-5 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          {LADDER.map((l, i) => (
            <li key={l.step} className="flex gap-4 px-4 py-3 text-sm">
              <span className="w-5 shrink-0 tabular-nums text-zinc-500">{i + 1}</span>
              <span className="w-44 shrink-0 font-medium text-zinc-100">{l.step}</span>
              <span className="text-zinc-400">{l.when}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Fases e semanas */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">O roteiro</h2>
        <div className="mt-6 space-y-10">
          {PHASES.map((phase, pi) => (
            <div key={phase.id}>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Fase {pi + 1} · {phase.title}
              </p>
              <div className="mt-3 space-y-3">
                {phase.weeks.map((w) => (
                  <WeekCard key={w.n} week={w} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projeto final */}
      <section className="mt-16" id="projeto-final">
        <p className="text-sm font-medium text-accent-400">Projeto final</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">{FINAL_PROJECT.name}</h2>
        <p className="mt-3 leading-relaxed text-zinc-300">{FINAL_PROJECT.pitch}</p>
        <p className="mt-3 leading-relaxed text-zinc-400">{FINAL_PROJECT.why}</p>

        <h3 className="mt-8 font-semibold">Como as semanas montam o projeto</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-left text-zinc-500">
                <th className="py-2 pr-4 font-medium">Sem.</th>
                <th className="py-2 pr-4 font-medium">Módulo</th>
                <th className="py-2 font-medium">Camada</th>
              </tr>
            </thead>
            <tbody>
              {FINAL_PROJECT.modules.map((m) => (
                <tr key={m.name} className="border-b border-zinc-800/70">
                  <td className="py-2 pr-4 tabular-nums text-zinc-500">{m.week}</td>
                  <td className="py-2 pr-4 text-zinc-100">{m.name}</td>
                  <td className="py-2 text-zinc-400">{m.layer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-8 font-semibold">Critérios de pronto</h3>
        <p className="mt-1 text-sm text-zinc-500">
          Metas iniciais. Reviso na semana 7, quando houver medição de verdade.
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          {FINAL_PROJECT.doneCriteria.map((c) => (
            <li key={c} className="flex gap-2.5 text-zinc-300">
              <Check size={16} className="mt-0.5 shrink-0 text-accent-400" />
              {c}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-semibold">Stack</h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {FINAL_PROJECT.stack.map((s) => (
            <span
              key={s}
              className="rounded-md border border-zinc-800 px-2.5 py-1 text-xs text-zinc-400"
            >
              {s}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

function WeekCard({ week }: { week: Week }) {
  const Icon = week.status === "done" ? Check : week.status === "doing" ? CircleDot : Circle;
  const tone =
    week.status === "done"
      ? "text-accent-400"
      : week.status === "doing"
        ? "text-accent-400"
        : "text-zinc-600";

  return (
    <details
      className="group rounded-xl border border-zinc-800 bg-zinc-900 open:border-zinc-700"
      open={week.status === "doing"}
    >
      <summary className="flex cursor-pointer list-none items-start gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <Icon size={18} className={`mt-0.5 shrink-0 ${tone}`} />
        <div className="min-w-0 flex-1">
          <p className="text-xs tabular-nums text-zinc-500">Semana {week.n}</p>
          <p className="font-medium text-zinc-100">{week.title}</p>
        </div>
        <span className="mt-1 shrink-0 text-xs text-zinc-500 group-open:hidden">ver</span>
      </summary>

      <div className="space-y-4 border-t border-zinc-800 px-4 pb-4 pt-4 text-sm leading-relaxed">
        <p className="text-zinc-400">{week.focus}</p>

        {week.skills.length > 0 && (
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              No Google Skills
            </p>
            <ul className="mt-2 space-y-1.5">
              {week.skills.map((s) => (
                <li key={s.label}>
                  <a
                    href={skillsUrl(s.query)}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-center gap-2 text-zinc-200 hover:text-accent-400"
                  >
                    <span className="rounded border border-zinc-700 px-1.5 text-[10px] uppercase tracking-wide text-zinc-500">
                      {KIND_LABEL[s.kind]}
                    </span>
                    {s.label}
                    <ArrowUpRight size={13} className="text-zinc-500" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Field label="Meta prática">{week.goal}</Field>
        <Field label="Peça do projeto final">{week.deliverable}</Field>
        <Field label="Episódio do vlog">{week.episode}</Field>

        {(week.post || week.video) && (
          <div className="flex flex-wrap gap-3 pt-1">
            {week.post && (
              <Link href={`/blog/${week.post}`} className="text-accent-400 underline underline-offset-2">
                Ler o post
              </Link>
            )}
            {week.video && (
              <a
                href={week.video}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-accent-400 underline underline-offset-2"
              >
                <Play size={12} /> Ver o vídeo
              </a>
            )}
          </div>
        )}
      </div>
    </details>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">{label}</p>
      <p className="mt-1 text-zinc-300">{children}</p>
    </div>
  );
}
