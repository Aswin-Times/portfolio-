import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, GitFork } from "lucide-react";
import { profile, principles } from "@/content/profile";
import { homeTitle, pageMetadata, siteUrl } from "@/lib/seo";
import { CopyEmail } from "@/components/contact-actions";
import { DownMarker, ExternalLink, JsonLd, SectionLabel, SectionLead } from "@/components/shared";
import { HeroBlueprint } from "@/components/visuals";
import { WorkIndex } from "@/components/work-index";

export const metadata = pageMetadata(homeTitle, profile.description, "/", "home");

const heroMeta = [
  ["Based in", profile.location],
  ["Focus", profile.focus],
  ["Education", profile.degree],
];

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="brand-intro" aria-hidden="true">
        <Image className="brand-intro-mark" src="/mark.svg" alt="" width={39} height={39} priority />
      </div>
      <JsonLd value={{
        "@context": "https://schema.org", "@type": "Person", name: profile.shortName, description: profile.introduction,
        ...(siteUrl ? { url: siteUrl } : {}), sameAs: [profile.github, profile.linkedin].filter(Boolean),
        homeLocation: { "@type": "Place", name: profile.location },
        affiliation: { "@type": "CollegeOrUniversity", name: profile.institution },
      }} />
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="eyebrow hero-kicker"><span className="signal" /> Engineering portfolio</p>
            <h1 id="hero-title">{profile.name}<span className="period">.</span></h1>
            <p className="hero-identity">{profile.identity}</p>
            <p className="hero-tagline">{profile.tagline}</p>
            <div className="hero-actions">
              <a href="#work" className="button button-primary">Explore my work<ArrowDown size={17} aria-hidden="true" /></a>
              <a href="#contact" className="button button-secondary">Get in touch<ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="hero-social">
              <ExternalLink href={profile.github}><GitFork size={16} aria-hidden="true" /> GitHub</ExternalLink>
              {profile.linkedin && <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>}
              {profile.resume && <a href={profile.resume} download className="text-link">Resume<ArrowDown size={16} aria-hidden="true" /></a>}
            </div>
          </div>
          <HeroBlueprint />
        </div>
        <dl className="hero-meta">
          {heroMeta.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
          {profile.availability && <div><dt>Availability</dt><dd>{profile.availability}</dd></div>}
        </dl>
      </section>

      <section id="about" className="section shell about" aria-labelledby="about-title">
        <SectionLead number="01" label="About" title={<span id="about-title">Curiosity, put to work<span className="period">.</span></span>} />
        <div className={"about-body" + (profile.portrait ? " with-portrait" : "")}>
          <div className="about-copy"><p className="about-intro">{profile.introduction}</p>{profile.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          {profile.portrait && <Image src={profile.portrait} alt={"Portrait of " + profile.shortName} width={420} height={520} sizes="(max-width: 700px) 100vw, 420px" />}
          <dl className="about-facts">
            <div><dt>Education</dt><dd>{profile.institution}</dd></div>
            <div><dt>Community</dt><dd>{profile.community}</dd></div>
            <div><dt>Location</dt><dd>{profile.region}</dd></div>
          </dl>
        </div>
      </section>

      <WorkIndex />

      <section id="how-i-build" className="philosophy" aria-labelledby="philosophy-title">
        <div className="shell section">
          <SectionLead number="03" label="How I Build" title={<span id="philosophy-title">Ideas are easy. Building something useful is the challenge<span className="period">.</span></span>} />
          <ol className="principles">
            {principles.map((item, index) => <li key={item.title}><span className="eyebrow principle-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p><DownMarker /></li>)}
          </ol>
        </div>
      </section>

      <section id="toolkit" className="section shell" aria-labelledby="toolkit-title">
        <SectionLead number="04" label="Toolkit" title={<span id="toolkit-title">Tools in the work<span className="period">.</span></span>}>
          <p className="section-intro">Languages, frameworks, and methods used across the six projects.</p>
        </SectionLead>
        <div className="toolkit">
          {profile.toolkit.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
        </div>
      </section>

      <section id="journey" className="section shell" aria-labelledby="journey-title">
        <SectionLead number="05" label="Journey" title={<span id="journey-title">Building with others<span className="period">.</span></span>} />
        <ol className="journey">
          {profile.achievements.map(item => <li key={item.title}><span className="eyebrow">{item.date}</span><div><h3>{item.title}</h3><p>{item.venue}</p></div><p className="journey-detail">{item.detail}</p></li>)}
        </ol>
        {!!profile.certifications.length && <div className="certifications"><h3>Certifications</h3><ul>{profile.certifications.map(item => <li key={item.url}><ExternalLink href={item.url}>{item.title}</ExternalLink> · {item.issuer}</li>)}</ul></div>}
      </section>

      <section id="exploring" className="section shell exploring" aria-labelledby="exploring-title">
        <SectionLead number="06" label="Learning" title={<span id="exploring-title">Currently exploring<span className="period">.</span></span>} />
        <ul>{profile.exploring.map(item => <li key={item}><span className="signal" />{item}</li>)}</ul>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="section shell">
          <SectionLabel number="07">Contact</SectionLabel>
          <div className="contact-main">
            <div>
              <h2 id="contact-title">Have something<br className="contact-break" /> worth building<span className="period">?</span></h2>
              <p>I’m interested in meaningful projects, software engineering opportunities, and conversations with people who enjoy building things.</p>
              {(profile.email || profile.linkedin || profile.resume) && (
                <div className="contact-links">
                  {profile.linkedin && <ExternalLink className="button button-primary" href={profile.linkedin}>Connect on LinkedIn</ExternalLink>}
                  {profile.email && <><a className={profile.linkedin ? "button button-secondary" : "button button-primary"} href={"mailto:" + profile.email}>{profile.email}<ArrowRight size={17} /></a><CopyEmail address={profile.email} /></>}
                  {profile.resume && <a className="button button-secondary" href={profile.resume} download>Download resume<ArrowDown size={17} /></a>}
                </div>
              )}
            </div>
            <details className="developer-note">
              <summary aria-label="Open developer note"><Code2 size={21} aria-hidden="true" /></summary>
              <p>One more thing. Leave the code easier to read than you found it.</p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
