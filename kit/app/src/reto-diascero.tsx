// RETO 6 · 2 ene 2027 · 12:00 · SIN noticia · duelo A vs B (Días cero creciente: mes 1 = 1 día × $200 vs mes 12 = 12 días × $2,400; año = 78 días × $200 = $15,600) · familia A · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/reto-diascero/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const RDZ_TOTAL = blocks[blocks.length - 1].e + 2.9;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 17, 3);
const KEYS = ['QUINCE', 'SEISCIENTOS', 'CERO', 'DOSCIENTOS', 'CUATROCIENTOS', 'SETENTA', 'OCHO', 'DOCE'];
const T_A = T(19);
const T_B = T(26);
const T_SUM = T(35);
const T_ASK = T(41) + 0.2;
const MOOD_AT = [
  {at: 0, mood: 'forest'},
  {at: T(10), mood: 'navy'},
  {at: T_B, mood: 'plum'},
  {at: T_SUM, mood: 'forest'},
];

const Top: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let big = '$15,600';
  let col: string = P.mint;
  let sub = 'EN UN AÑO · DÍAS CERO';
  let pill = 'RETO 6 · DÍAS CERO';
  if (t >= T(10) && t < T_A) { big = '$0'; col = P.white; sub = 'UN DÍA CERO = NO GASTAR NADA'; pill = 'LA REGLA'; }
  else if (t >= T_A && t < T_B) { big = '$200'; col = P.amber; sub = 'MES 1 · 1 DÍA CERO'; pill = 'EMPIEZAS CON UNO'; }
  else if (t >= T_B && t < T_SUM) { big = '$2,400'; col = P.amber; sub = 'MES 12 · 12 DÍAS CERO'; pill = 'TERMINAS CON DOCE'; }
  else if (t >= T_SUM) { pill = 'EL AÑO COMPLETO'; sub = '78 DÍAS × $200'; }
  const pulse = t >= T_SUM && t < T_SUM + 0.7 ? 1 + 0.06 * Math.sin(prog(t, T_SUM, T_SUM + 0.7) * Math.PI) : 1;
  const hook = t < T(10);
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>{pill}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 410, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: '-0.03em', color: col, textShadow: '0 0 55px rgba(255,255,255,0.22)', transform: `scale(${pulse})`}}>{big}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 650, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{sub}</div>
      {(hook || (t >= T(10) && t < T_A)) && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: hook ? 60 : 46, color: hook ? P.amber : P.white}}>{hook ? 'sin gastar ciertos días' : 'base: gastas $200 al día'}</div>}
    </>
  );
};

const Card: React.FC<{x: number; at: number; n: number; mes: string; amt: string; col: string}> = ({x, at, n, mes, amt, col}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < at - 0.05 || t >= T_ASK) return null;
  const s = spr(f, at, 12, 220, 0.5);
  const sum = t >= T_SUM;
  return (
    <div style={{position: 'absolute', left: x, top: 800 + (1 - cl(s)) * 40, width: 400, height: 400, opacity: cl(s * 2), borderRadius: 28, background: 'rgba(255,255,255,0.10)', border: `3px solid ${sum ? P.mint : 'rgba(255,255,255,0.28)'}`, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 0, width: 400, top: 16, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: '0.08em', color: P.mute}}>{mes}</div>
      {Array.from({length: 12}).map((_, j) => {
        const on = j < n;
        const c = f / FPS - (at + 0.25 + j * 0.06);
        const pop = on ? cl(spr(f, at + 0.25 + j * 0.06, 8, 260, 0.5)) : 1;
        return (
          <div key={j} style={{position: 'absolute', left: 25 + (j % 4) * 90, top: 80 + Math.floor(j / 4) * 80, width: 80, height: 70, borderRadius: 14, boxSizing: 'border-box', background: on && c > -0.02 ? (sum ? P.mint : P.amber) : 'rgba(255,255,255,0.12)', border: on && c > -0.02 ? 'none' : '3px dashed rgba(255,255,255,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: P.ink, transform: `scale(${on ? 0.6 + 0.4 * pop : 1})`}}>{on && c > -0.02 ? '$0' : ''}</div>
        );
      })}
      <div style={{position: 'absolute', left: 0, width: 400, top: 322, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: sum ? P.mint : col}}>{amt}</div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T_ASK) return null;
  const k = spr(f, T_ASK, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 820, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Cuántos días cero<br />te animas a hacer<br />este mes?<br />Comenta el número</div>
      <div style={{marginTop: 22, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.amber}}>#RetoDiasCero</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin intereses: gasto de $200 al día; 1 + 2 + … + 12 = 78 días cero × $200 = $15,600.';

export const RDZMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Top />
      <Card x={70} at={T_A} n={1} mes="MES 1" amt="$200" col={P.amber} />
      <Card x={500} at={T_B} n={12} mes="MES 12" amt="$2,400" col={P.amber} />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1290} />
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={RDZ_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('reto-diascero/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const RDZCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 200, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$15,600</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>en un año</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 710, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber, whiteSpace: 'nowrap'}}>con días cero</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 850, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>Reto 6 · Días cero</div>
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
