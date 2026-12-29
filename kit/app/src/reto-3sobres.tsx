// RETO A · 29 dic 2026 · PRUEBA A/B LIMPIA «dilo como reto» · cuenta en vivo: $10,000 = $5,000 / $3,000 / $2,000 · familia A · voz 3
// D (12:00) abre con el dato; R (15:00) abre con «Este es el reto de los tres sobres:». Todo lo demás idéntico.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import dataD from '../public/reto-3sobres-d/words.json';
import dataR from '../public/reto-3sobres-r/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const HOLD = 1.0;
const mk = (data: any) => {
  const words = data.words as Wd[];
  const blocks = data.blocks as {s: number; e: number}[];
  return {words, blocks, end: blocks[blocks.length - 1].e};
};
const D = mk(dataD);
const R = mk(dataR);
export const R3R_TOTAL = R.end + HOLD;
export const R3D_TOTAL = R3R_TOTAL; // misma duración que R (±0.5 s): D alarga la tarjeta final

const KEYS = ['DIEZ', 'MIL', 'DOS', 'TRES', 'CINCO', 'SOBRES', 'AHORRO', 'AHORRAR', 'GUSTOS', 'NECESITAS'];
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Scene: React.FC<{v: 'D' | 'R'; audio: boolean}> = ({v, audio}) => {
  const M = v === 'D' ? D : R;
  const b = v === 'D' ? 0 : 8; // índice de «De» en la primera frase del cuerpo
  const T = (i: number) => M.words[b + i].s;
  const TOT = v === 'D' ? R3D_TOTAL : R3R_TOTAL;
  const groups = buildGroups(M.words, M.blocks, 22, 4);
  const f = useCurrentFrame();
  const t = f / FPS;
  const T_END = T(42);
  const hook = t < T(11);
  const sobres = t >= T(11) && t < T(28);
  const reparte = t >= T(28) && t < T(36);
  const fin = t >= T(36);
  const moods = [{at: 0, mood: 'forest'}, {at: T(11), mood: 'navy'}, {at: T(28), mood: 'plum'}, {at: T(36), mood: 'forest'}];

  let big = '$2,000';
  let col: string = P.mint;
  let sub = 'SE VAN DIRECTO AL AHORRO';
  let pill = v === 'R' ? 'ESTE ES EL RETO · 3 SOBRES' : 'DE CADA $10,000 AL MES';
  if (v === 'R' && t >= T(0)) pill = 'ESTE ES EL RETO · 3 SOBRES';
  if (v === 'R' && t >= T(0) && hook && t < T(0) + 0.01) pill = 'ESTE ES EL RETO · 3 SOBRES';
  if (sobres) { big = '$10,000'; col = P.white; sub = 'TU INGRESO DEL MES'; pill = 'LOS 3 SOBRES'; }
  if (reparte) { big = '$10,000'; col = P.amber; sub = 'ANTES DE GASTARLO, REPARTE'; pill = 'LOS 3 SOBRES'; }
  if (fin) { big = money(lerp(10000, 2000, easeOut(prog(t, T(36), T(36) + 0.5)))); col = P.mint; sub = 'AL AHORRO CADA MES'; pill = 'LOS 3 SOBRES'; }

  const env = [
    {x: 70, label: 'NECESIDADES', amt: 5000, at: T(13), c: P.paper, w: T(15)},
    {x: 360, label: 'GUSTOS', amt: 3000, at: T(19), c: P.paper, w: T(21)},
    {x: 650, label: 'AHORRO', amt: 2000, at: T(24), c: P.mint, w: T(26)},
  ];
  const envVisible = t < T_END - 0.05;
  const pulse = fin && t < T(36) + 0.6 ? 1 + 0.05 * Math.sin(prog(t, T(36), T(36) + 0.6) * Math.PI) : 1;
  const askT = T_END;
  const ak = spr(f, askT, 12, 200, 0.6);

  return (
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={moods} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>{pill}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 410, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: '-0.03em', color: col, textShadow: '0 0 55px rgba(255,255,255,0.22)', transform: `scale(${pulse})`}}>{big}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 650, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{sub}</div>
      {reparte && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: P.white}}>{'5,000 + 3,000 + 2,000'}</div>}
      {envVisible && env.map((e, i) => {
        const s = spr(f, Math.max(e.at, 0.01) * FPS / FPS, 10, 220, 0.6);
        const shown = t >= e.at - 0.02;
        const k = shown ? cl(s) : 0;
        const last = i === 2;
        const glow = last && (reparte || fin) ? '0 0 40px rgba(53,224,161,0.55)' : '0 14px 26px rgba(0,0,0,0.4)';
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: e.x, width: 260, top: 835, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: '0.08em', color: last ? P.mint : P.mute}}>{e.label}</div>
            <div style={{position: 'absolute', left: e.x, top: 885, width: 260, height: 300, borderRadius: 26, background: shown ? e.c : 'transparent', border: shown ? 'none' : '3px dashed rgba(255,255,255,0.25)', boxSizing: 'border-box', boxShadow: shown ? glow : 'none', transform: `translateY(${(1 - k) * 60}px) scale(${0.9 + 0.1 * k})`, opacity: shown ? cl(s * 2) : 1, overflow: 'hidden'}}>
              {shown && <>
                <div style={{position: 'absolute', left: 0, top: 0, width: 260, height: 130, background: 'rgba(0,0,0,0.12)', clipPath: 'polygon(0 0, 100% 0, 50% 100%)'}} />
                <div style={{position: 'absolute', left: 0, width: 260, top: 168, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 58, color: P.ink}}>{money(e.amt)}</div>
              </>}
            </div>
          </div>
        );
      })}
      {t >= askT - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 800, opacity: cl(ak * 2), transform: `translateY(${(1 - ak) * 40}px)`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Te animas?<br />Comenta tu sobre</div>
          <div style={{marginTop: 22, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.amber}}>#Reto3Sobres</div>
        </div>
      )}
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1290} />
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={TOT} nota={NOTA} />
      {audio && <Audio src={staticFile(v === 'D' ? 'reto-3sobres-d/voz_mix.wav' : 'reto-3sobres-r/voz_mix.wav')} />}
    </AbsoluteFill>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin intereses: ingreso $10,000 = $5,000 + $3,000 + $2,000.';

export const R3DMain: React.FC<{audio?: boolean}> = ({audio = true}) => <Brand value={CANAL}><Scene v="D" audio={audio} /></Brand>;
export const R3RMain: React.FC<{audio?: boolean}> = ({audio = true}) => <Brand value={CANAL}><Scene v="R" audio={audio} /></Brand>;

const Cover: React.FC<{v: 'D' | 'R'}> = ({v}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 210, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$2,000</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: P.white}}>de cada $10,000</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 710, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber, whiteSpace: 'nowrap'}}>{v === 'R' ? 'Este es el reto' : 'directo al ahorro'}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 850, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>Los 3 sobres</div>
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
export const R3DCover: React.FC = () => <Cover v="D" />;
export const R3RCover: React.FC = () => <Cover v="R" />;
