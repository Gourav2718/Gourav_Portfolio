// Displays experience entries on a Git commit timeline.
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section-shell content-section stage-content experience-stage">
      <h2>Experience</h2>
      <div className="experience-scroll">
        <div className="experience-timeline">
          {experiences.map((entry) => (
            <article className="experience-entry" key={entry.id}>
              <span className="experience-dot" aria-hidden="true" />
              <h3>{entry.company}</h3>
              {(entry.role || entry.date) && <p className="experience-meta">{[entry.role, entry.date].filter(Boolean).join(" · ")}</p>}
              <p className="experience-description">{entry.description}</p>
              {entry.tech?.length > 0 && <div className="experience-tags">{entry.tech.map((tag) => <span key={tag}>{tag}</span>)}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
