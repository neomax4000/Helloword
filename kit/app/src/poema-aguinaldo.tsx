// POEMA DEL AGUINALDO — poema de Brandon, voz Diana (ElevenLabs), medidor que se vacía verso por verso.
// Aplica lo que mejor funcionó en la semana de pruebas (T01/T10: cuenta en vivo + poco texto + solo números,
// resultado primero en el cuadro 0, sin silencio inicial, pregunta ESCRITA al final, cierre en bucle: termina en 100 %).
// Todo dibujado en Remotion: sin fotos, sin marcas, sin cifras en pesos.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/poema-aguinaldo/words.json';
import {Brand, BrandT, Captions, FONT, FPS, Frame, Grain, Wd, buildGroups, cl, easeIO, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const POEMA_TOTAL = blocks[blocks.length - 1].e + 2.3;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['AGUINALDO', 'GASTAN', 'NAVIDAD', 'REGALOS', 'ENERO', 'CUÍDALO', 'PRESUPUESTO', 'RÁPIDO', 'GASTADERO'];

const BG = '#0A0F2E';
const GOLD = '#FFC247';
const RED = '#FF5468';
const GREEN = '#3DE8A0';
const AMBER = '#FFB020';
const BR: BrandT = {accent: GOLD, accentDeep: '#E59A12', logo: false};

/* ---------- el medidor: porcentaje de aguinaldo que queda ---------- */
const KF: [number, number][] = [
  [0, 100], [T(10) - 0.02, 100], [blocks[0].e, 80], [blocks[1].s, 80], [blocks[1].e, 56],
  [blocks[3].s, 56], [blocks[3].e, 46], [blocks[4].s, 46], [blocks[4].e, 28],
  [blocks[5].s, 28], [blocks[5].e, 9], [blocks[6].s, 9], [blocks[6].e, 4],
  [blocks[7].s, 4], [blocks[7].e, 0], [T(106) - 0.1, 0], [T(113) + 0.3, 100],
];
const pct = (t: number) => {
  if (t <= KF[0][0]) return KF[0][1];
  for (let i = 1; i < KF.length; i++) {
    if (t <= KF[i][0]) {
      const [a, pa] = KF[i - 1];
      const [b, pb] = KF[i];
      return lerp(pa, pb, easeIO(prog(t, a, b)));
    }
  }
  return KF[KF.length - 1][1];
};
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const x = hex(a);
  const y = hex(b);
  return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], cl(k)))).join(',')})`;
};
const levelColor = (p: number) => (p > 55 ? mix(AMBER, GREEN, (p - 55) / 45) : mix(RED, AMBER, p / 55));

/* ---------- etiquetas escritas (una a la vez) ---------- */
const EVENTS: {t: number; label: string; color: string; ink: string}[] = [
  {t: 0, label: 'TU AGUINALDO', color: GOLD, ink: '#1A1200'},
  {t: T(10) - 0.05, label: 'SE ESCAPA', color: RED, ink: '#fff'},
  {t: T(62) - 0.05, label: 'SE VA RÁPIDO', color: RED, ink: '#fff'},
  {t: T(74) - 0.05, label: 'NAVIDAD', color: RED, ink: '#fff'},
  {t: T(77) - 0.05, label: 'REGALOS', color: RED, ink: '#fff'},
  {t: T(97) - 0.05, label: 'CUESTA DE ENERO', color: RED, ink: '#fff'},
  {t: T(101) - 0.05, label: 'NO ES UN REGALO', color: GOLD, ink: '#1A1200'},
  {t: T(106) - 0.05, label: 'CUÍDALO', color: GREEN, ink: '#04170F'},
  {t: T(109) - 0.05, label: 'PRESUPUESTO', color: GREEN, ink: '#04170F'},
  {t: T(111) - 0.05, label: 'PLAN DE GASTOS', color: GREEN, ink: '#04170F'},
];
const ASK_AT = T(114) - 0.1;

/* ---------- geometría ---------- */
const GX = 110;
const GW = 290;
const GB = 1190; // base del medidor
const GH = 860; // alto útil

const Coin: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    <circle cx={30} cy={30} r={27} fill={GOLD} stroke="#FFE9A8" strokeWidth={4} />
    <circle cx={30} cy={30} r={18} fill="none" stroke="#E59A12" strokeWidth={4} />
    <path d="M30,18 L30,42 M24,24 Q30,18 36,24 M24,36 Q30,42 36,36" stroke="#E59A12" strokeWidth={3.5} fill="none" strokeLinecap="round" />
  </svg>
);
const Gift: React.FC<{size: number; c: string}> = ({size, c}) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <rect x={10} y={32} width={60} height={42} rx={6} fill={c} stroke="#fff" strokeWidth={4} />
    <rect x={6} y={22} width={68} height={16} rx={5} fill={c} stroke="#fff" strokeWidth={4} />
    <rect x={35} y={22} width={10} height={52} fill="#fff" />
    <path d="M40,22 Q22,2 28,16 M40,22 Q58,2 52,16" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
  </svg>
);

const Particles: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < 190; i++) {
    const te = i * 0.24;
    if (t < te || t > te + 1.7) continue;
    const dp = pct(te) - pct(te + 0.24);
    const gift = te > T(73) && te < T(79);
    if (dp < 0.7 && !gift) continue;
    const u = (t - te) / 1.7;
    const y0 = GB - (pct(te) / 100) * GH + 30;
    const x = GX + GW + 20 + u * 560 + Math.sin(i * 1.7) * 26;
    const y = y0 + 60 - 110 * u + 560 * u * u + Math.cos(i * 2.3) * 24;
    const rot = u * 260 * (i % 2 ? 1 : -1);
    out.push(
      <div key={i} style={{position: 'absolute', left: x, top: y, opacity: 1 - u * u, transform: `rotate(${rot}deg)`}}>
        {gift ? <Gift size={110} c={i % 2 ? RED : '#7A5CFF'} /> : <Coin size={64} />}
      </div>,
    );
  }
  return <>{out}</>;
};

const Gauge: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = pct(t);
  const col = levelColor(p);
  const fillH = Math.max(0, (p / 100) * GH);
  const pulse = easeOut(prog(t, T(31), T(31) + 0.9));
  const glow = pulse > 0 && pulse < 1 ? 1 - pulse : 0;
  const refill = t > T(106) - 0.1;
  const wob = Math.sin(t * 5) * 3;
  return (
    <>
      {/* cápsula */}
      <div style={{position: 'absolute', left: GX, top: GB - GH - 14, width: GW, height: GH + 28, borderRadius: 150, background: 'rgba(255,255,255,0.06)', border: '5px solid rgba(255,255,255,0.28)', boxShadow: `0 0 ${40 + glow * 90}px rgba(255,194,71,${0.12 + glow * 0.6})`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, height: fillH, background: `linear-gradient(180deg, ${col}, ${mix('#000000', '#FFFFFF', 0.0)} 280%)`, filter: `drop-shadow(0 0 30px ${col})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: -10 + wob * 0.3, height: 26, background: 'rgba(255,255,255,0.35)', borderRadius: 20}} />
        </div>
        {[25, 50, 75].map((g) => (
          <div key={g} style={{position: 'absolute', left: 0, width: 70, bottom: 14 + (g / 100) * GH, height: 4, background: 'rgba(255,255,255,0.5)'}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: GX, width: GW, top: GB - GH - 76, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.7)'}}>DICIEMBRE</div>
      <div style={{position: 'absolute', left: GX, width: GW, top: GB + 36, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.7)'}}>ENERO</div>
      {refill && p >= 99 && <div style={{position: 'absolute', left: GX + GW / 2 - 60, top: GB - GH + 40, opacity: 0.9}}><Coin size={120} /></div>}
      {/* número grande */}
      <div style={{position: 'absolute', left: 450, top: GB - GH - 20, width: 560, fontFamily: FONT, fontWeight: 800, color: col, lineHeight: 1, textShadow: `0 0 50px ${col}`, whiteSpace: 'nowrap'}}>
        <span style={{fontSize: 290, letterSpacing: '-0.04em'}}>{Math.round(p)}</span>
        <span style={{fontSize: 130, marginLeft: 6}}>%</span>
      </div>
      <div style={{position: 'absolute', left: 456, top: GB - GH + 300, fontFamily: FONT, fontWeight: 600, fontSize: 36, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.65)'}}>DE TU AGUINALDO</div>
    </>
  );
};

const Tag: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t >= ASK_AT) return null;
  let ev = EVENTS[0];
  EVENTS.forEach((e) => {
    if (t >= e.t) ev = e;
  });
  const k = spr(f, ev.t, 12, 230, 0.55);
  return (
    <div style={{position: 'absolute', left: 450, top: 820, transform: `scale(${lerp(0.6, 1, k)}) rotate(${lerp(-4, 0, k)}deg)`, transformOrigin: '0 50%', opacity: cl(k * 2)}}>
      <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: ev.label.length > 13 ? 50 : 62, letterSpacing: '0.02em', color: ev.ink, background: ev.color, borderRadius: 26, padding: '14px 36px', boxShadow: `0 0 50px ${ev.color}88`, whiteSpace: 'nowrap'}}>{ev.label}</div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < ASK_AT) return null;
  const k = spr(f, ASK_AT, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 450, width: 540, top: 780, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.1, color: '#1A1200', background: GOLD, borderRadius: 30, padding: '26px 32px', boxShadow: '0 0 60px rgba(255,194,71,0.5)'}}>¿En qué se te va primero el aguinaldo?</div>
    </div>
  );
};

