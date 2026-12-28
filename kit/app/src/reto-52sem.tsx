// RETO 3 · 28 dic 2026 · 12:00 · SIN noticia · cuenta en vivo (semana n apartas $10 × n; semana 52 = $520; año = $13,780) · familia A · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/reto-52sem/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const R52S_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['DIEZ','TRECE','MIL','SETECIENTOS','OCHENTA','CINCUENTA','DOS','SEMANAS','SEMANA','DOSCIENTOS','QUINIENTOS','VEINTE','SÚMALAS'];
const MOOD_AT = [
  {at: 0, mood: 'forest'},
  {at: T(13), mood: 'navy'},
  {at: T(27), mood: 'plum'},
  {at: T(39), mood: 'forest'},
];
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const T_END = T(41);
const KNOTS: [number, number][] = [[T(28) + 0.2, 1], [T(32) + 0.05, 20], [T(33), 20], [T(36) + 0.1, 52]];
const wkAt = (t: number) => {
  if (t < KNOTS[0][0]) return t >= T(24) ? 1 : 0;
  for (let i = 1; i < KNOTS.length; i++) {
    if (t < KNOTS[i][0]) {
      const [t0, w0] = KNOTS[i - 1];
      const [t1, w1] = KNOTS[i];
      return Math.floor(lerp(w0, w1, (t - t0) / (t1 - t0)) + 1e-6);
    }
  }
  return 52;
};
const landAt = (k: number) => {
  const n = k + 1;
  if (n === 1) return T(24);
  for (let i = 1; i < KNOTS.length; i++) {
    const [t0, w0] = KNOTS[i - 1];
    const [t1, w1] = KNOTS[i];
    if (w1 > w0 && n <= w1 && n > w0) return t0 + ((n - w0) / (w1 - w0)) * (t1 - t0);
  }
  return KNOTS[KNOTS.length - 1][0];
};

const PITCH = 15.9;
const BASE = 1235;
const MAXH = 340;

const Top: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const hook = t < T(13) || t >= T_END;
  const intro = t >= T(13) && t < T(27);
  const counting = t >= T(27) && t < T(39);
  const fin = t >= T(39) && t < T_END;
  const wk = wkAt(t);
  const weekly = Math.max(wk, 1) * 10;
  const total = 5 * wk * (wk + 1);
  let big = '$13,780';
  let col: string = P.white;
  let sub = 'AL FINAL DEL AÑO · 52 SEMANAS';
  if (intro) { big = '$10'; col = P.amber; sub = 'SEMANA 1 · EMPIEZAS CON ESTO'; }
  if (counting) { big = money(weekly); col = P.amber; sub = `SEMANA ${Math.max(wk, 1)} · LO QUE APARTAS`; }
  if (fin) { big = money(lerp(520, 13780, easeOut(prog(t, T(39), T(40) + 0.3)))); col = P.mint; sub = 'SUMA DE LAS 52 SEMANAS'; }
  const pulse = fin && t < T(39) + 0.5 ? 1 + 0.06 * Math.sin(prog(t, T(39), T(39) + 0.5) * Math.PI) : 1;
  const pill = hook ? 'RETO 3 · 52 SEMANAS' : intro ? 'CADA SEMANA, $10 MÁS' : counting ? 'SEMANA × $10' : 'EL AÑO COMPLETO';
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>{pill}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 410, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: '-0.03em', color: col, textShadow: '0 0 55px rgba(255,255,255,0.22)', transform: `scale(${pulse})`}}>{big}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 650, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{sub}</div>
      {hook && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber}}>empezando con $10</div>}
      {intro && t >= T(21) && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.white, opacity: cl(prog(t, T(21), T(21) + 0.25))}}>+ $10 MÁS CADA SEMANA</div>}
      {counting && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: P.white}}>llevas {money(total)}</div>}
    </>
  );
};

const Bar: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t >= T_END - 0.05) return null;
  const left = 70 + k * PITCH;
  const h = (MAXH * (k + 1)) / 52;
  const at = landAt(k);
  if (t < at - 0.02) {
    return <div style={{position: 'absolute', left, top: BASE - h, width: 12, height: h, borderRadius: 4, border: '2px dashed rgba(255,255,255,0.2)', boxSizing: 'border-box'}} />;
  }
  const s = spr(f, at, 10, 240, 0.5);
  const fin = t >= T(39);
  const bg = fin ? `linear-gradient(180deg, ${P.mint} 0%, #1FB985 100%)` : `linear-gradient(180deg, ${P.amber} 0%, #E0A82E 100%)`;
  return <div style={{position: 'absolute', left, top: BASE - h * cl(s), width: 12, height: h * cl(s), borderRadius: 4, background: bg, boxShadow: '0 4px 10px rgba(0,0,0,0.35)'}} />;
};

const Tag: React.FC<{k: number; label: string; right?: boolean}> = ({k, label, right}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const at = landAt(k);
  if (t < at || t >= T_END - 0.05) return null;
  const s = spr(f, at, 10, 220, 0.6);
  const h = (MAXH * (k + 1)) / 52;
  const x = 70 + k * PITCH + 6;
  return (
    <div style={{position: 'absolute', top: BASE - h - 62, left: right ? undefined : x - 90, right: right ? 1080 - 900 : undefined, width: right ? undefined : 180, display: 'flex', justifyContent: right ? 'flex-end' : 'center', opacity: cl(s * 2), transform: `translateY(${(1 - s) * 20}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: P.ink, background: P.paper, borderRadius: 14, padding: '4px 14px', whiteSpace: 'nowrap', boxShadow: '0 8px 16px rgba(0,0,0,0.35)'}}>{label}</div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T_END - 0.05) return null;
  const k = spr(f, T_END, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 860, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Te animas?<br />Comenta tu semana</div>
      <div style={{marginTop: 22, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.amber}}>#Reto52Semanas</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin intereses: $10 × 1 + … + $10 × 52 = $13,780.';

export const R52SMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Top />
      {Array.from({length: 52}, (_, k) => <Bar key={k} k={k} />)}
      <Tag k={0} label="S1 · $10" />
      <Tag k={19} label="S20 · $200" />
      <Tag k={51} label="S52 · $520" right />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1290} />
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={R52S_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('reto-52sem/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const R52SCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 210, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$13,780</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>en un año</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 710, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber, whiteSpace: 'nowrap'}}>empezando con $10</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 850, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>Reto de las 52 semanas</div>
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
