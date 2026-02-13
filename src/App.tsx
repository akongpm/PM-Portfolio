import { useEffect } from "react";
import "./App.css";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { ProjectCard } from "./components/ProjectCard";
import { AchievementCard } from "./components/AchievementCard";
import { ContactCTA } from "./components/ContactCTA";
import { ProjectDetail } from "./pages/ProjectDetail";
import { icons } from "./data/icons";
import {
  about,
  achievements,
  contact,
  feedback,
  letsChat,
  media,
  projects,
  tools,
} from "./data/content";

const navOffsets = {
  rootMargin: "0px 0px -10% 0px",
  threshold: 0.1,
};

function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, navOffsets);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useReveal();

  const kilometreClub = projects.find((project) => project.title === "Kilometre Club");
  const pathname = typeof window === "undefined" ? "/" : window.location.pathname;
  const isKilometreClubPage =
    pathname === "/kilometre-club" || pathname === "/projects/kilometre-club";

  if (isKilometreClubPage && kilometreClub) {
    return <ProjectDetail project={kilometreClub} />;
  }

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />

        <Section id="about" eyebrow="About" title={about.headline}>
          <div className="about">
            <div className="about__bio">
              {about.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="about__panels">
              <div className="panel">
                <h3>{about.experience.title}</h3>
                <div className="timeline">
                  {about.experience.items.map((item) => (
                    <div key={`${item.title}-${item.company}`} className="timeline__item">
                      <span className="timeline__dot" aria-hidden="true" />
                      <div className="timeline__content">
                        <p className="panel__title">
                          {item.title} <span className="panel__muted">· {item.company}</span>
                        </p>
                        <p className="panel__year">{item.dateRange}</p>
                        <p className="panel__detail">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="panel">
                <h3>{about.education.title}</h3>
                {about.education.items.map((item) => (
                  <div key={item.title} className="panel__item">
                    <p className="panel__title">
                      {item.title} <span className="panel__year">{item.year}</span>
                    </p>
                    <p className="panel__detail">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title="Selected Projects">
          <div className="grid grid--projects">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Section>

        <Section id="tools" eyebrow="Tools & Processes" title={tools.headline}>
          <div className="grid grid--tools">
            {tools.categories.map((category) => (
              <div key={category.title} className="panel panel--tools">
                <h3>{category.title}</h3>
                <ul className="tool-list">
                  {category.items.map((tool) => (
                    <li key={tool.name} className="tool-list__item">
                      <span className="tool-list__icon">{icons[tool.iconId]}</span>
                      <span>{tool.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="panel panel--tools">
              <h3>Process</h3>
              <ul className="list list--inline">
                {tools.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <div className="principles">
                <p className="principles__label">Principles</p>
                <ul className="list">
                  {tools.principles.map((principle) => (
                    <li key={principle}>{principle}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Section id="achievements" eyebrow="Achievements" title="Highlights">
          <div className="grid grid--achievements">
            {achievements.map((achievement) => (
              <AchievementCard key={achievement.title + achievement.metric} {...achievement} />
            ))}
          </div>
        </Section>

        <Section id="feedback" eyebrow="Feedback" title={feedback.headline}>
          <div className="grid grid--feedback">
            {feedback.items.map((item) => (
              <article key={item.quote} className="card card--feedback" data-reveal>
                <p className="card__quote">“{item.quote}”</p>
                <p className="card__author">
                  {item.name} · {item.role}, {item.company}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="media" eyebrow="Books & Podcasts" title={media.headline}>
          <div className="grid grid--reads">
            <div className="panel panel--reads">
              <h3>Bookshelf</h3>
              <div className="reads-list">
                {media.books.recommendations.map((book) => (
                  <article key={book.title} className="reads-card">
                    <p className="reads-card__title">{book.title}</p>
                    <p className="reads-card__meta">{book.author}</p>
                    <p className="reads-card__note">{book.note}</p>
                  </article>
                ))}
              </div>
              <div className="reads-current-block">
                <p className="reads-current__label">Currently Reading</p>
                <ul className="list list--inline reads-current">
                  {media.books.current.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="panel panel--reads">
              <h3>Podcasts</h3>
              <div className="reads-list">
                {media.podcasts.recommendations.map((podcast) => (
                  <article key={podcast.title} className="reads-card">
                    <p className="reads-card__title">{podcast.title}</p>
                    <p className="reads-card__meta">{podcast.host}</p>
                    <p className="reads-card__note">{podcast.note}</p>
                  </article>
                ))}
              </div>
              <div className="reads-current-block">
                <p className="reads-current__label">Currently Listening</p>
                <ul className="list list--inline reads-current">
                  {media.podcasts.current.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Section id="lets-chat" eyebrow="Let's Chat" title={letsChat.headline}>
          <div className="chat">
            <div className="chat__copy">
              <p>{letsChat.body}</p>
              <ul className="list list--inline chat__topics">
                {letsChat.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
            <div className="chat__cta">
              <a className="button button--primary" href={letsChat.ctaHref}>
                {letsChat.ctaText}
              </a>
            </div>
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title={contact.headline}>
          <ContactCTA />
        </Section>
      </main>

      <footer className="footer">
        <p>Abigail K. · Product Manager · Toronto, Ontario</p>
      </footer>
    </div>
  );
}
