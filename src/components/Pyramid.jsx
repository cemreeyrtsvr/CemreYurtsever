// İnce çizgili piramit: iki görünen yüz, taş sıraları ve altın kaplı tepe (piramidion).
// Üstünde yıldızlı gök (biri Sirius) ve arada bir piramidi "tanıyan" nesne tespiti kutusu.
const A = [330, 70]; // tepe
const L = [70, 372]; // sol köşe
const F = [372, 410]; // ön köşe
const R = [566, 340]; // sağ köşe
const COURSES = 11;
const MERIDIANS = 7;

// [x, y, yarıçap, parıldama süresi (s), gecikme (s)]
const STARS = [
  [40, 40, 1.2, 4.2, 0.3],
  [96, 92, 1, 5.6, 1.4],
  [160, 30, 1.4, 3.8, 2.1],
  [205, 140, 1, 6.1, 0.8],
  [250, 54, 1.1, 4.9, 3.0],
  [36, 190, 1, 5.2, 1.9],
  [150, 212, 1.2, 4.4, 2.6],
  [410, 26, 1.3, 5.8, 0.5],
  [470, 62, 1, 4.1, 1.1],
  [560, 40, 1.4, 6.4, 2.4],
  [612, 96, 1, 3.9, 0.2],
  [592, 190, 1.1, 5.0, 3.3],
  [420, 112, 0.9, 4.6, 1.7],
  [618, 252, 1, 5.4, 2.9],
];
const SIRIUS = [108, 146];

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
    out.push({ d: `M${pt(lerp(A, L, 2 / COURSES))} L${pt(lerp(L, F, u))}`, kind: "meridian" });
    out.push({ d: `M${pt(lerp(A, R, 2 / COURSES))} L${pt(lerp(F, R, u))}`, kind: "meridian" });
  }
  return out;
}

const MESH = lines();
const CAP_T = 2 / COURSES;

export default function Pyramid({ detectLabel, siriusNote }) {
  const capL = lerp(A, L, CAP_T);
  const capF = lerp(A, F, CAP_T);
  const capR = lerp(A, R, CAP_T);

  return (
    <svg className="pyramid" viewBox="0 0 640 440" aria-hidden="true">
      <defs>
        <linearGradient id="scan-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7c5cff" stopOpacity="0" />
          <stop offset="1" stopColor="#7c5cff" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      {/* yıldızlar */}
      {STARS.map(([x, y, r, t, d]) => (
        <circle key={`${x}-${y}`} className="star" cx={x} cy={y} r={r} style={{ "--t": `${t}s`, "--d": `${d}s` }} />
      ))}

      {/* Sirius: üzerine gelince not çıkar */}
      <g className="sirius">
        <title>{siriusNote}</title>
        <circle className="sirius-hit" cx={SIRIUS[0]} cy={SIRIUS[1]} r="14" />
        <path
          className="sirius-glint"
          d={`M${SIRIUS[0] - 9} ${SIRIUS[1]} H${SIRIUS[0] + 9} M${SIRIUS[0]} ${SIRIUS[1] - 9} V${SIRIUS[1] + 9}`}
        />
        <circle className="sirius-core" cx={SIRIUS[0]} cy={SIRIUS[1]} r="2.3" />
      </g>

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

      {/* nesne tespiti: tarama çizgisi geçer, sonra kutu ve etiket belirir */}
      <g className="scan">
        <rect x="40" y="10" width="560" height="40" fill="url(#scan-glow)" />
        <path d="M40 50 H600" />
      </g>
      <g className="detect">
        <rect className="detect-box" x="56" y="56" width="524" height="364" pathLength="1" />
        <rect className="detect-tag" x="56" y="33" width="112" height="23" />
        <text className="detect-text" x="64" y="49">
          {detectLabel}
        </text>
      </g>
    </svg>
  );
}
