import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../LanguageContext";
import EyeOfHorus from "./EyeOfHorus";

// Tarayıcıda Türkçe bir ses varsa onu bulur; yoksa "dinle" düğmesi hiç gösterilmez.
function useTurkishVoice() {
  const [voice, setVoice] = useState(null);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const pick = () =>
      setVoice(synth.getVoices().find((v) => v.lang?.toLowerCase().startsWith("tr")) || null);
    pick();
    synth.addEventListener("voiceschanged", pick);
    return () => {
      synth.removeEventListener("voiceschanged", pick);
      synth.cancel();
    };
  }, []);

  return voice;
}

function Sentence({ text }) {
  const warning = "Dikkat!";
  if (!text.startsWith(warning)) return text;
  return (
    <>
      <mark>{warning}</mark>
      {text.slice(warning.length)}
    </>
  );
}

export default function Featured() {
  const { lang, t } = useLanguage();
  const f = t.featured;
  const voice = useTurkishVoice();
  const [speaking, setSpeaking] = useState(null);
  const queue = useRef([]);

  const stop = () => {
    queue.current = [];
    window.speechSynthesis.cancel();
    setSpeaking(null);
  };

  const play = () => {
    const synth = window.speechSynthesis;
    synth.cancel();
    queue.current = f.sentences.map((s, i) => {
      const u = new SpeechSynthesisUtterance(s.tr);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.95;
      u.onstart = () => setSpeaking(i);
      u.onend = () => {
        if (i === f.sentences.length - 1) setSpeaking(null);
      };
      return u;
    });
    queue.current.forEach((u) => synth.speak(u));
  };

  return (
    <section id="assistant" className="featured" aria-labelledby="assistant-title">
      <p className="label label-eye">
        <EyeOfHorus className="eye" />
        {f.label}
      </p>
      <h2 id="assistant-title">{f.heading}</h2>
      <div className="featured-grid">
        <div className="featured-body">
          {f.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <figure className="steps">
          <figcaption>{f.stepsLabel}</figcaption>
          <ol>
            {f.steps.map(([name, detail], i) => (
              <li key={name}>
                <span className="step-no">{String(i + 1).padStart(2, "0")}</span>
                <strong>{name}</strong>
                <span className="step-detail">{detail}</span>
              </li>
            ))}
          </ol>
        </figure>
      </div>

      <div className="says">
        <h3>{f.saysHeading}</h3>
        {f.saysNote && <p className="says-note">{f.saysNote}</p>}
        <ul>
          {f.sentences.map((s, i) => (
            <li key={s.tr} className={speaking === i ? "is-speaking" : undefined}>
              <p lang="tr" className="sentence">
                <Sentence text={s.tr} />
              </p>
              {lang === "en" && <p className="translation">{s.en}</p>}
            </li>
          ))}
        </ul>
        {voice && (
          <button type="button" className="listen" onClick={speaking === null ? play : stop}>
            {speaking === null ? f.listen : f.stop}
          </button>
        )}
      </div>

      <div className="featured-foot">
        <p className="stack">{f.stack}</p>
        <a className="button" href={f.repo}>
          {f.repoLabel}
        </a>
      </div>
    </section>
  );
}
