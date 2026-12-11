import Header from "./components/Header";
import Pyramid from "./components/Pyramid";
import Featured from "./components/Featured";
import Projects from "./components/Projects";
import Tools from "./components/Tools";
import Contact from "./components/Contact";
import { useLanguage } from "./LanguageContext";
import { LINKS } from "./content";

export default function App() {
  const { t } = useLanguage();

  return (
    <div className="frame">
      <Header />
      <main id="main">
        <section className="intro" aria-labelledby="name">
          <div className="intro-text">
            <p className="label">{t.intro.role}</p>
            <h1 id="name">{t.intro.name}</h1>
            {t.intro.text.map((p) => (
              <p key={p} className="lede">
                {p}
              </p>
            ))}
            <ul className="intro-links">
              <li>
                <a className="button primary" href={LINKS.github}>
                  {t.links.github}
                </a>
              </li>
              <li>
                <a className="button primary" href={LINKS.linkedin}>
                  {t.links.linkedin}
                </a>
              </li>
              <li>
                <a className="button primary" href={`mailto:${LINKS.email}`}>
                  {t.links.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="intro-art">
            <Pyramid detectLabel={t.intro.detect} siriusNote={t.intro.sirius} />
          </div>
        </section>
        <Featured />
        <Projects />
        <Tools />
        <Contact />
      </main>
      <footer className="foot">
        <p>© {new Date().getFullYear()} Cemre Yurtsever</p>
        <p>{t.colophon}</p>
      </footer>
    </div>
  );
}
