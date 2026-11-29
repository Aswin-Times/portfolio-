import { projectPath, projects } from "./projects";

export const workShortcuts = projects.map(project => ({
  label: project.name,
  hint: project.sourceName ?? "Case study",
  href: projectPath(project.slug),
}));
