import { useEffect, useState } from "react";
import { useLanguage } from "../LanguageContext";
import { LINKS } from "../content";

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">{t.contact.heading}</h2>
      <p>{t.contact.text}</p>
      <p className="email-line">
        <a className="email" href={`mailto:${LINKS.email}`}>
          {LINKS.email}
        </a>
        <button type="button" className="copy" onClick={copy}>
          {copied ? t.contact.copied : t.contact.copy}
        </button>
        <span className="visually-hidden" aria-live="polite">
          {copied ? t.contact.copied : ""}
        </span>
      </p>
      <ul className="contact-links">
        <li>
          <a href={LINKS.github}>{t.links.github}</a>
        </li>
        <li>
          <a href={LINKS.linkedin}>{t.links.linkedin}</a>
        </li>
        <li>{t.contact.location}</li>
      </ul>
    </section>
  );
}