/* ---------- fondo: noche con destellos que caen lento ---------- */
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill style={{background: 'radial-gradient(1000px 900px at 30% 60%, rgba(255,194,71,0.13), transparent 70%), radial-gradient(900px 900px at 85% 15%, rgba(120,80,255,0.16), transparent 70%)'}} />
      {Array.from({length: 38}).map((_, i) => {
        const x = (i * 197) % 1080;
        const sp = 0.5 + (i % 5) * 0.22;
        const y = ((i * 311 + f * sp * 2.2) % 2100) - 100;
        const s = 4 + (i % 4) * 2;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: 99, background: 'rgba(255,255,255,0.45)', opacity: 0.25 + (i % 3) * 0.2}} />;
      })}
      <AbsoluteFill style={{background: 'radial-gradient(1300px 1800px at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};

export const PoemaAguinaldoMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={BR}>
    <AbsoluteFill style={{background: BG}}>
      <Bg />
      <Gauge />
      <Particles />
      <Tag />
      <Ask />
      <Captions groups={groups} keys={KEYS} y={1300} />
      <Frame serie="FINANZAS FÁCILES · POEMA" total={POEMA_TOTAL} nota="Poema de Brandon Ramírez, voz sintética. Contenido educativo, no es recomendación de inversión. Porcentajes ilustrativos." />
      <Grain />
      {audio && <Audio src={staticFile('poema-aguinaldo/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const PoemaAguinaldoCover: React.FC = () => (
  <Brand value={BR}>
    <AbsoluteFill style={{background: BG}}>
      <Bg />
      <div style={{position: 'absolute', left: 90, top: 250, width: 300, height: 760, borderRadius: 150, background: 'rgba(255,255,255,0.06)', border: '5px solid rgba(255,255,255,0.28)', overflow: 'hidden', boxShadow: '0 0 80px rgba(255,194,71,0.3)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '38%', background: `linear-gradient(180deg, ${RED}, #FF8A5C)`}} />
      </div>
      <div style={{position: 'absolute', left: 430, top: 300, fontFamily: FONT, fontWeight: 800, fontSize: 190, color: GOLD, lineHeight: 1, textShadow: `0 0 50px ${GOLD}`, whiteSpace: 'nowrap'}}>100 →</div>
      <div style={{position: 'absolute', left: 430, top: 500, fontFamily: FONT, fontWeight: 800, fontSize: 250, color: RED, lineHeight: 1, textShadow: `0 0 50px ${RED}`}}>0 %</div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1090, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 92, color: '#fff', lineHeight: 1.05, whiteSpace: 'nowrap'}}>El poema del aguinaldo</div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1240, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: GOLD}}>de diciembre a enero</div>
    </AbsoluteFill>
  </Brand>
);
