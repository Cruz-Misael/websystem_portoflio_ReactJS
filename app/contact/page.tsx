"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/lib/profile";

// Ajuste seus links aqui (ou peça para eu automatizar isso também).
const CONTACT = {
  email: PROFILE.email,
  linkedin: PROFILE.links.linkedin,
  github: PROFILE.links.github,
  whatsapp: "", // ex: https://wa.me/55DDDNUMERO
};

const ease = [0.16, 1, 0.3, 1] as const;

export default function ContactPage() {
  const channels = [
    {
      icon: Mail,
      label: "E-mail",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "in/misael-cruz",
      href: CONTACT.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "Repositórios & código",
      href: CONTACT.github,
    },
    ...(CONTACT.whatsapp
      ? [
          {
            icon: MessageCircle,
            label: "WhatsApp",
            value: "Falar agora",
            href: CONTACT.whatsapp,
          },
        ]
      : []),
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 accent-glow" />
      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 pb-32 pt-36 md:pt-48">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium text-accent-400">Contato</p>
          <h1 className="text-4xl font-semibold tracking-tight text-sheen md:text-5xl">
            Vamos conversar
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-zinc-400">
            Disponível para projetos de Business Intelligence, automação, IA e
            desenvolvimento de software. Escolha o melhor canal — respondo
            rápido.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {channels.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease }}
                whileHover={{ y: -4 }}
                className="card group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-accent-400">
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-zinc-100">{c.label}</p>
                  <p className="truncate text-sm text-zinc-500">{c.value}</p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-zinc-600 transition-colors duration-300 group-hover:text-accent-400"
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
