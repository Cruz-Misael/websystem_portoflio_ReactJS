import Image from "next/image";
import type { Photo } from "@/lib/photos";

// Galeria em linhas justificadas: cada linha junta fotos até a soma das proporções
// (largura/altura) chegar perto de `target`, e todas ficam com a mesma altura.
// Assim foto deitada e foto em pé convivem sem corte e sem buraco na grade.
export default function PhotoGallery({
  photos,
  target = 2.7,
  mobileTarget = 2.1,
}: {
  photos: Photo[];
  target?: number;
  mobileTarget?: number;
}) {
  return (
    <>
      <Rows photos={photos} target={mobileTarget} className="sm:hidden" />
      <Rows photos={photos} target={target} className="hidden sm:block" />
    </>
  );
}

const ratio = (p: Photo) => p.width / p.height;

function pack(photos: Photo[], target: number): Photo[][] {
  const rows: Photo[][] = [];
  let row: Photo[] = [];
  let sum = 0;
  for (const p of photos) {
    if (row.length > 0 && sum + ratio(p) > target + 0.01) {
      rows.push(row);
      row = [];
      sum = 0;
    }
    row.push(p);
    sum += ratio(p);
  }
  if (row.length) rows.push(row);
  return rows;
}

function Rows({ photos, target, className }: { photos: Photo[]; target: number; className: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {pack(photos, target).map((row, i) => {
        const sum = row.reduce((s, p) => s + ratio(p), 0);
        // Linha final curta não estica: completa com um espaço vazio.
        const spacer = sum < target * 0.6 ? target - sum : 0;
        return (
          <div key={i} className="flex items-start gap-3">
            {row.map((ph) => (
              <figure key={ph.src} className="min-w-0" style={{ flex: `${ratio(ph)} 1 0%` }}>
                <a
                  href={ph.src}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block overflow-hidden rounded-xl bg-zinc-900"
                  style={{ aspectRatio: `${ph.width} / ${ph.height}` }}
                >
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    fill
                    sizes={`(max-width: 640px) ${Math.round((ratio(ph) / Math.max(sum, target * 0.6)) * 100)}vw, ${Math.round((ratio(ph) / Math.max(sum, target * 0.6)) * 800)}px`}
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </a>
                <figcaption className="mt-2 text-xs leading-snug text-zinc-500">{ph.caption}</figcaption>
              </figure>
            ))}
            {spacer > 0 && <div aria-hidden style={{ flex: `${spacer} 1 0%` }} />}
          </div>
        );
      })}
    </div>
  );
}
