type AchievementCardProps = {
  title: string;
  metric: string;
  context: string;
};

export function AchievementCard({ title, metric, context }: AchievementCardProps) {
  return (
    <article className="card card--achievement" data-reveal>
      <h3>{title}</h3>
      <p className="card__metric">{metric}</p>
      <p className="card__context">{context}</p>
    </article>
  );
}
