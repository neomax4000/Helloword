// RETOS · 31 dic 2026 · 12:00 · SIN noticia · «Elige tu reto 2027» (los 7, cuenta en vivo de menú) · familia A · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/reto-elige7/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const RE7_TOTAL = blocks[blocks.length - 1].e + 1.5;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 17, 3);
const KEYS = ['SIETE', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'ELIGE', 'MIL', 'CERO'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(7), mood: 'forest'},
  {at: T(24), mood: 'plum'},
  {at: T(49), mood: 'navy'},
];
const T_ASK = T(63) - 0.1;

// [palabra donde entra la fila, palabra de la cifra, nombre, cifra, detalle]
const ROWS: [number, number, string, string, string][] = [
  [7, 11, 'Cero gastos hormiga', '$16,425', '$45 al día × 365 días'],
  [15, 20, '52 semanas', '$13,780', '$10 × número de semana'],
  [24, 28, 'Los 3 sobres', '$2,000', 'al mes, de $10,000'],
  [32, 37, 'El billete de $50', '$5,200', '2 por semana × 52'],
  [40, 44, 'Cocina en casa', '$720', 'a la semana · 4 pedidos de $180'],
  [49, 52, 'Días cero', '$15,600', '78 días × $200'],
  [55, 60, '1 % más', '$7,800', 'de $10,000 de ingreso'],
];
const ROW_H = 104, GAP = 8, TOP = 430;

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const out = 1 - prog(t, T(7) - 0.1, T(7) + 0.25);
  if (out <= 0) return null;
  const k = spr(f, 0.05, 12, 190, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 520, opacity: out * cl(k * 2), transform: `scale(${0.85 + 0.15 * k})`}}>
      <div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 420, lineHeight: 1, letterSpacing: '-0.04em', color: P.amber, textShadow: '0 0 70px rgba(255,194,71,0.35)'}}>7</div>
      <div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 76, color: P.white, marginTop: 6}}>retos para 2027</div>
      <div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.18em', color: P.mute, marginTop: 18}}>CADA UNO CON SU CUENTA</div>
    </div>
  );
};

const Row: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const [wIn, wFig, name, fig, det] = ROWS[i];
  const at = T(wIn);
  if (t < at - 0.02) return null;
  const nextAt = i + 1 < ROWS.length ? T(ROWS[i + 1][0]) : T_ASK;
  const s = spr(f, at, 13, 210, 0.55);
  const active = t < nextAt;
  const askDim = t >= T_ASK ? 0.28 : 1;
  const figAt = T(wFig);
  const fk = spr(f, figAt, 9, 260, 0.5);
  const showFig = t >= figAt - 0.02;
  const top = TOP + i * (ROW_H + GAP);
  const bg = active ? 'linear-gradient(180deg, #FFD36E 0%, #FFC247 100%)' : 'rgba(255,255,255,0.12)';
  const tx = active ? P.ink : P.white;
  const sub = active ? 'rgba(10,15,31,0.7)' : P.mute;
  return (
    <div style={{position: 'absolute', left: 70 + (1 - cl(s)) * 70, width: 830, top, height: ROW_H, opacity: cl(s * 2) * askDim, borderRadius: 26, background: bg, border: active ? '3px solid #FFE3A0' : '2px solid rgba(255,255,255,0.22)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 26px', boxShadow: active ? '0 10px 34px rgba(255,194,71,0.3)' : 'none'}}>
      <div style={{width: 66, height: 66, borderRadius: 33, background: active ? P.ink : P.amber, color: active ? P.amber : P.ink, fontFamily: FONT, fontWeight: 800, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto'}}>{i + 1}</div>
      <div style={{marginLeft: 22, flex: 1, minWidth: 0}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: tx, whiteSpace: 'nowrap', lineHeight: 1.05}}>{name}</div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 25, color: sub, whiteSpace: 'nowrap', marginTop: 5}}>{det}</div>
      </div>
      {showFig && <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: active ? P.ink : P.mint, transform: `scale(${0.7 + 0.3 * cl(fk, 0, 1.15)})`, transformOrigin: 'right center', whiteSpace: 'nowrap'}}>{fig}</div>}
    </div>
  );
};

const Pill: React.FC = () => (
  <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>ELIGE TU RETO 2027</div>
  </div>
);

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T_ASK - 0.02) return null;
  const k = spr(f, T_ASK, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 650, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 62, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(10,15,31,0.86)', border: '3px solid rgba(255,255,255,0.35)', borderRadius: 30, padding: '28px 30px'}}>¿Cuál eliges?<br />Comenta el número<br /><span style={{color: P.amber}}>del 1 al 7</span></div>
      <div style={{marginTop: 22, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.amber, textShadow: '0 2px 12px rgba(0,0,0,0.6)'}}>#RetosFinancieros2027</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplos hipotéticos sin intereses ni rendimientos; cifras al año salvo que se indique.';

export const RE7Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Pill />
      <Hook />
      {ROWS.map((_, i) => <Row key={i} i={i} />)}
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1290} />
      <Frame serie="FINANZAS FÁCILES · RETOS" total={RE7_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('reto-elige7/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const RE7Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'navy'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 400, color: P.amber, letterSpacing: '-0.04em', lineHeight: 1}}>7</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 780, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: P.white}}>retos para 2027</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 910, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 56, color: P.mint, whiteSpace: 'nowrap'}}>¿Cuál eliges?</div>
      <Frame serie="FINANZAS FÁCILES · RETOS" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
