import HomeView from "@/components/HomeView";
import { getContent } from "@/lib/store";
import { getPostMetas } from "@/lib/posts";
import { PROFILE } from "@/lib/profile";
import { roadmapProgress } from "@/lib/roadmap";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();
  const featured = content.projects.filter((p) => p.featured).slice(0, 3);

  return (
    <HomeView
      hasPhoto={Boolean(PROFILE.photo)}
      projects={featured}
      experiences={content.experiences}
      posts={getPostMetas().slice(0, 3)}
      study={roadmapProgress()}
    />
  );
}
