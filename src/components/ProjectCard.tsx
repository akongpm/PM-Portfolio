type ProjectCardProps = {
  title: string;
  summary?: string;
  problem?: string;
  role: string;
  actions: string[];
  impact: string;
  tags?: string[];
  href?: string;
};

export function ProjectCard({
  title,
  summary,
  problem,
  role,
  actions,
  impact,
  tags,
  href,
}: ProjectCardProps) {
  const cardSummary = summary ?? problem;

  const content = (
    <>
      <div className="card__header">
        <h3>{title}</h3>
        <span className="card__impact">{impact}</span>
      </div>
      {cardSummary ? <p className="card__summary">{cardSummary}</p> : null}
      <p className="card__role">{role}</p>
      <ul className="card__list">
        {actions.map((action) => (
          <li key={action}>{action}</li>
        ))}
      </ul>
      {tags && tags.length > 0 ? (
        <div className="card__tags">
          <p className="card__label">Tech Stack</p>
          <ul className="list list--inline">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a className="card card--project card--link" href={href} data-reveal>
        {content}
      </a>
    );
  }

  return (
    <article className="card card--project" data-reveal>
      {content}
    </article>
  );
}
