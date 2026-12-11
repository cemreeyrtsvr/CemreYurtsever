import { useLanguage } from "../LanguageContext";

const LANGUAGES = [
  { code: "tr", label: "TR", name: "Türkçe" },
  { code: "en", label: "EN", name: "English" },
];

export default function Header() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="top">
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <a className="brand" href="#main" aria-label={t.intro.name}>
        <span className="cartouche" aria-hidden="true">
          CY
        </span>
        <span className="brand-name">{t.intro.name}</span>
      </a>
      <div className="top-right">
        <nav className="top-nav" aria-label={t.nav.projects + ", " + t.nav.contact}>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="lang-switch" role="group" aria-label={t.nav.language}>
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              title={l.name}
              aria-label={l.name}
              aria-pressed={lang === l.code}
              onClick={() => setLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
