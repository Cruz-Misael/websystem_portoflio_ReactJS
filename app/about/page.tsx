import AboutView from "@/components/AboutView";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const content = await getContent();
  return <AboutView experiences={content.experiences} />;
}
