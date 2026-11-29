import type { MetadataRoute } from "next";
import { projects, projectPath } from "@/content/projects";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [
    { url: siteUrl + "/" },
    ...projects.map(project => ({ url: siteUrl + projectPath(project.slug), lastModified: project.verified })),
  ];
}
