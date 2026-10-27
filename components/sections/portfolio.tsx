import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  GraduationCap,
  ArrowUpRight,
  Award,
  BookOpen,
} from "lucide-react";
import { content as c } from "@/data/content";
import {
  Button,
  Card,
  Tags,
  SectionHeading,
  ExternalLink,
} from "@/components/ui/primitives";
import { ProjectCard } from "./project-card";
import { CopyEmail } from "@/components/ui/copy-email";
import { OrganizationLogo } from "@/components/ui/organization-logo";
export function Hero() {
  return (
    <section
      className={`hero ${c.headshot ? "with-headshot" : ""}`}
      aria-labelledby="hero-name"
    >
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="status-dot" />
          {c.ui.heroEyebrow}
        </p>
        <h1 id="hero-name">
          {c.name.split(" ")[0]}{" "}
          <span>{c.name.split(" ").slice(1).join(" ")}.</span>
        </h1>
        <p className="hero-headline">{c.headline}</p>
        <p className="hero-intro">{c.heroIntro}</p>
        <div className="hero-buttons">
          <Button href="#projects">
            {c.ui.viewProjects} <ArrowDown size={17} />
          </Button>
          <Button href="#contact" secondary>
            {c.ui.getInTouch} <ArrowUpRight size={17} />
          </Button>
          {c.cvUrl && (
            <ExternalLink href={c.cvUrl}>{c.ui.downloadCv}</ExternalLink>
          )}
        </div>
        <div className="socials">
          <a href={`mailto:${c.contact.email}`} aria-label="Email Fatima">
            <Mail size={19} />
          </a>
          <ExternalLink href={c.contact.linkedin}>
            <Linkedin size={18} />
            <span className="sr-only">LinkedIn</span>
          </ExternalLink>
          <ExternalLink href={c.contact.github}>
            <Github size={19} />
            <span className="sr-only">GitHub</span>
          </ExternalLink>
          <span className="social-line" />
          <span>{c.ui.heroTagline}</span>
        </div>
      </div>
      {c.headshot && (
        <Image
          className="headshot"
          src={c.headshot}
          alt={c.headshotAlt}
          width={360}
          height={440}
          priority
        />
      )}
      <div className="current-role">
        <span className="status-dot" />
        <p>{c.status}</p>
        <a href="#experience" aria-label="Explore research experience">
          <ArrowRight size={20} />
        </a>
      </div>
      <div className="hero-bottom">
        <span>{c.ui.heroFootnote}</span>
        <a href="#about">
          {c.ui.scroll} <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}
export function About() {
  return (
    <section id="about" className="section about">
      <SectionHeading
        number="01"
        eyebrow={c.ui.aboutEyebrow}
        title={c.labels.about}
      />
      <div className="about-grid">
        <div className="bio">
          {c.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="focus-label">{c.ui.focus}</div>
          <Tags items={c.focus} />
        </div>
        <Card className="education">
          <GraduationCap size={28} strokeWidth={1.5} />
          <span className="eyebrow">{c.ui.education}</span>
          <h3>{c.education.degree}</h3>
          <p>{c.education.institution}</p>
          <div className="education-meta">
            <span>{c.education.dates}</span>
            <strong>
              {c.ui.cgpa} {c.education.grade}
            </strong>
          </div>
          <div className="coursework">
            <span>{c.ui.coursework}</span>
            <p>{c.education.coursework.join(" · ")}</p>
          </div>
        </Card>
      </div>
    </section>
  );
}
export function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading
        number="02"
        eyebrow={c.ui.projectsEyebrow}
        title={c.labels.projects}
        description={c.ui.projectsDescription}
      />
      <div className="project-grid">
        {c.projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        number="04"
        eyebrow={c.ui.experienceEyebrow}
        title={c.labels.experience}
      />
      <div className="timeline">
        {c.experience.map((e) => (
          <article className="timeline-item" key={e.title}>
            <div className="timeline-date">
              <span className="timeline-dot" />
              {e.dates}
            </div>
            <div className="timeline-body">
              <div className="experience-heading">
                {e.logo && <OrganizationLogo logo={e.logo} />}
                <div>
                  <h3>{e.title}</h3>
                  <p className="organization">{e.organization}</p>
                </div>
              </div>
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {"href" in e && e.href && (
                <ExternalLink href={e.href}>
                  {c.ui.selectionLetter}
                </ExternalLink>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Achievements() {
  return (
    <section id="achievements" className="section">
      <SectionHeading
        number="05"
        eyebrow={c.ui.achievementsEyebrow}
        title={c.labels.achievements}
      />
      <div className="recognition-grid">
        {c.achievements.map((a, i) => (
          <Card key={a.title} className="recognition">
            <div className="award-icon">
              <Award size={24} strokeWidth={1.4} />
              <span>0{i + 1}</span>
            </div>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            {"href" in a && a.href && (
              <ExternalLink href={a.href}>{c.ui.certificate}</ExternalLink>
            )}
            {"image" in a && a.image && (
              <ExternalLink href={a.image}>{c.ui.photo}</ExternalLink>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
export function Certificates() {
  return (
    <section id="certificates" className="section">
      <SectionHeading
        number="06"
        eyebrow={c.ui.certificatesEyebrow}
        title={c.labels.certificates}
      />
      <div className="certificate-list">
        {c.certificates.map((a) => (
          <article className="certificate" key={a.title}>
            <BookOpen size={21} strokeWidth={1.4} />
            <div>
              <h3>{a.title}</h3>
              <p>{a.detail}</p>
            </div>
            <ExternalLink href={a.href}>
              {c.ui.verify}
              <span className="sr-only"> {a.title}</span>
            </ExternalLink>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        number="07"
        eyebrow={c.ui.skillsEyebrow}
        title={c.labels.skills}
      />
      <div className="skills-grid">
        {c.skills.map((s, i) => (
          <div className="skill-group" key={s.title}>
            <span className="skill-number">0{i + 1}</span>
            <h3>{s.title}</h3>
            <Tags items={s.items} />
          </div>
        ))}
      </div>
    </section>
  );
}
export function Teaching() {
  return (
    <section id="teaching" className="section">
      <SectionHeading
        number="08"
        eyebrow={c.ui.teachingEyebrow}
        title={c.labels.teaching}
      />
      <div className="teaching-grid">
        {c.teaching.map((t) => (
          <Card className="teaching-card" key={t.title}>
            <p className="eyebrow">
              {t.organization} <span>{t.dates}</span>
            </p>
            <h3>{t.title}</h3>
            <ul>
              {t.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <ExternalLink href={t.href}>{t.linkLabel}</ExternalLink>
          </Card>
        ))}
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="container">
        <div className="eyebrow">
          <span className="status-dot" />
          {c.ui.connect}
        </div>
        <h2>{c.closing}</h2>
        <p className="contact-detail">{c.closingDetail}</p>
        <div className="contact-actions">
          <Button href={`mailto:${c.contact.email}`}>
            {c.contact.email}
            <ArrowUpRight size={18} />
          </Button>
          <CopyEmail email={c.contact.email} />
        </div>
        <div className="footer-links">
          <ExternalLink href={c.contact.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={c.contact.github}>GitHub</ExternalLink>
          <a href={`tel:${c.contact.phone.replaceAll(" ", "")}`}>
            {c.contact.phone}
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {c.name}
          </span>
          <span>{c.ui.copyrightTagline}</span>
          <a href="#">{c.ui.backToTop}</a>
        </div>
      </div>
    </footer>
  );
}
