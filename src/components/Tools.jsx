import { useLanguage } from "../LanguageContext";

export default function Tools() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="tools-title">
      <h2 id="tools-title">{t.toolsHeading}</h2>
      <dl className="tools">
        {t.tools.map(([group, items, link]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              {items}
              {link && (
                <>
                  {" "}
                  (<a href={link.href}>{link.label}</a>)
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
