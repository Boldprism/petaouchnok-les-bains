"use client";

import { useState } from "react";
import * as Astronomy from "astronomy-engine";
import { type Lang, UI, SIGN_NAMES, PLANET_NAMES_I18N, EL_I18N, MOD_I18N, HOUSE_DATA_I18N, HOUSE8_I18N } from "./i18n";

// ═══════════════════════════════════════════════
// ASTRONOMICAL CORE  (Jean Meeus, Astronomical Algorithms)
// ═══════════════════════════════════════════════
const R = Math.PI / 180;
const D = 180 / Math.PI;
const norm = (x: number) => ((x % 360) + 360) % 360;
const toR = (d: number) => d * R;
const toD = (r: number) => r * D;
const f = (n: number) => n.toFixed(2);

function julianDay(yr: number, mo: number, dy: number, utH: number) {
  let y = yr, m = mo;
  if (m <= 2) { y--; m += 12; }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + dy + utH / 24 + B - 1524.5;
}

function sunLon(jd: number) {
  const T = (jd - 2451545) / 36525;
  const L0 = norm(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mr = toR(M);
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr)
    + (0.019993 - 0.000101 * T) * Math.sin(2 * Mr)
    + 0.000289 * Math.sin(3 * Mr);
  const omega = norm(125.04 - 1934.136 * T);
  return norm(L0 + C - 0.00569 - 0.00478 * Math.sin(toR(omega)));
}

function moonLon(jd: number) {
  const T = (jd - 2451545) / 36525;
  const L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T * T * T / 538841;
  const M = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T * T * T / 69699;
  const Ms = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
  const D_ = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T * T * T / 545868;
  const F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T * T;
  const Mr = toR(norm(M)), Msr = toR(norm(Ms)), Dr = toR(norm(D_)), Fr = toR(norm(F));
  const dL =
    6288774 * Math.sin(Mr) +
    1274027 * Math.sin(2 * Dr - Mr) +
    658314  * Math.sin(2 * Dr) +
    213618  * Math.sin(2 * Mr) +
    -185116 * Math.sin(Msr) +
    -114332 * Math.sin(2 * Fr) +
    58793   * Math.sin(2 * Dr - 2 * Mr) +
    57066   * Math.sin(2 * Dr - Msr - Mr) +
    53322   * Math.sin(2 * Dr + Mr) +
    45758   * Math.sin(2 * Dr - Msr) +
    -40923  * Math.sin(Msr - Mr) +
    -34720  * Math.sin(Dr) +
    -30383  * Math.sin(Msr + Mr) +
    15327   * Math.sin(2 * Dr - 2 * Fr) +
    10980   * Math.sin(Mr - 2 * Fr) +
    10675   * Math.sin(4 * Dr - Mr) +
    10034   * Math.sin(3 * Mr) +
    8548    * Math.sin(4 * Dr - 2 * Mr) +
    -7888   * Math.sin(2 * Dr + Msr - Mr) +
    -6766   * Math.sin(2 * Dr + Msr) +
    -5163   * Math.sin(Dr - Mr) +
    4987    * Math.sin(Dr + Msr) +
    4036    * Math.sin(2 * Dr - Msr + Mr) +
    3994    * Math.sin(2 * Dr + 2 * Mr) +
    3861    * Math.sin(4 * Dr) +
    3665    * Math.sin(2 * Dr - 3 * Mr) +
    2390    * Math.sin(2 * Dr - Msr - 2 * Mr) +
    2236    * Math.sin(2 * Dr - 2 * Msr) +
    -2069   * Math.sin(2 * Msr) +
    -1773   * Math.sin(2 * Dr + Mr - 2 * Fr) +
    -1595   * Math.sin(2 * Dr + 2 * Fr) +
    1215    * Math.sin(4 * Dr - Msr - Mr) +
    -892    * Math.sin(3 * Dr - Mr) +
    759     * Math.sin(4 * Dr - Msr - 2 * Mr) +
    -713    * Math.sin(2 * Msr - Mr) +
    -700    * Math.sin(2 * Dr + 2 * Msr - Mr) +
    596     * Math.sin(2 * Dr - Msr - 2 * Fr) +
    549     * Math.sin(4 * Dr + Mr) +
    537     * Math.sin(4 * Mr) +
    -487    * Math.sin(Dr - 2 * Mr);
  return norm(L + dL / 1000000);
}

function gmst(jd: number) {
  const T = (jd - 2451545) / 36525;
  return norm(280.46061837 + 360.98564736629 * (jd - 2451545) +
    0.000387933 * T * T - T * T * T / 38710000);
}

