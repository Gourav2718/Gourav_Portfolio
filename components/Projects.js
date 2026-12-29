// Displays the read-only zigzag project showcase from data/projects.js.
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";

function projectHost(project) {
  const address = project.link || project.github;
  if (!address) return "Project overview";
  try {
    return new URL(address).hostname.replace(/^www\./, "");
  } catch {
    return address;
  }
}

export default function Projects() {
  const [visibleIds, setVisibleIds] = useState(() => new Set([projects[0]?.id]));
  const scrollRef = useRef(null);

  useEffect(() => {
    const resetProjects = () => scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.addEventListener("portfolio-projects-to-start", resetProjects);
    return () => window.removeEventListener("portfolio-projects-to-start", resetProjects);
  }, []);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const seen = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target.dataset.projectId);
      if (seen.length) setVisibleIds((current) => new Set([...current, ...seen]));
    }, { root, threshold: 0.28 });
    root.querySelectorAll(".project-row").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section-shell content-section bento-section stage-content projects-stage" data-word="WORK">
      <div className="section-main projects-main">
        <div className="projects-heading">
          <div>
            <h2 className="section-title">Things I&apos;ve <span>built.</span></h2>
            <p className="section-lead">A few projects from my learning journey.</p>
          </div>
          <span className="project-count">{String(projects.length).padStart(2, "0")} projects</span>
        </div>

        <div className="projects-scroll" ref={scrollRef} aria-label="Projects. Scroll to view each project">
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");
            const target = project.link || project.github;
            const rowClass = `project-row${index % 2 ? " is-reversed" : ""}${visibleIds.has(project.id) ? " is-in-view" : ""}`;
            const overview = (
              <div className="project-browser-frame">
                <div className="project-browser-bar">
                  <span className="project-browser-dots" aria-hidden="true"><i /><i /><i /></span>
                  <span>{projectHost(project)}</span>
                </div>
                <div className="project-overview-art">
                  {project.image ? <img src={project.image} alt={`${project.name} project preview`} loading="lazy" /> : <span aria-hidden="true">{project.name.trim().charAt(0).toUpperCase()}</span>}
                  {target && <span className="project-view-overlay">{project.link ? "View Live" : "View GitHub"} ↗</span>}
                </div>
              </div>
            );

            return (
              <article className={rowClass} key={project.id} data-project-id={project.id}>
                <div className="project-copy">
                  <span className="project-row-number">{number}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.tech?.length > 0 && <div className="project-row-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>}
                  <div className="project-row-links">
                    {project.link && <a href={project.link} target="_blank" rel="noreferrer">Live Website <span aria-hidden="true">↗</span></a>}
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
                    <Link className="project-details-link" href={`/projects/${project.slug}`} onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      window.history.replaceState(window.history.state, "", "/?section=projects");
                    }}>Details <span aria-hidden="true">→</span></Link>
                  </div>
                </div>
                {target ? <a className="project-overview-link" href={target} target="_blank" rel="noreferrer" aria-label={`${project.link ? "View live website" : "View GitHub repository"} for ${project.name}`}>{overview}</a> : <div className="project-overview-link is-unavailable">{overview}</div>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
