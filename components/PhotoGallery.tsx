import Image from "next/image";
import type { Photo } from "@/lib/photos";

// Grade de fotos. Foto deitada ocupa duas colunas para não cortar as pessoas.
export default function PhotoGallery({
  photos,
  cols = 3,
  sizes = "(max-width: 640px) 50vw, 260px",
}: {
  photos: Photo[];
  cols?: 3 | 4;
  sizes?: string;
}) {
  const grid = cols === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3";
  return (
    <div className={`grid gap-3 ${grid}`}>
      {photos.map((ph) => {
        const wide = ph.width > ph.height;
        return (
          <figure key={ph.src} className={wide ? "col-span-2 flex flex-col" : ""}>
            <a
              href={ph.src}
              target="_blank"
              rel="noreferrer"
              className={`relative block overflow-hidden rounded-xl bg-zinc-900 ${
                wide ? "aspect-[3/2] sm:aspect-auto sm:flex-1" : "aspect-[3/4]"
              }`}
            >
              <Image
                src={ph.src}
                alt={ph.alt}
                fill
                sizes={wide ? "(max-width: 640px) 100vw, 520px" : sizes}
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </a>
            <figcaption className="mt-2 text-xs leading-snug text-zinc-500">{ph.caption}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
