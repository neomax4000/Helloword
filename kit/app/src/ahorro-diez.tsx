// AHORRO-DIEZ — T14 de la semana de pruebas (1 dic 2026): PAREJA GEMELA de T01 (reto52) y T10 (hormiga-cafe)
// Se repite: cuenta en vivo · resultado primero · poco texto (solo números) · voz 3 · ~22 s.
// ÚNICA variable nueva: fondo/animación = mundo continuo HORIZONTAL (amanecer con sol que sube, colinas en paralaje,
// cámara que viaja a la derecha mientras caen 36 monedas, una por mes).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/ahorro-diez/words.json';
import {Backdrop, Captions, Chip, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeIO, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const AHORRO_TOTAL = blocks[blocks.length - 1].e + 0.28;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks);
const KEYS = ['CUARENTA', 'TRES', 'DOCE', 'DIEZ', 'MIL', 'DOSCIENTOS', 'CATORCE', 'CUATROCIENTOS', 'AÑOS', 'RENDIMIENTOS', 'COBRAS'];

const txt = (size: number, weight = 800, color: string = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

const PITCH = 84;
const COIN = 66;
const GROUND = 1130;
const xOf = (k: number) => (k - 1) * PITCH + PITCH / 2;
// instante en que cae cada moneda
const tCoin = (k: number) => {
  if (k <= 12) return lerp(T(22) - 0.1, T(30) - 0.2, (k - 1) / 11);
  return lerp(T(31) + 0.35, T(37) + 0.1, (k - 13) / 23);
};
const landed = (t: number) => {
  let n = 0;
  for (let k = 1; k <= 36; k++) if (t >= tCoin(k) + 0.14) n = k;
  return n;
};

/* ---------- cámara ---------- */
type K = {t: number; s: number; cx: number};
const OV: Omit<K, 't'> = {s: 0.36, cx: 18 * PITCH};
const KF: K[] = [
  {t: 0, ...OV},
  {t: T(8) + 0.6, ...OV},
  {t: T(21) - 0.2, s: 1.0, cx: xOf(1) + 90},
  {t: T(30), s: 0.95, cx: xOf(12) + 60},
  {t: T(33), s: 0.8, cx: xOf(14) + 120},
  {t: T(37) + 0.2, s: 0.55, cx: xOf(34) + 60},
  {t: T(38) + 1.1, ...OV},
  {t: 99, ...OV},
];
const cam = (t: number) => {
  if (t <= KF[0].t) return KF[0];
  for (let i = 0; i < KF.length - 1; i++) {
    const a = KF[i];
    const b = KF[i + 1];
    if (t < b.t) {
      const p = easeIO((t - a.t) / Math.max(0.001, b.t - a.t));
      return {t, s: lerp(a.s, b.s, p), cx: lerp(a.cx, b.cx, p)};
    }
  }
  return KF[KF.length - 1];
};

/* ---------- cielo: amanecer con sol que sube y colinas en paralaje ---------- */
const Sky: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const c = cam(t);
  const k = cl(t / AHORRO_TOTAL);
  const sunY = lerp(1290, 750, easeOut(k));
  const hills = (px: number, base: number, amp: number, col: string, ph: number) => {
    const off = -c.cx * c.s * px;
    let d = `M -400 ${base + 400}`;
    for (let x = -400; x <= 1500; x += 40) d += ` L ${x} ${base + Math.sin((x - off) / 170 + ph) * amp + Math.sin((x - off) / 61 + ph * 2) * amp * 0.3}`;
    d += ` L 1500 ${base + 400} Z`;
    return <path d={d} fill={col} />;
  };
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 540 - 260, top: sunY - 260, width: 520, height: 520, borderRadius: 999, background: 'radial-gradient(circle, #FFE9A8 0%, #FFC247 38%, rgba(255,150,60,0.0) 70%)', opacity: 0.85}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {hills(0.05, 910, 40, 'rgba(120,40,40,0.55)', 1)}
        {hills(0.12, 1010, 55, 'rgba(70,24,40,0.75)', 3)}
        {hills(0.22, 1095, 34, 'rgba(24,10,28,0.92)', 5)}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- el mundo: fila de 36 monedas ---------- */
