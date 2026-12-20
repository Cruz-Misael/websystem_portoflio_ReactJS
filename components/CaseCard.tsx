import Image from "next/image";
import Link from "next/link";
import type { Case } from "@/lib/cases";

/** Caso real: print(s) da aplicação + problema, o que foi feito e resultado. */
export default function CaseCard({ item }: { item: Case }) {
  const pair = item.images.length > 1;
  return (
    <article className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
      {item.images.length > 0 && (
        <div className={`grid gap-px bg-zinc-800 ${pair ? "sm:grid-cols-2" : ""}`}>
          {item.images.map((img) => (
            <a
              key={img.src}
              href={img.src}
              target="_blank"
              rel="noreferrer"
              className="group relative block bg-zinc-950"
              title="Abrir a imagem inteira"
            >
              {pair ? (
                // Par antes/depois: mesmo recorte nos dois lados.
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                // Imagem única: proporção original, sem cortar nem esticar.
                <div className="max-h-[420px] overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="h-auto w-full"
                  />
                </div>
              )}
              {img.caption && (
                <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-medium text-white">
                  {img.caption}
                </span>
              )}
            </a>
          ))}
        </div>
      )}

      <div className="p-5 md:p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-accent-400">{item.area}</p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight text-zinc-100">
          {item.title}
        </h3>

        <dl className="mt-4 space-y-3 text-sm leading-relaxed">
          <Row label="Problema">{item.problem}</Row>
          <Row label="O que fiz">{item.action}</Row>
          <Row label="Resultado">{item.result}</Row>
        </dl>

        {(item.metric || item.post) && (
          <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-zinc-800 pt-4">
            {item.metric && (
              <p>
                <span className="text-xl font-semibold tracking-tight text-zinc-100">
                  {item.metric.value}
                </span>{" "}
                <span className="text-sm text-zinc-500">{item.metric.label}</span>
              </p>
            )}
            {item.post && (
              <Link href={`/blog/${item.post}`} className="text-sm text-accent-400 underline underline-offset-2">
                Ler o caso completo
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[88px_1fr] sm:gap-3">
      <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500 sm:pt-0.5">{label}</dt>
      <dd className="text-zinc-300">{children}</dd>
    </div>
  );
}
