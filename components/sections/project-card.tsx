import { content as c, type Project } from "@/data/content";
import { Card, Tags, ExternalLink } from "@/components/ui/primitives";
import { ProjectWorkflow } from "@/components/ui/project-workflow";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Card className={`project ${project.featured ? "featured" : ""}`}>
      <div className="project-workflow-header">
        <span>
          {project.tags[0]} / {String(index + 1).padStart(2, "0")}
        </span>
        {project.featured && (
          <span className="workflow-featured">{c.ui.featured}</span>
        )}
      </div>
      <ProjectWorkflow workflow={project.workflow} title={project.title} />
      <div className="project-body">
        <Tags items={project.tags} />
        <h3>{project.title}</h3>
        {project.subtitle && (
          <span className="project-subtitle">{project.subtitle}</span>
        )}
        <p>{project.summary}</p>
        <div className="project-bottom">
          <strong>{project.result}</strong>
          <ExternalLink href={project.href}>{c.ui.github}</ExternalLink>
        </div>
      </div>
    </Card>
  );
}
