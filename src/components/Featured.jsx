import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "../LanguageContext";
import EyeOfHorus from "./EyeOfHorus";

const WARNING = "Dikkat!";
const PAUSE_BETWEEN = 350; // cümleler arası kısa sessizlik (ms)

// scripts/ses-uret.py'nin ürettiği ses dosyalarını ve kelime zamanlarını yükler.
// Dosya yoksa "dinle" düğmesi hiç görünmez.
function useTimings() {
  const [timings, setTimings] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch("/audio/zamanlama.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && Array.isArray(data) && data.length) setTimings(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return timings;
}

// Cümleyi, zamanlaması olan kelimeler ve aradaki boşluk/noktalama olarak böler.
function splitByWords(text, words) {
  const parts = [];
  let cursor = 0;
  words.forEach((w, i) => {
    const at = text.indexOf(w.text, cursor);
    if (at < 0) return;
    if (at > cursor) parts.push({ text: text.slice(cursor, at) });
    parts.push({ text: w.text, word: i });
    cursor = at + w.text.length;
  });
  if (cursor < text.length) parts.push({ text: text.slice(cursor) });
  return parts;
}

function Sentence({ text, words, activeWord, playing }) {
  const ref = useRef(null);
  const [box, setBox] = useState(null);

  // Altın kutuyu okunan kelimenin üstüne taşı
  useLayoutEffect(() => {
    if (activeWord == null || !ref.current) {
      setBox(null);
      return;
    }
    const el = ref.current.querySelector(`[data-word="${activeWord}"]`);
    if (!el) return;
    setBox({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  }, [activeWord]);

  // Okuma yokken: "Dikkat!" uyarısı altın kutuda durur
  if (!playing || !words) {
    if (!text.startsWith(WARNING)) return <p lang="tr" className="sentence">{text}</p>;
    return (
      <p lang="tr" className="sentence">
        <mark>{WARNING}</mark>
        {text.slice(WARNING.length)}
      </p>
    );
  }

  return (
    <p lang="tr" className="sentence is-reading" ref={ref}>
      <span
        className="word-box"
        aria-hidden="true"
        style={
          box
            ? { opacity: 1, width: box.w, height: box.h, transform: `translate(${box.x}px, ${box.y}px)` }
            : { opacity: 0 }
        }
      />
      {splitByWords(text, words).map((part, i) =>
        part.word == null ? (
          <span key={i}>{part.text}</span>
        ) : (
          <span key={i} data-word={part.word} className={part.word === activeWord ? "word is-current" : "word"}>
            {part.text}
          </span>
        ),
      )}
    </p>
  );
}

export default function Featured() {
  const { lang, t } = useLanguage();
  const f = t.featured;
  const timings = useTimings();
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState({ sentence: null, word: null });
  const audioRef = useRef(null);
  const runRef = useRef(0);

  const timingFor = (text) => timings?.find((d) => d.text === text) || null;

  const stop = () => {
    runRef.current += 1;
    audioRef.current?.pause();
    setPlaying(false);
    setCurrent({ sentence: null, word: null });
  };

  useEffect(() => () => {
    runRef.current += 1;
    audioRef.current?.pause();
  }, []);

  const playOne = (run, index, timing) =>
    new Promise((resolve) => {
      const audio = audioRef.current;
      let last = -2;
      let frame;

      const tick = () => {
        if (runRef.current !== run) return;
        const time = audio.currentTime;
        let word = -1;
        timing.words.forEach((w, i) => {
          if (time >= w.start) word = i;
        });
        if (word !== last) {
          last = word;
          setCurrent({ sentence: index, word: word < 0 ? null : word });
        }
        frame = requestAnimationFrame(tick);
      };

      const done = () => {
        cancelAnimationFrame(frame);
        audio.onended = audio.onerror = null;
        resolve();
      };

      audio.onended = done;
      audio.onerror = done;
      audio.src = timing.audio;
      audio.play().then(tick, done);
    });

  const play = async () => {
    // Tek bir ses öğesi: tıklamayla açılır, mobil tarayıcılar sonraki cümleleri de çalar
    if (!audioRef.current) audioRef.current = new Audio();
    const run = ++runRef.current;
    setPlaying(true);

    for (let i = 0; i < f.sentences.length; i++) {
      const timing = timingFor(f.sentences[i].tr);
      if (!timing) continue;
      await playOne(run, i, timing);
      if (runRef.current !== run) return;
      setCurrent({ sentence: i, word: null });
      await new Promise((r) => setTimeout(r, PAUSE_BETWEEN));
      if (runRef.current !== run) return;
    }
    stop();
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
        <ul className={playing ? "is-playing" : undefined}>
          {f.sentences.map((s, i) => (
            <li key={s.tr} className={playing && current.sentence === i ? "is-speaking" : undefined}>
              <Sentence
                text={s.tr}
                words={timingFor(s.tr)?.words}
                playing={playing}
                activeWord={current.sentence === i ? current.word : null}
              />
              {lang === "en" && <p className="translation">{s.en}</p>}
            </li>
          ))}
        </ul>
        {timings && (
          <button type="button" className="listen" onClick={playing ? stop : play}>
            {playing ? f.stop : f.listen}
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
