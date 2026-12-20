import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Markdown, { VideoEmbed } from "@/components/Markdown";
import { getAllPosts, getPost } from "@/lib/posts";
import { POST_CATEGORY_LABELS } from "@/lib/post-categories";
import { formatPostDate } from "@/lib/format";
import { toEmbedUrl } from "@/lib/content-types";
import { PROFILE } from "@/lib/profile";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} — ${PROFILE.name}`,
    description: post.description,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const i = all.findIndex((p) => p.slug === slug);
  const older = all[i + 1];
  const embed = toEmbedUrl(post.youtube);
  const toc = post.headings.filter((h) => h.level === 2);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-28 pt-28 md:pt-32">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-14">
        <article className="mx-auto w-full max-w-3xl">
          <nav className="text-sm text-zinc-500">
            <Link href="/blog" className="inline-flex items-center gap-1 hover:text-zinc-100">
              <ArrowLeft size={14} /> artigos
            </Link>
            <span className="px-1.5">/</span>
            <Link
              href={`/blog?categoria=${post.category}`}
              className="hover:text-zinc-100"
            >
              {POST_CATEGORY_LABELS[post.category].toLowerCase()}
            </Link>
          </nav>

          <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-[2.5rem]">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-4 text-lg leading-relaxed text-zinc-400">
              {post.description}
            </p>
          )}
          <p className="mt-4 text-sm text-zinc-500">
            {formatPostDate(post.date)} · {post.readingMinutes} min de leitura
          </p>

          {embed && <VideoEmbed src={embed} title={post.title} />}

          <div className="mt-10">
            <Markdown>{post.body}</Markdown>
          </div>

          {post.tags.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-1.5">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-zinc-800 px-2 py-0.5 text-xs text-zinc-500"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {older && (
            <Link
              href={`/blog/${older.slug}`}
              className="group mt-12 block rounded-xl border border-zinc-800 p-5 transition-colors hover:border-accent-500/40"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Próximo artigo
              </p>
              <p className="mt-1.5 flex items-center justify-between gap-3 font-semibold text-zinc-100">
                {older.title}
                <ArrowRight
                  size={16}
                  className="shrink-0 text-zinc-500 transition-transform group-hover:translate-x-1 group-hover:text-accent-400"
                />
              </p>
            </Link>
          )}
        </article>

        {toc.length > 1 && (
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Nesta página
              </p>
              <ul className="mt-3 space-y-2 border-l border-zinc-800 text-sm">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="-ml-px block border-l border-transparent pl-3 text-zinc-500 hover:border-accent-500 hover:text-zinc-100"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
