import { ArrowDown, Repeat2 } from "lucide-react";
import Image from "next/image";
import { ExternalLink } from "@/components/ui/primitives";
import { content, type Workflow } from "@/data/content";

export function ProjectWorkflow({
  workflow,
  title,
}: {
  workflow: Workflow;
  title: string;
}) {
  if (workflow.image) {
    return (
      <figure
        className="workflow workflow-image"
        aria-label={`${title} workflow`}
      >
        <figcaption>
          <span>{content.ui.workflow}</span>
          <ExternalLink href={workflow.image.originalSrc ?? workflow.image.src}>
            {content.ui.openWorkflow}
          </ExternalLink>
        </figcaption>
        <Image
          src={workflow.image.src}
          alt={`${title}: ${workflow.steps.map((step) => step.title).join(" → ")}`}
          width={workflow.image.width}
          height={workflow.image.height}
          sizes="(max-width: 900px) 100vw, 1100px"
          loading="lazy"
        />
        <ol className="sr-only">
          {workflow.steps.map((step) => (
            <li key={step.title}>
              {step.title}: {step.detail}
            </li>
          ))}
        </ol>
        {workflow.loopLabel && <p className="sr-only">{workflow.loopLabel}</p>}
      </figure>
    );
  }
  return (
    <figure className="workflow" aria-label={`${title} workflow`}>
      <figcaption>{content.ui.workflow}</figcaption>
      <ol className="workflow-steps">
        {workflow.steps.map((step, index) => (
          <li className="workflow-step" key={step.title}>
            <span className="workflow-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="workflow-node">
              <strong>{step.title}</strong>
              <span>{step.detail}</span>
            </div>
            {index < workflow.steps.length - 1 && (
              <ArrowDown
                className="workflow-arrow"
                size={17}
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>
      {workflow.loopLabel && (
        <p className="workflow-loop">
          <Repeat2 size={18} aria-hidden="true" />
          {workflow.loopLabel}
        </p>
      )}
    </figure>
  );
}
