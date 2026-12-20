import type { Metadata } from "next";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getPostMetas } from "@/lib/posts";
import { POST_CATEGORY_LABELS, type PostCategory } from "@/lib/post-categories";
import { PROFILE } from "@/lib/profile";

export const metadata: Metadata = {
  title: `Blog — ${PROFILE.name}`,
  description:
    "Bastidores dos projetos que eu construo, por escrito e em vídeo: dados, automação e IA em produção.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const all = getPostMetas();
  const active =
    categoria && categoria in POST_CATEGORY_LABELS
      ? (categoria as PostCategory)
      : null;
  const posts = active ? all.filter((p) => p.category === active) : all;

  // Só mostra no filtro as categorias que têm post.
  const used = (Object.keys(POST_CATEGORY_LABELS) as PostCategory[]).filter(
    (c) => all.some((p) => p.category === c),
  );

  return (
    <section className="mx-auto max-w-3xl px-6 pb-28 pt-32 md:pt-36">
      <p className="text-sm font-medium text-accent-400">Blog & vlog</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
        Artigos e vídeos
      </h1>
      <p className="mt-3 max-w-xl leading-relaxed text-zinc-400">
        Bastidores dos projetos que eu construo: o problema, as decisões e o
        que deu errado no caminho. Os posts com vídeo têm o episódio do vlog no
        topo.
      </p>

      {used.length > 1 && (
        <nav className="mt-8 flex flex-wrap gap-2 text-sm" aria-label="Categorias">
          <FilterLink href="/blog" active={!active}>
            Todos
          </FilterLink>
          {used.map((c) => (
            <FilterLink key={c} href={`/blog?categoria=${c}`} active={active === c}>
              {POST_CATEGORY_LABELS[c]}
            </FilterLink>
          ))}
        </nav>
      )}

      <div className="mt-8 space-y-2">
        {posts.length === 0 ? (
          <p className="text-zinc-500">Nenhum post nesta categoria ainda.</p>
        ) : (
          posts.map((p) => <PostCard key={p.slug} post={p} />)
        )}
      </div>
    </section>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-md border px-3 py-1.5 transition-colors ${
        active
          ? "border-accent-500/50 bg-accent-500/10 text-zinc-100"
          : "border-zinc-800 text-zinc-400 hover:text-zinc-100"
      }`}
    >
      {children}
    </Link>
  );
}
