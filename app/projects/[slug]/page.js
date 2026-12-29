// Displays the case study for a project from the shared project data.
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function Preview({ project, image }) {
  return (
    <div className="project-browser-frame detail-preview">
      <div className="project-browser-bar">
        <span className="project-browser-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>{project.name}</span>
      </div>
      <div className="project-overview-art">
        {image ? <img src={image} alt={`${project.name} screenshot`} /> : <span aria-hidden="true">{project.name.charAt(0)}</span>}
      </div>
    </div>
  );
}

export default function ProjectDetails({ params }) {
  const index = projects.findIndex((project) => project.slug === params.slug);
  if (index === -1) notFound();
  const project = projects[index];
  const sections = [
    ["The Problem", project.problem],
    ["What I Built", project.whatIBuilt],
    ["Challenges and How I Solved Them", project.challenges],
    ["Why This Tech Stack", project.whyTech],
  ];
  const screenshots = project.screenshots?.length ? project.screenshots : project.image ? [project.image] : [];

  return (
    <article className="project-detail">
      <Link className="detail-back" href="/?section=projects">← Back to Projects</Link>
      <header className="detail-heading">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </header>
      <Preview project={project} image={project.image || screenshots[0]} />
      {sections.map(([title, content]) => (
        <section className="detail-section" key={title}>
          <h2>{title}</h2>
          <p>{content || project.description}</p>
        </section>
      ))}
      <section className="detail-section">
        <h2>Screenshots</h2>
        {(screenshots.length ? screenshots : [null]).map((image, index) => <Preview key={image || index} project={project} image={image} />)}
      </section>
      <div className="detail-links">
        {project.link && <a href={project.link} target="_blank" rel="noreferrer">Live Website ↗</a>}
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
      </div>
    </article>
  );
}
