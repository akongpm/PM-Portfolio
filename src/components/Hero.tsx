import { site } from "../data/content";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__inner">
        <p className="eyebrow" data-reveal>
          {site.role} · {site.location}
        </p>
        <h1 className="hero__title" data-reveal>
          {site.name}
        </h1>
        <p className="hero__tagline" data-reveal>
          {site.tagline}
        </p>
        <div className="hero__actions" data-reveal>
          <a className="button button--primary" href={`mailto:${site.email}`}>
            Contact me
          </a>
          <a className="button button--ghost" href="#projects">
            View projects
          </a>
        </div>
      </div>
    </section>
  );
}
