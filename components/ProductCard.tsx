import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { STATUS_LABEL, type Product } from "@/lib/products";

// Cartão de produto próprio. A cor da marca do produto aparece só no status
// e no filete do topo, para cada produto ter cara própria sem brigar com o site.
export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <article
      id={p.id}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40"
      style={{ borderTopColor: p.color, borderTopWidth: 3 }}
    >
      <a
        href={p.site ?? p.image.src}
        target="_blank"
        rel="noreferrer"
        className="group relative block aspect-[16/9] overflow-hidden bg-zinc-950"
      >
        <Image
          src={p.image.src}
          alt={p.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 720px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </a>

      <div className="p-5 md:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 className="text-xl font-semibold tracking-tight text-zinc-100">{p.name}</h3>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
            style={{ color: p.color, backgroundColor: `${p.color}1f` }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.color }} />
            {STATUS_LABEL[p.status]}
          </span>
          <span className="text-xs tabular-nums text-zinc-500">{p.year}</span>
        </div>
        <p className="mt-2 leading-relaxed text-zinc-300">{p.tagline}</p>
        <p className="mt-1 text-sm text-zinc-500">{p.statusNote}</p>

        <dl className="mt-5 space-y-3 text-sm leading-relaxed">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">O problema</dt>
            <dd className="mt-1 text-zinc-400">{p.problem}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">O que ele faz</dt>
            <dd className="mt-1">
              <ul className="space-y-1.5 text-zinc-400">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: p.color }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        {p.screens && p.screens.length > 0 && (
          <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-3">
            {p.screens.map((s) => (
              <a
                key={s.src}
                href={s.src}
                target="_blank"
                rel="noreferrer"
                className="relative block aspect-[390/844] overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 sm:rounded-xl"
              >
                <Image src={s.src} alt={s.alt} fill sizes="(max-width: 640px) 25vw, 170px" className="object-cover object-top" />
              </a>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((t) => (
            <span key={t} className="rounded-md bg-zinc-800/60 px-2 py-0.5 text-xs text-zinc-400">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
          {p.site && (
            <a
              href={p.site}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-zinc-100 hover:underline hover:underline-offset-4"
            >
              Ver o site <ArrowUpRight size={15} />
            </a>
          )}
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100"
            >
              <Github size={15} /> Código
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
