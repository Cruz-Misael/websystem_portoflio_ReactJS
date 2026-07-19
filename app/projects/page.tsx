import ProjectsView from "@/components/ProjectsView";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const content = await getContent();
  return <ProjectsView projects={content.projects} />;
}
