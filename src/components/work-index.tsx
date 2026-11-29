import Link from "next/link";
import { ArrowUpRight, GitFork } from "lucide-react";
import { projectPath, projects, type Project } from "@/content/projects";
import { ExternalLink, SectionLead } from "./shared";
import { ProjectVisual } from "./visuals";

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className={"project-entry " + (project.featured ? "project-featured" : "project-compact")}>
      <div className="project-info">
        <div className="work-meta"><span className="work-number">{String(project.order).padStart(2, "0")}</span><span>{project.category}</span></div>
        <h3><Link href={projectPath(project.slug)} prefetch={false}>{project.name}<ArrowUpRight size={24} strokeWidth={1.7} aria-hidden="true" /></Link></h3>
        {project.sourceName && <p className="project-alias">{project.sourceName}</p>}
        <p className="project-summary">{project.summary}</p>
        <p className="project-problem">{project.problem}</p>
        <ul className="stack" aria-label={project.name + " technology stack"}>{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="work-status"><span aria-hidden="true" />{project.status}</p>
        <div className="work-links">
          <Link href={projectPath(project.slug)} prefetch={false} className="text-link">Case study<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> for {project.name}</span></Link>
          <ExternalLink href={project.repository}><GitFork size={16} aria-hidden="true" /> GitHub<span className="sr-only"> repository for {project.name}</span></ExternalLink>
        </div>
      </div>
      <Link href={projectPath(project.slug)} prefetch={false} tabIndex={-1} aria-hidden="true" className="project-preview-link"><ProjectVisual project={project} /></Link>
    </article>
  );
}

export function WorkIndex() {
  return (
    <section className="section shell" id="work" aria-labelledby="work-title">
      <SectionLead number="02" label="Work" title={<span id="work-title">Selected work<span className="period">.</span></span>}>
        <p className="section-intro">Six projects across AI governance, developer tools, accessibility, and operations.</p>
      </SectionLead>
      <div className="project-list">
        {projects.map(project => <ProjectEntry key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
