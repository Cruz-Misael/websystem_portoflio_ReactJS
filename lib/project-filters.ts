import type { ProjectOrigin } from "@/lib/content-types";

// Filtro da página de Projetos, lido do endereço (?origem=).
export type Filter = "todos" | "proprios" | "empresas" | ProjectOrigin;

export const FILTERS: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "proprios", label: "Por conta própria" },
  { id: "empresas", label: "No trabalho" },
  { id: "sebratel", label: "Sebratel" },
  { id: "john-deere", label: "John Deere" },
];

export function parseFilter(v?: string | null): Filter {
  return FILTERS.some((f) => f.id === v) ? (v as Filter) : "todos";
}
