import { Header } from "../components/Header";
import { site, type Project } from "../data/content";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const caseStudy = project.caseStudy;
  const liveLink = project.links?.live;
  const summary = project.summary ?? caseStudy?.intro ?? "";

  if (!caseStudy) {
    return null;
  }

  return (
    <div className="app project-page">
      <Header mode="project" />
      <main>
        <header id="overview" className="project-hero">
          <div className="project-hero__inner" data-reveal>
            <p className="eyebrow">Personal Project</p>
            <h1 className="project-hero__title">{project.title}</h1>
            <p className="project-hero__summary">{summary}</p>
            <div className="project-hero__actions">
              {liveLink ? (
                <a
                  className="button button--primary"
                  href={liveLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Live App
                </a>
              ) : null}
              <a className="button button--ghost" href="/">
                Back to Portfolio
              </a>
            </div>
            {project.tags && project.tags.length > 0 ? (
              <div className="project-hero__tags">
                <p className="project-hero__label">Tech Stack</p>
                <ul className="list list--inline">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </header>

        <section id="screenshots" className="project-section">
          <div className="project-section__inner" data-reveal>
            <h2 className="section__title">Screenshots</h2>
            <div className="screenshot-grid">
              {project.screenshots?.map((shot) => (
                <figure key={shot.src} className="screenshot-card">
                  <img src={shot.src} alt={shot.alt} loading="lazy" />
                  {shot.caption ? (
                    <figcaption className="screenshot-card__caption">{shot.caption}</figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="details" className="project-section">
          <div className="project-section__inner" data-reveal>
            <h2 className="section__title">Project Details</h2>
            <div className="project-details-grid">
              <article className="panel">
                <h3>Problem</h3>
                <p>{caseStudy.problem}</p>
              </article>
              <article className="panel">
                <h3>Abigail's Role</h3>
                <ul className="list">
                  {caseStudy.role.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="panel">
                <h3>Results &amp; Outcomes</h3>
                <ul className="list">
                  {caseStudy.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          {site.name} · {site.role} · {site.location}
        </p>
      </footer>
    </div>
  );
}