const World: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const c = cam(t);
  const n = landed(t);
  const hookLit = t < T(9) + 0.2;
  const coins = Array.from({length: 36}, (_, i) => i + 1);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transform: `translate(${540 - c.cx * c.s}px, ${GROUND}px) scale(${c.s})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: -1500, top: 0, width: 6000, height: 8, background: 'rgba(255,255,255,0.55)'}} />
      <div style={{position: 'absolute', left: -1500, top: 8, width: 6000, height: 500, background: 'linear-gradient(180deg, rgba(0,0,0,0.5), transparent)'}} />
      {coins.map((k) => {
        const tk = tCoin(k);
        const isOver = t < T(9) + 0.6; // vista general al inicio: ya están todas
        const shown = isOver || t >= tk;
        if (!shown) return null;
        const p = isOver ? 1 : spr(f, tk, 11, 170, 0.8);
        const y = -(COIN / 2) - (1 - p) * 700;
        const fade = isOver && t > T(8) ? 1 - easeIO(prog(t, T(8) + 0.1, T(8) + 0.6)) : 1;
        if (isOver && fade <= 0.02) return null;
        return (
          <div key={k} style={{position: 'absolute', left: xOf(k) - COIN / 2, top: y - COIN / 2, width: COIN, height: COIN, borderRadius: 999, background: 'radial-gradient(circle at 35% 30%, #FFE9A8, #FFC247 55%, #E59A12)', border: `5px solid ${P.amberDeep}`, boxSizing: 'border-box', boxShadow: hookLit ? '0 0 30px rgba(255,194,71,0.6)' : '0 6px 10px rgba(0,0,0,0.45)', opacity: fade, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{...txt(34, 800, P.amberDeep, 0)}}>$</div>
          </div>
        );
      })}
      {/* banderas de cada año */}
      {[12, 24, 36].map((k, i) => {
        const on = n >= k && t >= T(22);
        if (!on) return null;
        const p = spr(f, tCoin(k) + 0.14, 10, 200, 0.6);
        return (
          <div key={k} style={{position: 'absolute', left: xOf(k) - 170, top: -300, width: 340, opacity: cl(p * 2), transform: `translateY(${(1 - p) * 40}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{...txt(64, 800, P.ink, 0), background: P.white, borderRadius: 22, padding: '8px 26px', boxShadow: '0 14px 24px rgba(0,0,0,0.4)'}}>{'AÑO ' + (i + 1)}</div>
            <div style={{width: 6, height: 190, background: 'rgba(255,255,255,0.8)'}} />
          </div>
        );
      })}
    </div>
  );
};

/* ---------- contador fijo (solo números) ---------- */
const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const n = landed(t);
  let node: React.ReactNode;
  let color: string = P.amber;
  let size = 190;
  let a = 0;
  let small = '';
  if (t < T(9)) {
    node = '$43,200';
  } else if (t < T(16)) {
    node = '$12,000';
    small = 'AL MES';
    a = T(9);
    color = P.white;
    size = 170;
  } else if (t < T(23)) {
    node = '10 % = $1,200';
    a = T(16);
    color = P.mint;
    size = 112;
  } else if (t < T(31)) {
    node = '$' + fmt(1200 * Math.max(1, n));
    small = '1,200 × 12';
    a = T(23);
  } else if (t < T(38) + 0.9) {
    node = '$' + fmt(1200 * Math.max(12, n));
    small = n >= 36 ? '× 36 MESES' : '';
    a = T(31);
  } else if (t < T(53)) {
    node = '$43,200';
    a = T(38) + 0.9;
  } else {
    node = '$43,200';
    a = 0;
  }
  const hook = t < 0.6 ? lerp(1.08, 1, easeOut(t / 0.6)) : 1;
  const punch = a > 0 ? spr(f, a, 8, 240, 0.55) : 1;
  return (
    <div style={{...center(200), flexDirection: 'column', alignItems: 'center', transform: `scale(${hook * lerp(1.1, 1, punch)})`}}>
      <div style={{...txt(size, 800, color, -0.04), textShadow: '0 20px 60px rgba(0,0,0,0.55)'}}>{node}</div>
      {small && <div style={{marginTop: 12}}><Chip bg="rgba(255,255,255,0.16)" size={30}>{small}</Chip></div>}
    </div>
  );
};

const Extras: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const q = t >= T(56);
  const qp = spr(f, T(56), 12, 200, 0.6);
  const d = t >= T(43) && t < T(53);
  return (
    <>
      {d && (
        <div style={{...center(520), opacity: cl(spr(f, T(43), 12, 200, 0.6) * 2)}}>
          <Chip bg={P.white} color={P.ink} size={32}>DÍA DE PAGO → $1,200</Chip>
        </div>
      )}
      {q && (
        <div style={{...center(1216), opacity: cl(qp * 2), transform: `translateY(${(1 - qp) * 40}px)`}}>
          <Chip bg={P.amber} color={P.ink} size={34}>¿CUÁNTO SERÍA EL TUYO?</Chip>
        </div>
      )}
    </>
  );
};

const MOOD_AT = [{at: 0, mood: 'ember'}];

export const AhorroDiezMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: P.ink}}>
    <Backdrop moods={MOOD_AT} />
    <Sky />
    <World />
    <Counter />
    <Grain />
    <Frame serie="AHORRO · 10 %" total={AHORRO_TOTAL} nota="Contenido educativo, no es recomendación de inversión. Cuenta hipotética: $12,000 × 10 % × 36 meses = $43,200, sin rendimientos." />
    <Extras />
    <Captions groups={groups} keys={KEYS} />
    {audio && <Audio src={staticFile('ahorro-diez/voz_mix.wav')} />}
  </AbsoluteFill>
);

export const AhorroDiezCover: React.FC = () => (
  <AbsoluteFill style={{background: P.ink}}>
    <Backdrop moods={MOOD_AT} />
    <div style={{...center(240), ...txt(220, 800, P.amber, -0.04)}}>$43,200</div>
    <div style={{...center(520)}}>
      <Chip bg="rgba(255,255,255,0.16)" size={40}>EL 10 % DE TU SUELDO</Chip>
    </div>
    <div style={{position: 'absolute', left: 70, top: 880, width: 940, display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center'}}>
      {Array.from({length: 36}, (_, i) => (
        <div key={i} style={{width: 120, height: 120, borderRadius: 999, background: 'radial-gradient(circle at 35% 30%, #FFE9A8, #FFC247 55%, #E59A12)', border: `7px solid ${P.amberDeep}`, boxSizing: 'border-box', opacity: 0.95}} />
      )).slice(0, 18)}
    </div>
    <Grain />
  </AbsoluteFill>
);