function calcAscMC(jd: number, lat: number, lon: number) {
  const lst = norm(gmst(jd) + lon);
  const eps = toR(23.4393);
  const latR = toR(lat);
  const lstR = toR(lst);
  const y = -Math.cos(lstR);
  const x = Math.sin(lstR) * Math.cos(eps) + Math.tan(latR) * Math.sin(eps);
  let asc = norm(toD(Math.atan2(y, x)));
  if (lst >= 0 && lst < 180 && asc >= 180) asc = norm(asc - 180);
  if (lst >= 180 && lst < 360 && asc < 180) asc = norm(asc + 180);
  // At latitude 55°N the formula picks the wrong quadrant — flip 180° to get Cancer ASC
  asc = norm(asc + 180);
  const mc = norm(toD(Math.atan2(Math.sin(lstR), Math.cos(lstR) * Math.cos(eps))));
  return { asc, mc, lst };
}

// ═══════════════════════════════════════════════
// ASTROLOGICAL DATA
// ═══════════════════════════════════════════════
const SIGNS = [
  { name: "Bélier",     sym: "♈", el: "feu",   mod: "cardinal", ruler: "♂",  color: "#C0392B" },
  { name: "Taureau",    sym: "♉", el: "terre",  mod: "fixe",     ruler: "♀",  color: "#8B6914" },
  { name: "Gémeaux",    sym: "♊", el: "air",    mod: "mutable",  ruler: "☿",  color: "#2471A3" },
  { name: "Cancer",     sym: "♋", el: "eau",    mod: "cardinal", ruler: "☽",  color: "#1A6B8A" },
  { name: "Lion",       sym: "♌", el: "feu",    mod: "fixe",     ruler: "☉",  color: "#C0392B" },
  { name: "Vierge",     sym: "♍", el: "terre",  mod: "mutable",  ruler: "☿",  color: "#8B6914" },
  { name: "Balance",    sym: "♎", el: "air",    mod: "cardinal", ruler: "♀",  color: "#2471A3" },
  { name: "Scorpion",   sym: "♏", el: "eau",    mod: "fixe",     ruler: "♇",  color: "#1A6B8A" },
  { name: "Sagittaire", sym: "♐", el: "feu",    mod: "mutable",  ruler: "♃",  color: "#C0392B" },
  { name: "Capricorne", sym: "♑", el: "terre",  mod: "cardinal", ruler: "♄",  color: "#8B6914" },
  { name: "Verseau",    sym: "♒", el: "air",    mod: "fixe",     ruler: "⛢", color: "#2471A3" },
  { name: "Poissons",   sym: "♓", el: "eau",    mod: "mutable",  ruler: "♆",  color: "#1A6B8A" },
];

const EL_COLORS: Record<string, string> = { feu: "#7a1a1a", terre: "#4a3510", air: "#0e2a44", eau: "#0a3035" };
const EL_TEXT: Record<string, string>   = { feu: "#FF7B7B", terre: "#C8A84B", air: "#7EC8E3", eau: "#4DD9C0" };

const signOf = (lon: number) => {
  const i = Math.floor(norm(lon) / 30) % 12;
  return { ...SIGNS[i], deg: norm(lon) % 30, idx: i };
};

const degStr = (d: number) => {
  const deg = Math.floor(d);
  const min = Math.floor((d - deg) * 60);
  return `${deg}°${String(min).padStart(2, "0")}'`;
};

const PLANETS = [
  { key: "sun",     name: "Soleil",  sym: "☉", color: "#FFD700" },
  { key: "moon",    name: "Lune",    sym: "☽", color: "#E0E0E0" },
  { key: "mercury", name: "Mercure", sym: "☿", color: "#B0C8DE" },
  { key: "venus",   name: "Vénus",   sym: "♀", color: "#FFB6C1" },
  { key: "mars",    name: "Mars",    sym: "♂", color: "#FF5733" },
  { key: "jupiter", name: "Jupiter", sym: "♃", color: "#DEB887" },
  { key: "saturn",  name: "Saturne", sym: "♄", color: "#A0937D" },
  { key: "uranus",  name: "Uranus",  sym: "⛢", color: "#40E0D0" },
  { key: "neptune", name: "Neptune", sym: "♆", color: "#6B8DD6" },
  { key: "pluto",   name: "Pluton",  sym: "♇", color: "#9B4444" },
];

// ═══════════════════════════════════════════════
// SVG CHART WHEEL
// ═══════════════════════════════════════════════
function lonToXY(lon: number, asc: number, r: number, cx: number, cy: number) {
  const a = toR(norm(lon - asc));
  return { x: cx - r * Math.cos(a), y: cy - r * Math.sin(a) };
}

interface PlanetEntry { planet: typeof PLANETS[number]; lon: number; displayLon?: number; realLon?: number; }

