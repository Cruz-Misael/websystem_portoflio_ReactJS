import Link from "next/link";
import { Play } from "lucide-react";
import { toVideoThumb } from "@/lib/content-types";
import { formatPostDate } from "@/lib/format";
import type { PostMeta } from "@/lib/posts";
import { POST_CATEGORY_LABELS } from "@/lib/post-categories";

/** Linha de post: miniatura (vídeo, capa ou bloco com a categoria) + texto. */
export default function PostCard({ post }: { post: PostMeta }) {
  const thumb = toVideoThumb(post.youtube) ?? post.cover;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group -mx-3 grid gap-4 rounded-xl p-3 transition-colors hover:bg-zinc-900 sm:grid-cols-[180px_1fr] sm:gap-5"
    >
      <div
        className={`relative aspect-video overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 ${thumb ? "" : "hidden sm:block"}`}
      >
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-end bg-gradient-to-br from-accent-500/15 to-transparent p-3">
            <span className="text-xs font-medium text-accent-400">
              {POST_CATEGORY_LABELS[post.category]}
            </span>
          </div>
        )}
        {post.youtube && (
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-black/75 px-1.5 py-0.5 text-[11px] font-medium text-white">
            <Play size={10} fill="currentColor" /> vídeo
          </span>
        )}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-zinc-500">
          {formatPostDate(post.date)} · {POST_CATEGORY_LABELS[post.category]} ·{" "}
          {post.readingMinutes} min
        </p>
        <h3 className="mt-1 font-semibold leading-snug tracking-tight text-zinc-100 group-hover:text-accent-400">
          {post.title}
        </h3>
        {post.description && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-400">
            {post.description}
          </p>
        )}
      </div>
    </Link>
  );
}
