import { site } from "../data/content";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Tools", href: "#tools" },
  { label: "Achievements", href: "#achievements" },
  { label: "Feedback", href: "#feedback" },
  { label: "Reading", href: "#media" },
  { label: "Let's Chat", href: "#lets-chat" },
  { label: "Contact", href: "#contact" },
];

const projectNavItems = [
  { label: "Overview", href: "#overview" },
  { label: "Screenshots", href: "#screenshots" },
  { label: "Details", href: "#details" },
];

type HeaderProps = {
  mode?: "portfolio" | "project";
};

export function Header({ mode = "portfolio" }: HeaderProps) {
  const isProject = mode === "project";
  const items = isProject ? projectNavItems : navItems;
  const logoHref = isProject ? "/" : "#top";
  const cta = isProject
    ? { label: "Back to Portfolio", href: "/" }
    : { label: "Contact", href: `mailto:${site.email}` };

  return (
    <header className="header">
      <div className="header__inner">
        <a className="logo" href={logoHref} aria-label={`${site.name} home`}>
          {site.name}
        </a>
        <nav className="nav">
          {items.map((item) => (
            <a key={item.href} href={item.href} className="nav__link">
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header__cta" href={cta.href}>
          {cta.label}
        </a>
      </div>
    </header>
  );
}
