import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { toEmbedUrl } from "@/lib/content-types";

/**
 * Corpo de post em Markdown (GFM: tabelas, listas de tarefa, riscado).
 * HTML cru no Markdown é ignorado de propósito.
 * Extras:
 *  - Um link de YouTube/Vimeo sozinho num parágrafo vira player embutido.
 *  - Citação (> texto) aparece como caixa de destaque (ver .post-body no CSS).
 */
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="post-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          p({ node, children: kids }) {
            const only = node?.children?.length === 1 ? node.children[0] : null;
            if (only && only.type === "element" && only.tagName === "a") {
              const href = String(only.properties?.href ?? "");
              const embed = toEmbedUrl(href);
              if (embed) return <VideoEmbed src={embed} />;
            }
            return <p>{kids}</p>;
          },
          a({ href, children: kids }) {
            const external = href?.startsWith("http");
            return (
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
              >
                {kids}
              </a>
            );
          },
          table({ children: kids }) {
            return (
              <div className="table-wrap">
                <table>{kids}</table>
              </div>
            );
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

export function VideoEmbed({ src, title }: { src: string; title?: string }) {
  return (
    <div className="my-8 aspect-video overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
      <iframe
        src={src}
        title={title ?? "Vídeo"}
        className="h-full w-full"
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
