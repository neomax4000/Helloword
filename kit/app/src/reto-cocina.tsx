// RETO 5 · 1 ene 2027 · 12:00 · SIN noticia · cuenta en vivo (cocina en casa gradual: base 4 pedidos/semana × $180; $180, $360, $540, $720 = $1,800) · familia A · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/reto-cocina/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const RCO_TOTAL = blocks[blocks.length - 1].e + 2.2;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 17, 3);
const KEYS = ['MIL', 'OCHOCIENTOS', 'CIENTO', 'OCHENTA', 'TRESCIENTOS', 'SESENTA', 'QUINIENTOS', 'CUARENTA', 'SETECIENTOS', 'VEINTE', 'UNA', 'MENOS'];
const T_SUM = T(34);
const T_ASK = T(37) + 0.15;
const MOOD_AT = [
  {at: 0, mood: 'forest'},
  {at: T(9), mood: 'navy'},
  {at: T(20), mood: 'plum'},
  {at: T_SUM, mood: 'forest'},
];
const ROWS = [
  {w: 20, v: 180, amt: 23},
  {w: 24, v: 360, amt: 27},
  {w: 28, v: 540, amt: 30},
  {w: 31, v: 720, amt: 33},
];
const money = (n: number) => '$' + n.toLocaleString('en-US');

const Top: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const hook = t < T(9);
  const intro = t >= T(9) && t < T(20);
  const sum = t >= T_SUM;
  let big = '$1,800';
  let col: string = P.mint;
  let sub = 'EN UN MES · COCINANDO EN CASA';
  let pill = 'RETO 5 · COCINA EN CASA';
  if (intro) { big = '$180'; col = P.amber; sub = 'CADA PEDIDO A DOMICILIO'; pill = 'LA REGLA'; }
  if (!hook && !intro && !sum) {
    let k = -1;
    for (let i = 0; i < ROWS.length; i++) if (t >= T(ROWS[i].amt) - 0.05) k = i;
    if (k < 0) { big = '$0'; col = P.white; sub = 'SEMANA 1 · EMPIEZA'; }
    else { big = money(ROWS[k].v); col = P.amber; sub = `AHORRO DE LA SEMANA ${k + 1}`; }
    pill = 'UN PEDIDO MENOS CADA SEMANA';
  }
  if (sum) { pill = 'EL MES COMPLETO'; sub = '180 + 360 + 540 + 720'; }
  const pulse = sum && t < T_SUM + 0.7 ? 1 + 0.06 * Math.sin(prog(t, T_SUM, T_SUM + 0.7) * Math.PI) : 1;
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>{pill}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 410, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: '-0.03em', color: col, textShadow: '0 0 55px rgba(255,255,255,0.22)', transform: `scale(${pulse})`}}>{big}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 650, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{sub}</div>
      {(hook || intro) && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: hook ? 60 : 46, color: hook ? P.amber : P.white}}>{hook ? 'sin dejar de comer' : 'base: 4 pedidos a la semana'}</div>}
    </>
  );
};

const Row: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const r = ROWS[i];
  if (t < T(r.w) - 0.05 || t >= T_ASK) return null;
  const s = spr(f, T(r.w), 12, 220, 0.5);
  const top = 800 + i * 118;
  const sum = t >= T_SUM;
  const done = i + 1; // pedidos evitados
  const amtIn = t >= T(r.amt);
  const k = amtIn ? spr(f, T(r.amt), 10, 240, 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: top + (1 - cl(s)) * 30, opacity: cl(s * 2), height: 100}}>
      <div style={{position: 'absolute', left: 0, top: 22, width: 120, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: P.mute}}>SEM {i + 1}</div>
      {[0, 1, 2, 3].map((j) => {
        const saved = j < done;
        const bg = saved ? (sum ? P.mint : P.amber) : 'rgba(255,255,255,0.14)';
        return (
          <div key={j} style={{position: 'absolute', left: 130 + j * 112, top: 8, width: 100, height: 84, borderRadius: 16, background: bg, border: saved ? 'none' : '3px dashed rgba(255,255,255,0.3)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: saved ? 24 : 30, whiteSpace: 'nowrap', color: saved ? P.ink : P.mute, boxShadow: saved ? '0 4px 10px rgba(0,0,0,0.35)' : 'none'}}>{saved ? 'EN CASA' : '$180'}</div>
        );
      })}
      <div style={{position: 'absolute', left: 590, width: 240, top: 6, textAlign: 'right', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: sum ? P.mint : P.white, opacity: cl(k * 2), transform: `scale(${0.85 + 0.15 * cl(k)})`}}>{money(r.v)}</div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T_ASK) return null;
  const k = spr(f, T_ASK, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 840, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Cuántos pedidos haces<br />a la semana?<br />Comenta el número</div>
      <div style={{marginTop: 22, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.amber}}>#RetoCocinaEnCasa</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin intereses: 4 pedidos por semana × $180; 1, 2, 3 y 4 pedidos menos = $180 + $360 + $540 + $720 = $1,800.';

export const RCOMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Top />
      {ROWS.map((_, i) => <Row key={i} i={i} />)}
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1290} />
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={RCO_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('reto-cocina/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const RCOCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 210, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$1,800</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>en un mes</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 710, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber, whiteSpace: 'nowrap'}}>cocinando en casa</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 850, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>Reto 5 · Cocina en casa</div>
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
