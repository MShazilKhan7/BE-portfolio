import { BookOpen, Network } from "lucide-react";
import { content } from "@/data/content";
import { ProjectWorkflow } from "@/components/ui/project-workflow";
import {
  Card,
  ExternalLink,
  SectionHeading,
  Tags,
} from "@/components/ui/primitives";

export function Research() {
  return (
    <section id="research" className="section">
      <SectionHeading
        number="03"
        eyebrow={content.ui.researchEyebrow}
        title={content.labels.research}
        description={content.ui.researchDescription}
      />
      <div className="research-grid">
        {content.research.map((item) => (
          <Card
            key={item.title}
            className={`research-card ${item.isPlaceholder ? "research-placeholder" : ""}`}
          >
            <div className="research-topline">
              {item.kind === "Research paper" ? (
                <BookOpen size={25} strokeWidth={1.4} aria-hidden="true" />
              ) : (
                <Network size={27} strokeWidth={1.4} aria-hidden="true" />
              )}
              <span className="eyebrow">
                {item.isPlaceholder
                  ? content.ui.researchPlaceholder
                  : item.kind}
              </span>
            </div>
            <h3>{item.title}</h3>
            {item.workflow && (
              <ProjectWorkflow workflow={item.workflow} title={item.title} />
            )}
            {item.authors && <p className="research-authors">{item.authors}</p>}
            {(item.venue || item.year) && (
              <p className="research-meta">
                {[item.venue, item.year].filter(Boolean).join(" · ")}
              </p>
            )}
            <p className="research-summary">{item.summary}</p>
            {item.tags.length > 0 && <Tags items={item.tags} />}
            {(item.paperUrl || item.codeUrl) && (
              <div className="research-links">
                {item.paperUrl && (
                  <ExternalLink href={item.paperUrl}>
                    {content.ui.readPaper}
                  </ExternalLink>
                )}
                {item.codeUrl && (
                  <ExternalLink href={item.codeUrl}>
                    {content.ui.researchCode}
                  </ExternalLink>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
