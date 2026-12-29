// Shows a recovery link when a project slug does not exist.
import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="project-detail">
      <Link className="detail-back" href="/?section=projects">← Back to Projects</Link>
      <h1>Project not found</h1>
    </div>
  );
}
