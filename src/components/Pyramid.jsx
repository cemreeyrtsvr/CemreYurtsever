// İnce çizgili piramit: iki görünen yüz, taş sıraları ve altın kaplı tepe (piramidion).
const A = [330, 70]; // tepe
const L = [70, 372]; // sol köşe
const F = [372, 410]; // ön köşe
const R = [566, 340]; // sağ köşe
const COURSES = 11;
const MERIDIANS = 7;

const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const pt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

function lines() {
  const out = [];
  // taş sıraları: iki yüzü dolaşan kırık çizgiler
  for (let k = 2; k < COURSES; k++) {
    const t = k / COURSES;
    out.push({ d: `M${pt(lerp(A, L, t))} L${pt(lerp(A, F, t))} L${pt(lerp(A, R, t))}`, kind: "course" });
  }
  // tepeden tabana inen çizgiler
  for (let j = 1; j < MERIDIANS; j++) {
    const u = j / MERIDIANS;
    out.push({ d: `M${pt(lerp(A, L, 2 / COURSES))} L${pt(lerp(L, F, u))}`, kind: "meridian", from: lerp(L, F, u) });
    out.push({ d: `M${pt(lerp(A, R, 2 / COURSES))} L${pt(lerp(F, R, u))}`, kind: "meridian", from: lerp(F, R, u) });
  }
  return out;
}

const MESH = lines();
const CAP_T = 2 / COURSES;

export default function Pyramid() {
  const capL = lerp(A, L, CAP_T);
  const capF = lerp(A, F, CAP_T);
  const capR = lerp(A, R, CAP_T);

  return (
    <svg className="pyramid" viewBox="0 0 640 440" role="img" aria-hidden="true">
      {/* ufuk çizgisi */}
      <path className="horizon draw" pathLength="1" d="M0 386 H640" />
      {/* güneş kursu */}
      <circle className="sun draw" pathLength="1" cx="500" cy="128" r="30" style={{ "--d": "0.9s" }} />

      {/* yüzler: arkadaki ufuk çizgisini örter */}
      <path className="face face-left" d={`M${pt(A)} L${pt(L)} L${pt(F)} Z`} />
      <path className="face face-right" d={`M${pt(A)} L${pt(F)} L${pt(R)} Z`} />

      {MESH.map((m, i) => (
        <path
          key={i}
          className={`mesh draw ${m.kind}`}
          pathLength="1"
          d={m.d}
          style={{ "--d": `${0.15 + i * 0.025}s` }}
        />
      ))}

      {/* ana kenarlar */}
      <path
        className="edge draw"
        pathLength="1"
        d={`M${pt(L)} L${pt(A)} L${pt(R)} M${pt(A)} L${pt(F)} M${pt(L)} L${pt(F)} L${pt(R)}`}
      />

      {/* altın tepe */}
      <path className="cap cap-left" d={`M${pt(A)} L${pt(capL)} L${pt(capF)} Z`} />
      <path className="cap cap-right" d={`M${pt(A)} L${pt(capF)} L${pt(capR)} Z`} />
    </svg>
  );
}
