import { useLanguage } from "../LanguageContext";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">{t.projectsHeading}</h2>
      <ul className="project-grid">
        {t.projects.map((p) => (
          <li key={p.repo} className="project">
            <p className="tech">{p.tech}</p>
            <h3>{p.name}</h3>
            <p className="project-text">{p.text}</p>
            <a href={p.repo} aria-label={`${p.name}: ${t.codeLabel} (GitHub)`}>
              {t.codeLabel}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
