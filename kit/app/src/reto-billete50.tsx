// RETO 4 · 30 dic 2026 · 12:00 · SIN noticia · cuenta en vivo (2 billetes de $50 por semana × 52 semanas = $5,200) · familia A · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/reto-billete50/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const RB50_TOTAL = blocks[blocks.length - 1].e + 1.5;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 17, 3);
const KEYS = ['CINCO', 'MIL', 'DOSCIENTOS', 'CINCUENTA', 'BILLETES', 'BILLETE', 'CIEN', 'DOS', 'GUARDA'];
const MOOD_AT = [
  {at: 0, mood: 'forest'},
  {at: T(8), mood: 'navy'},
  {at: T(20), mood: 'plum'},
  {at: T(34), mood: 'forest'},
];
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const T_END = T(34);
const N = 104; // 2 por semana × 52
// billetes que ya cayeron en el tiempo t: 2 en «Dos por semana», luego cascada hasta 104 en «doscientos»
const KNOTS: [number, number][] = [[T(22), 2], [T(26), 2], [T(29), 26], [T(33) + 0.2, 104]];
const countAt = (t: number) => {
  if (t < KNOTS[0][0]) return 0;
  for (let i = 1; i < KNOTS.length; i++) {
    if (t < KNOTS[i][0]) {
      const [t0, c0] = KNOTS[i - 1];
      const [t1, c1] = KNOTS[i];
      return Math.floor(lerp(c0, c1, (t - t0) / (t1 - t0)) + 1e-6);
    }
  }
  return N;
};
const landAt = (k: number) => {
  const n = k + 1;
  if (n <= 2) return T(22) + 0.12 * k;
  for (let i = 1; i < KNOTS.length; i++) {
    const [t0, c0] = KNOTS[i - 1];
    const [t1, c1] = KNOTS[i];
    if (c1 > c0 && n > c0 && n <= c1) return t0 + ((n - c0) / (c1 - c0)) * (t1 - t0);
  }
  return KNOTS[KNOTS.length - 1][0];
};

const COLS = 13;
const W = 54, H = 40, GX = 8, GY = 8;
const LEFT = 96, TOP = 790;

const Top: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const hook = t < T(8);
  const intro = t >= T(8) && t < T(20);
  const counting = t >= T(20) && t < T(34);
  const fin = t >= T(33) + 0.3 && t < T_END;
  const c = countAt(t);
  let big = '$5,200';
  let col: string = P.white;
  let sub = 'AL AÑO · SOLO BILLETES DE $50';
  if (intro) { big = '$50'; col = P.amber; sub = 'UN BILLETE · NO LO GASTAS'; }
  if (counting) { big = money(c * 50); col = P.amber; sub = c <= 2 ? 'SEMANA 1 · 2 BILLETES' : `${Math.ceil(c / 2)} SEMANAS · ${c} BILLETES`; }
  if (fin) { big = '$5,200'; col = P.mint; sub = '52 SEMANAS · 104 BILLETES'; }
  const pulse = fin && t < T(33) + 0.9 ? 1 + 0.06 * Math.sin(prog(t, T(33) + 0.3, T(33) + 0.9) * Math.PI) : 1;
  const pill = hook ? 'RETO 4 · EL BILLETE DE $50' : intro ? 'LA REGLA' : counting ? 'DOS POR SEMANA' : 'EL AÑO COMPLETO';
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>{pill}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 410, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: '-0.03em', color: col, textShadow: '0 0 55px rgba(255,255,255,0.22)', transform: `scale(${pulse})`}}>{big}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 650, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{sub}</div>
      {hook && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber}}>sin tocar un billete</div>}
      {counting && !fin && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: P.white}}>{c <= 2 ? '2 × $50 = $100' : `${c} × $50`}</div>}
    </>
  );
};

const Bill: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t >= T_END - 0.05) return null;
  const col = k % COLS;
  const row = Math.floor(k / COLS);
  const left = LEFT + col * (W + GX);
  const top = TOP + row * (H + GY);
  const at = landAt(k);
  if (t < at - 0.02) {
    return <div style={{position: 'absolute', left, top, width: W, height: H, borderRadius: 8, border: '2px dashed rgba(255,255,255,0.18)', boxSizing: 'border-box'}} />;
  }
  const s = spr(f, at, 10, 240, 0.5);
  const fin = t >= T(33) + 0.3;
  const bg = fin ? `linear-gradient(180deg, ${P.mint} 0%, #1FB985 100%)` : `linear-gradient(180deg, ${P.amber} 0%, #E0A82E 100%)`;
  return (
    <div style={{position: 'absolute', left, top: top + (1 - cl(s)) * 24, width: W, height: H, borderRadius: 8, background: bg, opacity: cl(s * 2), boxShadow: '0 4px 10px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 22, color: P.ink}}>$50</div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T_END - 0.05) return null;
  const k = spr(f, T_END, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 840, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Cuántos billetes de $50<br />traes hoy?<br />Comenta el número</div>
      <div style={{marginTop: 22, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.amber}}>#RetoBillete50</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin intereses: 2 billetes × $50 × 52 semanas = $5,200.';

export const RB50Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Top />
      {Array.from({length: N}, (_, k) => <Bill key={k} k={k} />)}
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1290} />
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={RB50_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('reto-billete50/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const RB50Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 210, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$5,200</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>en un año</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 710, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber, whiteSpace: 'nowrap'}}>solo billetes de $50</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 850, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>Reto del billete de $50</div>
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
