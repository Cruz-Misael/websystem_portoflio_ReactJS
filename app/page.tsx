import HomeView from "@/components/HomeView";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();
  const featured = content.projects.filter((p) => p.featured).slice(0, 3);
  return <HomeView featuredProjects={featured} />;
}