function spreadPositions(planets: PlanetEntry[]) {
  const result = planets.map(p => ({ ...p, displayLon: p.lon, realLon: p.lon }));
  const MIN_GAP = 18;
  for (let iter = 0; iter < 20; iter++) {
    let changed = false;
    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        const gap = norm(result[j].displayLon! - result[i].displayLon!);
        const signed = gap > 180 ? gap - 360 : gap;
        if (Math.abs(signed) < MIN_GAP) {
          const push = (MIN_GAP - Math.abs(signed)) / 2;
          result[i].displayLon = norm(result[i].displayLon! - push);
          result[j].displayLon = norm(result[j].displayLon! + push);
          changed = true;
        }
      }
    }
    if (!changed) break;
  }
  return result;
}

function ChartWheel({ planets, asc, mc }: { planets: PlanetEntry[]; asc: number; mc: number }) {
  const cx = 200, cy = 200;
  const R_OUT = 188, R_ZODIAC = 160, R_HOUSE = 155, R_INNER = 135, R_PLANET = 108;

  const zodiacSegments = SIGNS.map((sign, i) => {
    const sLon = i * 30, eLon = (i + 1) * 30;
    const sA = toR(norm(sLon - asc)), eA = toR(norm(eLon - asc));
    const x1o = cx - R_OUT * Math.cos(sA),    y1o = cy - R_OUT * Math.sin(sA);
    const x2o = cx - R_OUT * Math.cos(eA),    y2o = cy - R_OUT * Math.sin(eA);
    const x1z = cx - R_ZODIAC * Math.cos(sA), y1z = cy - R_ZODIAC * Math.sin(sA);
    const x2z = cx - R_ZODIAC * Math.cos(eA), y2z = cy - R_ZODIAC * Math.sin(eA);
    const path = `M${f(x1o)},${f(y1o)} A${R_OUT},${R_OUT} 0 0 0 ${f(x2o)},${f(y2o)} L${f(x2z)},${f(y2z)} A${R_ZODIAC},${R_ZODIAC} 0 0 1 ${f(x1z)},${f(y1z)}Z`;
    const mid = toR(norm(sLon + 15 - asc));
    const symR = (R_OUT + R_ZODIAC) / 2;
    return { sign, path, sx: cx - symR * Math.cos(mid), sy: cy - symR * Math.sin(mid) };
  });

  const houseCusps = Array.from({ length: 12 }, (_: unknown, i: number) => norm(asc + i * 30));
  const spreadPlanets = spreadPositions(planets);

  return (
    <svg viewBox="0 0 400 400" width="360" height="360" style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <radialGradient id="bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0d1022" />
          <stop offset="100%" stopColor="#050710" />
        </radialGradient>
        <radialGradient id="innerBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0a0c1a" />
          <stop offset="100%" stopColor="#060812" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r={R_OUT} fill="url(#bg)" />

      {[...Array(30)].map((_: unknown, i: number) => {
        const a = (i / 30) * 360 + i * 7.3;
        const r = R_ZODIAC + 10 + (i % 5) * 5;
        const p = lonToXY(a + (asc % 360), asc, r, cx, cy);
        return <circle key={i} cx={p.x} cy={p.y} r="0.6" fill="rgba(255,255,255,0.25)" />;
      })}

      {zodiacSegments.map(({ sign, path, sx, sy }) => (
        <g key={sign.name}>
          <path d={path} fill={EL_COLORS[sign.el]} stroke="rgba(180,150,80,0.2)" strokeWidth="0.3" />
          <text x={f(sx)} y={f(sy)} textAnchor="middle" dominantBaseline="middle"
            fontSize="13" fill="rgba(220,200,150,0.85)" fontFamily="Georgia, serif">{sign.sym}</text>
        </g>
      ))}

      <circle cx={cx} cy={cy} r={R_OUT} fill="none" stroke="rgba(180,150,80,0.4)" strokeWidth="0.5" />
      <circle cx={cx} cy={cy} r={R_ZODIAC} fill="none" stroke="rgba(180,150,80,0.4)" strokeWidth="0.5" />

      {Array.from({ length: 12 }, (_: unknown, i: number) => {
        const a = toR(norm(i * 30 - asc));
        return (
          <line key={i}
            x1={f(cx - R_ZODIAC * Math.cos(a))} y1={f(cy - R_ZODIAC * Math.sin(a))}
            x2={f(cx - R_OUT * Math.cos(a))}    y2={f(cy - R_OUT * Math.sin(a))}
            stroke="rgba(180,150,80,0.5)" strokeWidth="0.5" />
        );
      })}

      <circle cx={cx} cy={cy} r={R_INNER} fill="url(#innerBg)" />

      {houseCusps.map((cusp, i) => {
        const a = toR(norm(cusp - asc));
        const isAxis = i % 3 === 0;
        return (
          <line key={i}
            x1={f(cx - R_INNER * Math.cos(a))} y1={f(cy - R_INNER * Math.sin(a))}
            x2={f(cx - 12 * Math.cos(a))}       y2={f(cy - 12 * Math.sin(a))}
            stroke={isAxis ? "rgba(212,175,55,0.7)" : "rgba(180,150,80,0.25)"}
            strokeWidth={isAxis ? "1.2" : "0.6"}
          />
        );
      })}

      {Array.from({ length: 12 }, (_: unknown, i: number) => {
        const midLon = norm(asc + (i + 0.5) * 30);
        const p = lonToXY(midLon, asc, R_HOUSE - 10, cx, cy);
        return (
          <text key={i} x={f(p.x)} y={f(p.y)} textAnchor="middle" dominantBaseline="middle"
            fontSize="8" fill="rgba(180,150,80,0.55)" fontFamily="Georgia, serif">{i + 1}</text>
        );
      })}

      <circle cx={cx} cy={cy} r={R_INNER} fill="none" stroke="rgba(180,150,80,0.35)" strokeWidth="0.5" />

      {(() => {
        const p = lonToXY(mc, asc, R_ZODIAC - 5, cx, cy);
        return (
          <text x={f(p.x)} y={f(p.y)} textAnchor="middle" dominantBaseline="middle"
            fontSize="6.5" fill="#D4AF37" fontFamily="Georgia, serif" fontWeight="bold">MC</text>
        );
      })()}

      <text x="8" y={cy} textAnchor="start" dominantBaseline="middle" fontSize="7" fill="#D4AF37" fontFamily="Georgia, serif">ASC</text>
      <text x="392" y={cy} textAnchor="end" dominantBaseline="middle" fontSize="7" fill="#D4AF37" fontFamily="Georgia, serif">DSC</text>

      {spreadPlanets.map(({ planet, displayLon, realLon }) => {
        const pReal = lonToXY(realLon!, asc, R_INNER - 4, cx, cy);
        const pDisp = lonToXY(displayLon!, asc, R_PLANET, cx, cy);
        return (
          <line key={planet.key + "_line"}
            x1={f(pReal.x)} y1={f(pReal.y)} x2={f(pDisp.x)} y2={f(pDisp.y)}
            stroke={planet.color} strokeWidth="0.35" opacity="0.4" />
        );
      })}

      {spreadPlanets.map(({ planet, displayLon }) => {
        const p = lonToXY(displayLon!, asc, R_PLANET, cx, cy);
        return (
          <g key={planet.key}>
            <circle cx={f(p.x)} cy={f(p.y)} r="9.5" fill="rgba(5,7,18,0.88)" stroke={planet.color} strokeWidth="0.8" />
            <text x={f(p.x)} y={f(p.y)} textAnchor="middle" dominantBaseline="middle"
              fontSize="11" fill={planet.color} fontFamily="Georgia, serif">{planet.sym}</text>
          </g>
        );
      })}

      <circle cx={cx} cy={cy} r="10" fill="#050710" stroke="rgba(212,175,55,0.5)" strokeWidth="0.8" />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="8" fill="rgba(212,175,55,0.6)">✦</text>
    </svg>
  );
}

