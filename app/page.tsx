import HomeView from "@/components/HomeView";
import { originInfo, projectOrigin } from "@/lib/content-types";
import { getContent } from "@/lib/store";
import { getPostMetas } from "@/lib/posts";
import { PROFILE } from "@/lib/profile";
import { roadmapProgress } from "@/lib/roadmap";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();
  const side = (p: (typeof content.projects)[number]) => originInfo(projectOrigin(p)).side;
  // No trabalho: os destaques. Por conta própria: freelas e projetos pessoais do painel.
  const work = content.projects.filter((p) => p.featured && side(p) === "empresa").slice(0, 3);
  const own = content.projects.filter((p) => side(p) === "proprio");

  return (
    <HomeView
      hasPhoto={Boolean(PROFILE.photo)}
      workProjects={work}
      ownProjects={own}
      experiences={content.experiences}
      posts={getPostMetas().slice(0, 3)}
      study={roadmapProgress()}
    />
  );
}
