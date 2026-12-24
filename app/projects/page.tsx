import ProjectsView from "@/components/ProjectsView";
import { parseFilter } from "@/lib/project-filters";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ origem?: string }>;
}) {
  const [content, sp] = await Promise.all([getContent(), searchParams]);
  return <ProjectsView projects={content.projects} initialFilter={parseFilter(sp.origem)} />;
}