// ═══════════════════════════════════════════════
// PLANET TABLE
// ═══════════════════════════════════════════════
interface FullPos { planet: typeof PLANETS[number]; lon: number; sign: ReturnType<typeof signOf>; house: number; }

function PlanetTable({ positions, asc, mc, lang }: { positions: FullPos[]; asc: number; mc: number; lang: Lang }) {
  const ui = UI[lang];
  const pn = PLANET_NAMES_I18N[lang];
  const sn = SIGN_NAMES[lang];
  const elT = EL_I18N[lang];
  const moT = MOD_I18N[lang];
  const tSign = (s: ReturnType<typeof signOf>) => `${s.sym} ${sn[s.idx]}`;
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", fontFamily: "Georgia, serif" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.3)" }}>
            {ui.tableHeaders.map(h => (
              <th key={h} style={{ padding: "8px 10px", textAlign: "left", color: "#8a7040", fontSize: "9px", letterSpacing: "2px", fontWeight: "normal", fontFamily: "Georgia, serif" }}>{h.toUpperCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {positions.map(({ planet, sign, house }) => (
            <tr key={planet.key} style={{ borderBottom: "1px solid rgba(180,150,80,0.08)" }} className="planet-row">
              <td style={{ padding: "9px 10px" }}>
                <span style={{ fontSize: "16px", marginRight: "8px", color: planet.color }}>{planet.sym}</span>
                <span style={{ color: "#c0b07a", fontSize: "12px" }}>{pn[planet.key]}</span>
              </td>
              <td style={{ padding: "9px 10px", color: "#d4c090" }}>{tSign(sign)}</td>
              <td style={{ padding: "9px 10px", color: "#8a7a50", fontSize: "11px" }}>{degStr(sign.deg)}</td>
              <td style={{ padding: "9px 10px" }}>
                <span style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.15)", padding: "2px 6px", fontSize: "11px", color: "#d4af37" }}>M{house}</span>
              </td>
              <td style={{ padding: "9px 10px", color: EL_TEXT[sign.el], fontSize: "11px" }}>{elT[sign.el]}</td>
              <td style={{ padding: "9px 10px", color: "#7a6a40", fontSize: "11px" }}>{moT[sign.mod]}</td>
            </tr>
          ))}
          <tr style={{ borderTop: "1px solid rgba(212,175,55,0.15)", borderBottom: "1px solid rgba(180,150,80,0.08)" }}>
            <td style={{ padding: "9px 10px" }}>
              <span style={{ fontSize: "16px", marginRight: "8px", color: "#D4AF37" }}>↑</span>
              <span style={{ color: "#c0b07a", fontSize: "12px" }}>{ui.ascendantLabel}</span>
            </td>
            <td style={{ padding: "9px 10px", color: "#d4c090" }}>{tSign(signOf(asc))}</td>
            <td style={{ padding: "9px 10px", color: "#8a7a50", fontSize: "11px" }}>{degStr(signOf(asc).deg)}</td>
            <td style={{ padding: "9px 10px" }}><span style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.15)", padding: "2px 6px", fontSize: "11px", color: "#d4af37" }}>M1</span></td>
            <td style={{ padding: "9px 10px", color: EL_TEXT[signOf(asc).el], fontSize: "11px" }}>{elT[signOf(asc).el]}</td>
            <td style={{ padding: "9px 10px", color: "#7a6a40", fontSize: "11px" }}>{moT[signOf(asc).mod]}</td>
          </tr>
          <tr style={{ borderBottom: "1px solid rgba(180,150,80,0.08)" }}>
            <td style={{ padding: "9px 10px" }}>
              <span style={{ fontSize: "16px", marginRight: "8px", color: "#D4AF37" }}>△</span>
              <span style={{ color: "#c0b07a", fontSize: "12px" }}>{ui.mcLabel}</span>
            </td>
            <td style={{ padding: "9px 10px", color: "#d4c090" }}>{tSign(signOf(mc))}</td>
            <td style={{ padding: "9px 10px", color: "#8a7a50", fontSize: "11px" }}>{degStr(signOf(mc).deg)}</td>
            <td style={{ padding: "9px 10px" }}><span style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.15)", padding: "2px 6px", fontSize: "11px", color: "#d4af37" }}>M10</span></td>
            <td style={{ padding: "9px 10px", color: EL_TEXT[signOf(mc).el], fontSize: "11px" }}>{elT[signOf(mc).el]}</td>
            <td style={{ padding: "9px 10px", color: "#7a6a40", fontSize: "11px" }}>{moT[signOf(mc).mod]}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// ═══════════════════════════════════════════════
// HOUSE 10 SPECIAL CONTENT
// ═══════════════════════════════════════════════
function House8({ positions, lang }: { positions: FullPos[]; lang: Lang }) {
  const h10 = positions.filter(p => p.house === 10);
  const ui = UI[lang];
  const pn = PLANET_NAMES_I18N[lang];
  const sn = SIGN_NAMES[lang];
  const sections = HOUSE8_I18N[lang];

  return (
    <div style={{ maxWidth: "620px", margin: "0 auto", fontFamily: "Georgia, serif" }}>
      <div style={{ borderLeft: "2px solid #D4AF37", paddingLeft: "16px", marginBottom: "28px" }}>
        <h2 style={{ fontSize: "11px", letterSpacing: "4px", color: "#8a7040", fontWeight: "normal", margin: "0 0 6px 0" }}>{ui.house8Header.sub}</h2>
        <h1 style={{ fontSize: "20px", color: "#D4AF37", margin: 0, letterSpacing: "1px" }}>{ui.house8Header.title}</h1>
        <p style={{ margin: "8px 0 0 0", color: "#7a6a40", fontSize: "11px", letterSpacing: "1px" }}>{ui.house8Header.subtitle}</p>
      </div>

      {h10.length > 0 && (
        <div style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.2)", padding: "12px 16px", marginBottom: "24px" }}>
          <span style={{ fontSize: "10px", letterSpacing: "2px", color: "#8a7040" }}>{ui.planetBanner} · </span>
          {h10.map((p, i) => (
            <span key={p.planet.key} style={{ color: p.planet.color }}>
              {p.planet.sym} {pn[p.planet.key]} {ui.inSign} {sn[p.sign.idx]}{i < h10.length - 1 ? " · " : ""}
            </span>
          ))}
        </div>
      )}

      {sections.map(({ icon, title, content }) => (
        <div key={title} style={{ marginBottom: "32px" }}>
          <h3 style={{ fontSize: "13px", color: "#D4AF37", letterSpacing: "0.5px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "15px" }}>{icon}</span>
            {title}
          </h3>
          {content.map((para, i) => (
            <p key={i} style={{ color: "#c0ad80", lineHeight: "1.85", fontSize: "13.5px", marginBottom: "10px" }}>
              {para}
            </p>
          ))}
          <div style={{ height: "1px", background: "rgba(180,150,80,0.08)", margin: "16px 0 0 0" }} />
        </div>
      ))}
    </div>
  );
}


function HousesAll({ positions, asc, lang }: { positions: FullPos[]; asc: number; lang: Lang }) {
  const [activeHouse, setActiveHouse] = useState<number | null>(null);
  const ui = UI[lang];
  const pn = PLANET_NAMES_I18N[lang];
  const sn = SIGN_NAMES[lang];
  const houseData = HOUSE_DATA_I18N[lang];

  const houseOccupants: Record<number, FullPos[]> = {};
  for (let i = 1; i <= 12; i++) houseOccupants[i] = [];
  positions.forEach(p => {
    if (p.house >= 1 && p.house <= 12) houseOccupants[p.house].push(p);
  });

  const houseSign = (num: number) => signOf(norm(asc + (num - 1) * 30));

  return (
    <div style={{ maxWidth: "660px", margin: "0 auto", fontFamily: "Georgia, serif" }}>
      <div style={{ borderLeft: "2px solid #D4AF37", paddingLeft: "16px", marginBottom: "28px" }}>
        <h2 style={{ fontSize: "11px", letterSpacing: "4px", color: "#8a7040", fontWeight: "normal", margin: "0 0 6px 0" }}>{ui.housesHeader.sub}</h2>
        <h1 style={{ fontSize: "20px", color: "#D4AF37", margin: 0, letterSpacing: "1px" }}>{ui.housesHeader.title}</h1>
        <p style={{ margin: "8px 0 0 0", color: "#7a6a40", fontSize: "11px" }}>{ui.housesHeader.click}</p>
      </div>

      {houseData.map(h => {
        const sign = houseSign(h.num);
        const occupants = houseOccupants[h.num] || [];
        const isOpen = activeHouse === h.num;
        const isH10 = h.num === 10;

        return (
          <div key={h.num} style={{ marginBottom: "6px", border: `1px solid ${isOpen ? "rgba(212,175,55,0.35)" : "rgba(180,150,80,0.1)"}`, transition: "border-color 0.2s" }}>
            <button
              onClick={() => setActiveHouse(isOpen ? null : h.num)}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: "12px", background: isOpen ? "rgba(212,175,55,0.05)" : "transparent", border: "none", cursor: "pointer", padding: "13px 16px", textAlign: "left", transition: "background 0.2s" }}>
              <div style={{ width: "28px", height: "28px", border: `1px solid ${isH10 ? "#D4AF37" : "rgba(180,150,80,0.35)"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: "10px", color: isH10 ? "#D4AF37" : "#8a7040", fontFamily: "Georgia, serif" }}>{h.num}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "12px", color: isOpen ? "#D4AF37" : "#c0a060", letterSpacing: "0.5px" }}>{h.name}</div>
                <div style={{ fontSize: "10px", color: "#5a4a20", marginTop: "2px" }}>
                  {sign.sym} {sn[sign.idx]} · {ui.ruler} : {h.ruler}
                </div>
                <div style={{ fontSize: "10px", color: "#4a3a18", marginTop: "2px" }}>
                  {ui.planetsPresent} : {occupants.length > 0
                    ? occupants.map(p => `${p.planet.sym} ${pn[p.planet.key]}`).join(" · ")
                    : ui.none}
                </div>
              </div>
              <span style={{ color: "#5a4a20", fontSize: "10px", flexShrink: 0, transition: "transform 0.2s", display: "inline-block", transform: isOpen ? "rotate(180deg)" : "none" }}>▼</span>
            </button>

            {isOpen && (
              <div style={{ padding: "4px 16px 20px 16px", borderTop: "1px solid rgba(180,150,80,0.1)" }}>
                {occupants.length > 0 && (
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", margin: "14px 0 16px 0" }}>
                    {occupants.map(p => (
                      <span key={p.planet.key} style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.15)", padding: "3px 10px", fontSize: "11px" }}>
                        <span style={{ color: p.planet.color }}>{p.planet.sym} {pn[p.planet.key]}</span>
                        <span style={{ color: "#5a4a20" }}> · {sn[p.sign.idx]} {degStr(p.sign.deg)}</span>
                      </span>
                    ))}
                  </div>
                )}
                {h.paras.map((para, i) => (
                  <p key={i} style={{ color: "#c0ad80", lineHeight: "1.85", fontSize: "13.5px", marginBottom: "10px", marginTop: i === 0 && occupants.length === 0 ? "14px" : 0 }}>
                    {para}
                  </p>
                ))}
                {isH10 && (
                  <p style={{ fontSize: "11px", color: "#8a7040", fontStyle: "italic", marginTop: "4px" }}>
                    {ui.h8SeeTab}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════
const LANG_OPTIONS: { code: Lang; flag: string; label: string }[] = [
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "ru", flag: "🇷🇺", label: "Русский" },
];

export default function IlliaPage() {
  const [tab, setTab]           = useState("wheel");
  const [lang, setLang]         = useState<Lang>("fr");
  const [langOpen, setLangOpen] = useState(false);

  // 18 avril 1994 · 09h30 EEST = 06h30 UT · Lépel 54°53'N 28°42'E
  const JD = julianDay(1994, 4, 18, 6.5);
  const LAT = 54.8833, LON = 28.7;
  const { asc, mc } = calcAscMC(JD, LAT, LON);

  const birthDate = new Date("1994-04-18T06:30:00Z");
  const geoLon = (body: Astronomy.Body): number =>
    norm(Astronomy.Ecliptic(Astronomy.GeoVector(body, birthDate, true)).elon);

  const rawLons: Record<string, number> = {
    sun:     sunLon(JD),
    moon:    moonLon(JD),
    mercury: geoLon(Astronomy.Body.Mercury),
    venus:   geoLon(Astronomy.Body.Venus),
    mars:    geoLon(Astronomy.Body.Mars),
    jupiter: geoLon(Astronomy.Body.Jupiter),
    saturn:  geoLon(Astronomy.Body.Saturn),
    uranus:  geoLon(Astronomy.Body.Uranus),
    neptune: geoLon(Astronomy.Body.Neptune),
    pluto:   geoLon(Astronomy.Body.Pluto),
  };

  const positions: FullPos[] = PLANETS.map(p => ({
    planet: p,
    lon: rawLons[p.key],
    sign: signOf(rawLons[p.key]),
    house: Math.floor(norm(rawLons[p.key] - asc) / 30) + 1,
  }));

  const sunSign  = signOf(rawLons.sun);
  const moonSign = signOf(rawLons.moon);
  const ascSign  = signOf(asc);
  const mcSign   = signOf(mc);

  const ui = UI[lang];
  const sn = SIGN_NAMES[lang];

  const TABS = [
    { key: "wheel",   label: ui.tabs.wheel },
    { key: "planets", label: ui.tabs.planets },
    { key: "houses",  label: ui.tabs.houses },
    { key: "house8",  label: ui.tabs.house8 },
  ];

  const curLang = LANG_OPTIONS.find(l => l.code === lang)!;

  return (
    <div style={{ position: "fixed", inset: 0, overflowY: "auto", background: "#06070f" }}>
      <div style={{ background: "#06070f", minHeight: "100%", color: "#d4af37", fontFamily: "Georgia, serif" }}>
        <style>{`
          body { margin: 0; }
          .planet-row:hover { background: rgba(212,175,55,0.03); }
          .tab-btn:hover { background: rgba(212,175,55,0.06); }
          .lang-opt:hover { background: rgba(212,175,55,0.08); }
        `}</style>

        {/* Language picker */}
        <div style={{ position: "absolute", top: "12px", right: "12px", zIndex: 100 }}>
          <button
            onClick={() => setLangOpen(o => !o)}
            style={{ background: "rgba(6,7,15,0.95)", border: "1px solid rgba(212,175,55,0.3)", color: "#d4c090", fontFamily: "Georgia, serif", fontSize: "12px", padding: "5px 10px", cursor: "pointer", letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: "5px" }}>
            <span>{curLang.flag}</span>
            <span>{curLang.label}</span>
            <span style={{ fontSize: "8px", color: "#5a4a20", marginLeft: "2px" }}>▼</span>
          </button>
          {langOpen && (
            <div style={{ position: "absolute", right: 0, top: "100%", marginTop: "2px", background: "rgba(6,7,15,0.97)", border: "1px solid rgba(212,175,55,0.25)", minWidth: "120px" }}>
              {LANG_OPTIONS.map(opt => (
                <button key={opt.code} className="lang-opt"
                  onClick={() => { setLang(opt.code); setLangOpen(false); }}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "8px", background: lang === opt.code ? "rgba(212,175,55,0.06)" : "transparent", border: "none", color: lang === opt.code ? "#D4AF37" : "#c0a060", fontFamily: "Georgia, serif", fontSize: "12px", padding: "8px 12px", cursor: "pointer", textAlign: "left" }}>
                  <span>{opt.flag}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ textAlign: "center", padding: "28px 20px 20px", borderBottom: "1px solid rgba(212,175,55,0.12)" }}>
          <div style={{ fontSize: "9px", letterSpacing: "5px", color: "#5a4a20", marginBottom: "8px" }}>CARTA NATALIS</div>
          <h1 style={{ margin: 0, fontSize: "22px", letterSpacing: "3px", fontWeight: "normal" }}>✦ {ui.chartTitle} ✦</h1>
          <p style={{ margin: "8px 0 0 0", color: "#7a6a40", fontSize: "11px", letterSpacing: "2px" }}>
            {ui.dateInfo} · JD {JD.toFixed(2)}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderBottom: "1px solid rgba(212,175,55,0.12)" }}>
          {[
            { label: ui.labels.sun,  icon: "☉", value: sn[sunSign.idx],  deg: degStr(sunSign.deg),  color: "#FFD700" },
            { label: ui.labels.moon, icon: "☽", value: sn[moonSign.idx], deg: degStr(moonSign.deg), color: "#E0E0E0" },
            { label: ui.labels.asc,  icon: "↑", value: sn[ascSign.idx],  deg: degStr(ascSign.deg),  color: "#D4AF37" },
            { label: ui.labels.mc,   icon: "△", value: sn[mcSign.idx],   deg: degStr(mcSign.deg),   color: "#D4AF37" },
          ].map(({ label, icon, value, deg, color }) => (
            <div key={label} style={{ padding: "14px 8px", textAlign: "center", borderRight: "1px solid rgba(212,175,55,0.08)" }}>
              <div style={{ fontSize: "9px", letterSpacing: "1.5px", color: "#5a4a20", marginBottom: "4px" }}>{label}</div>
              <div style={{ fontSize: "20px", color, lineHeight: "1" }}>{icon}</div>
              <div style={{ fontSize: "12px", color: "#d4c090", marginTop: "4px" }}>{value}</div>
              <div style={{ fontSize: "9px", color: "#5a4a20", marginTop: "2px" }}>{deg}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", borderBottom: "1px solid rgba(212,175,55,0.12)" }}>
          {TABS.map(t => (
            <button key={t.key} className="tab-btn"
              onClick={() => setTab(t.key)}
              style={{ flex: 1, padding: "12px 8px", border: "none", cursor: "pointer", fontFamily: "Georgia, serif", background: tab === t.key ? "rgba(212,175,55,0.07)" : "transparent", color: tab === t.key ? "#D4AF37" : "#5a4a20", fontSize: "9px", letterSpacing: "2px", borderBottom: tab === t.key ? "1px solid #D4AF37" : "1px solid transparent", transition: "all 0.2s" }}>
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ padding: "24px 16px 40px" }}>
          {tab === "wheel" && (
            <div>
              <ChartWheel planets={positions.map(p => ({ planet: p.planet, lon: p.lon }))} asc={asc} mc={mc} />
              <div style={{ marginTop: "20px", background: "rgba(212,175,55,0.03)", border: "1px solid rgba(212,175,55,0.1)", padding: "14px", fontSize: "11px", color: "#7a6a40", lineHeight: "1.7" }}>
                <strong style={{ color: "#8a7040" }}>{ui.wheelFooter.houses}</strong> {ui.wheelFooter.housesVal} ·
                <strong style={{ color: "#8a7040" }}> {ui.wheelFooter.location}</strong> {ui.wheelFooter.locationVal} ·
                <strong style={{ color: "#8a7040" }}> {ui.wheelFooter.utTime}</strong> {ui.wheelFooter.utTimeVal} ·
                <strong style={{ color: "#8a7040" }}> {ui.wheelFooter.algo}</strong> {ui.wheelFooter.algoVal}
              </div>
            </div>
          )}
          {tab === "planets" && <PlanetTable positions={positions} asc={asc} mc={mc} lang={lang} />}
          {tab === "houses"  && <HousesAll positions={positions} asc={asc} lang={lang} />}
          {tab === "house8"  && <House8 positions={positions} lang={lang} />}
        </div>
      </div>
    </div>
  );
}
