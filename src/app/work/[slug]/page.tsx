import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitFork } from "lucide-react";
import { Architecture } from "@/components/architecture";
import { ExternalLink, JsonLd, SectionLabel } from "@/components/shared";
import { ProjectVisual } from "@/components/visuals";
import { projectPath, projects, projectSource } from "@/content/projects";
import { profile } from "@/content/profile";
import { pageMetadata, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? pageMetadata(project.name + " — Aswin R", project.summary, projectPath(slug), slug) : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(item => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  const number = String(project.order).padStart(2, "0");
  const reviewed = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(project.verified));

  return (
    <main id="main" className="case-study" tabIndex={-1}>
      <JsonLd value={{ "@context": "https://schema.org", "@type": "SoftwareSourceCode", name: project.name, description: project.summary, codeRepository: project.repository, ...(siteUrl ? { url: new URL(projectPath(slug), siteUrl).href } : {}), dateModified: project.verified, contributor: { "@type": "Person", name: profile.shortName } }} />
      <header className="case-hero shell">
        <Link className="text-link case-back" href="/#work"><ArrowLeft size={16} aria-hidden="true" /> All work</Link>
        <div className="case-heading">
          <div className="case-title">
            <SectionLabel number={number}>Case study</SectionLabel>
            <h1>{project.name}<span className="period">.</span></h1>
            {project.sourceName && <p className="case-alias">{project.sourceName}</p>}
            <p className="case-summary">{project.summary}</p>
          </div>
          <dl className="case-facts">
            <div><dt>Focus</dt><dd>{project.category}</dd></div>
            <div><dt>Development status</dt><dd><span className="signal" /> {project.status}</dd></div>
            <div><dt>Source reviewed</dt><dd><time dateTime={project.verified}>{reviewed}</time></dd></div>
          </dl>
        </div>
        <div className="case-links">
          <ExternalLink href={project.repository} className="button button-primary"><GitFork size={17} aria-hidden="true" /> View repository</ExternalLink>
          {project.demo && <ExternalLink href={project.demo.url} className="button button-secondary">{project.demo.label}</ExternalLink>}
          {project.release && <ExternalLink href={project.release.url} className="button button-secondary">{project.release.label}</ExternalLink>}
        </div>
        <ProjectVisual project={project} priority />
      </header>

      <div className="case-content shell">
        <nav className="case-toc" aria-label="Case study sections">
          <a href="#overview">Overview</a><a href="#architecture">Architecture</a><a href="#implementation">Implementation</a>
          {project.screenshots && <a href="#screenshots">Screenshots</a>}
          <a href="#evidence">Evidence & limits</a><a href="#sources">Sources</a>
        </nav>
        <div className="case-article">
          <section id="overview" aria-labelledby="overview-title">
            <SectionLabel number="01">Overview</SectionLabel>
            <h2 id="overview-title">The problem<span className="period">.</span></h2>
            <p className="case-lead">{project.problem}</p>
            <dl className="overview-details">
              <div><dt>Who it serves</dt><dd>{project.audience}</dd></div>
              <div><dt>The approach</dt><dd>{project.solution}</dd></div>
              <div><dt>My verified contribution</dt><dd>{project.contribution}</dd></div>
              {project.collaborators && <div><dt>Team and collaborators</dt><dd>{project.collaborators}</dd></div>}
            </dl>
            <h3>Technology stack</h3>
            <ul className="stack" aria-label="Technology stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
          <section id="architecture" aria-labelledby="architecture-title">
            <SectionLabel number="02">Architecture</SectionLabel>
            <h2 id="architecture-title">How it works<span className="period">.</span></h2>
            <p className="case-helper">Select a step to see its responsibility.</p>
            <Architecture nodes={project.architecture} note={project.architectureNote} />
          </section>
          <section id="implementation" aria-labelledby="implementation-title">
            <SectionLabel number="03">Implementation</SectionLabel>
            <h2 id="implementation-title">What’s built<span className="period">.</span></h2>
            <ul className="features">{project.features.map(item => <li key={item}><span className="signal" />{item}</li>)}</ul>
            <h3>Engineering decisions</h3>
            <div className="decisions">{project.decisions.map(item => <div key={item.title}><h4>{item.title}</h4><p>{item.detail}</p></div>)}</div>
          </section>
          {project.screenshots && (
            <section id="screenshots" aria-labelledby="screenshots-title">
              <SectionLabel number="04">Demonstration</SectionLabel>
              <h2 id="screenshots-title">On device<span className="period">.</span></h2>
              <div className="case-gallery">{project.screenshots.map(item => <figure key={item.path}><a href={item.path} target="_blank" rel="noopener noreferrer"><Image src={item.path} alt={item.alt + " (opens full image in a new tab)"} width={item.width} height={item.height} sizes="(max-width: 680px) 45vw, 240px" /></a><figcaption>{item.caption}</figcaption></figure>)}</div>
              <p className="case-helper">ScreenSaathi on-device captures by the project contributors. <ExternalLink href={projectSource(project, "LICENSE")}>MIT license</ExternalLink></p>
            </section>
          )}
          <section id="evidence" aria-labelledby="evidence-title">
            <SectionLabel number={project.screenshots ? "05" : "04"}>Evidence & limits</SectionLabel>
            <h2 id="evidence-title">What the source supports<span className="period">.</span></h2>
            <p>{project.evidence}</p>
            <div className="limits"><h3>Security, reliability and known limits</h3><ul>{project.limitations.map(item => <li key={item}>{item}</li>)}</ul></div>
            <h3>What’s next</h3><p>{project.future}</p>
          </section>
          <section id="sources" aria-labelledby="sources-title">
            <SectionLabel number={project.screenshots ? "06" : "05"}>Source notes</SectionLabel>
            <h2 id="sources-title">Repository evidence<span className="period">.</span></h2>
            <ul className="sources">
              {project.sources.map(source => <li key={source.path}><ExternalLink href={projectSource(project, source.path)}>{source.label}</ExternalLink></li>)}
              <li><ExternalLink href={project.repository + "/commit/" + project.commit}>Reviewed commit <code>{project.commit.slice(0, 8)}</code></ExternalLink></li>
            </ul>
          </section>
        </div>
      </div>
      <div className="shell case-next">
        <Link href={projectPath(next.slug)}>
          <span><span className="eyebrow">Next project</span><strong>{next.name}</strong></span>
          <ArrowRight className="next-arrow" size={36} strokeWidth={1.5} aria-hidden="true" />
          <ArrowUpRight className="next-mobile-arrow" size={28} aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
