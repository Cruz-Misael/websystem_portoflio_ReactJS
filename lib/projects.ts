import fs from "fs";
import path from "path";
import matter from "gray-matter";

const PROJECTS_PATH = path.join(process.cwd(), "content/projects");

export function getProjectBySlug(slug: string) {
  if (!slug) {
    throw new Error("Slug inválido");
  }

  const fullPath = path.join(PROJECTS_PATH, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Projeto não encontrado: ${slug}`);
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return { frontmatter: data, content };
}
