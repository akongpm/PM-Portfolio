import { contact, site } from "../data/content";

export function ContactCTA() {
  return (
    <div className="contact-cta" data-reveal>
      <p className="contact-cta__text">{contact.cta}</p>
      <a className="button button--primary" href={`mailto:${site.email}`}>
        {contact.button}
      </a>
    </div>
  );
}
