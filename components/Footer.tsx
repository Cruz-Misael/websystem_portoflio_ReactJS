import Link from "next/link";
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/profile";

const socials = [
  { icon: Mail, href: `mailto:${PROFILE.email}`, label: "E-mail" },
  {
    icon: Linkedin,
    href: PROFILE.links.linkedin,
    label: "LinkedIn",
  },
  { icon: Github, href: PROFILE.links.github, label: "GitHub" },
];

const nav = [
  { href: "/", label: "Início" },
  { href: "/projects", label: "Projetos" },
  { href: "/blog", label: "Blog" },
  { href: "/estudos", label: "Estudos" },
  { href: "/about", label: "Sobre" },
  { href: "/contact", label: "Contato" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-zinc-800/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-base font-semibold tracking-tight">
              Misael Cruz<span className="text-accent-400">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              Analista de BI e desenvolvedor. Escrevo e gravo sobre os projetos
              que construo com dados, automação e IA.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Navegação
              </p>
              <ul className="space-y-2">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className="text-sm text-zinc-400 transition-colors duration-300 hover:text-zinc-100"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Contato
              </p>
              <ul className="space-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors duration-300 hover:text-zinc-100"
                    >
                      {s.label}
                      <ArrowUpRight
                        size={13}
                        className="text-zinc-600 transition-colors group-hover:text-accent-400"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-zinc-800/60 pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-zinc-600">
            © {year} Misael Cruz · Engineering Data into Value
          </p>
          <div className="flex gap-2">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="rounded-lg border border-zinc-800 p-2 text-zinc-500 transition-all duration-300 hover:border-accent-500/40 hover:text-zinc-100"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
