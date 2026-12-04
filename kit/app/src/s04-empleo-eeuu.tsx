// S04 · Semana de pruebas 2 · 4 dic 2026 · 19:00 · CON noticia (reporte de empleo de EE.UU., BLS)
// Estructura: cuenta en vivo (3 + 144 − 6 = 141 mil vs 201 mil al ritmo del año) + puente a México (+36.8 % exportaciones no petroleras) · 30 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s04-empleo-eeuu/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S04_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['SEIS', 'MIL', 'MENOS', 'SUMAN', 'EMPLEOS', 'RITMO', 'SETENTA', 'OCHO', 'IMPORTA', 'OCTUBRE'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(8), mood: 'steel'},
  {at: T(27), mood: 'ember'},
  {at: T(52), mood: 'forest'},
  {at: T(71), mood: 'navy'},
];
const fmt = (n: number) => (n < 0 ? '−' : '') + '$'.slice(0, 0) + Math.abs(Math.round(n)).toLocaleString('en-US');

// ventana de opacidad: entra en a, sale en b
const win = (t: number, a: number, b: number) => cl(prog(t, a, a + 0.18)) * (1 - cl(prog(t, b - 0.18, b)));
const X = {left: 70, width: 830} as const;

const Hook: React.FC<{a: number; b: number; first?: boolean}> = ({a, b, first}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = first && t < b - 0.18 ? 1 : win(t, a, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', ...X, top: 330, opacity: o, textAlign: 'center', fontFamily: FONT}}>
      <div style={{display: 'inline-block', fontWeight: 700, fontSize: 32, letterSpacing: '0.16em', color: P.white, background: 'rgba(255,255,255,0.14)', border: '2px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '10px 30px'}}>EE.UU. · REPORTE DE EMPLEO · NOV</div>
      <div style={{fontWeight: 800, fontSize: 250, lineHeight: 1, marginTop: 40, color: P.coral, letterSpacing: '-0.03em', textShadow: '0 0 70px rgba(255,90,95,0.4)'}}>−6,000</div>
      <div style={{fontWeight: 700, fontSize: 38, letterSpacing: '0.2em', color: P.mute, marginTop: 6}}>EMPLEOS EN UN MES</div>
    </div>
  );
};

const ROWS = [
  {name: 'SEPTIEMBRE', v: 3000, show: T(8), hit: T(9)},
  {name: 'OCTUBRE', v: 144000, show: T(11), hit: T(12)},
  {name: 'NOVIEMBRE', v: -6000, show: T(17), hit: T(18)},
];
const total = (t: number) => ROWS.reduce((s, r) => s + r.v * easeOut(prog(t, r.hit, r.hit + 0.5)), 0);

const Count: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(8) - 0.1, T(27) - 0.05);
  if (o <= 0) return null;
  const v = total(t);
  const done = t >= T(22);
  const pulse = done ? spr(f, T(22), 12, 200, 0.6) : 0;
  return (
    <div style={{opacity: o}}>
      <div style={{position: 'absolute', ...X, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 200, lineHeight: 1, letterSpacing: '-0.03em', color: done ? P.amber : P.mint, transform: `scale(${1 + 0.06 * (1 - Math.abs(pulse - 0.5) * 2 > 0 ? pulse : 0)})`}}>{fmt(v)}</div>
      <div style={{position: 'absolute', ...X, top: 550, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 32, letterSpacing: '0.2em', color: P.mute}}>EMPLEOS EN 3 MESES</div>
      {ROWS.map((r, i) => {
        if (t < r.show - 0.05) return null;
        const k = spr(f, r.show, 12, 220, 0.55);
        const hit = t >= r.hit;
        const neg = r.v < 0;
        return (
          <div key={r.name} style={{position: 'absolute', ...X, top: 650 + i * 125, height: 105, opacity: cl(k * 2), transform: `translateX(${(1 - k) * -120}px)`}}>
            <div style={{height: '100%', borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', fontFamily: FONT, fontWeight: 800}}>
              <span style={{fontSize: 38, color: P.ink, letterSpacing: '0.02em'}}>{r.name}</span>
              <span style={{fontSize: 54, color: hit ? (neg ? P.coral : '#0E9F6E') : 'rgba(10,15,31,0.35)'}}>{neg ? '−' : '+'}{Math.abs(r.v).toLocaleString('en-US')}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Compare: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(27) - 0.05, T(52) - 0.05);
  if (o <= 0) return null;
  const W = 830;
  const kA = spr(f, T(27) + 0.1, 14, 200, 0.6);
  const grow = easeOut(prog(t, T(39) - 0.1, T(39) + 0.5));
  const real = 141000 / 201000;
  const stamp = spr(f, T(48), 10, 220, 0.5);
  return (
    <div style={{opacity: o}}>
      <div style={{position: 'absolute', ...X, top: 330, opacity: cl(kA * 2), fontFamily: FONT, fontWeight: 800}}>
        <div style={{fontSize: 34, letterSpacing: '0.12em', color: P.mute}}>AL RITMO DEL ÚLTIMO AÑO</div>
        <div style={{fontSize: 46, color: P.white, marginTop: 8}}>67,000 × 3 meses</div>
        <div style={{height: 90, borderRadius: 24, background: 'rgba(255,255,255,0.1)', marginTop: 16, position: 'relative', overflow: 'hidden', boxShadow: '0 0 0 3px rgba(255,255,255,0.18)'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: W * grow, background: P.amber, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 24, fontSize: 48, color: P.ink}}>{t >= T(39) ? '201,000' : ''}</div>
        </div>
        <div style={{fontSize: 34, letterSpacing: '0.12em', color: P.mute, marginTop: 36}}>LO QUE PASÓ (SEP + OCT + NOV)</div>
        <div style={{height: 90, borderRadius: 24, background: 'rgba(255,255,255,0.1)', marginTop: 16, position: 'relative', overflow: 'hidden', boxShadow: '0 0 0 3px rgba(255,255,255,0.18)'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: W * real * easeOut(prog(t, T(27) + 0.2, T(27) + 0.8)), background: P.mint, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 24, fontSize: 48, color: P.ink}}>141,000</div>
        </div>
      </div>
      {t >= T(42) - 0.05 && (
        <div style={{position: 'absolute', ...X, top: 860, display: 'flex', justifyContent: 'center', opacity: cl(stamp * 2), transform: `scale(${lerp(1.6, 1, stamp)}) rotate(-3deg)`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, lineHeight: 1.12, textAlign: 'center', color: '#fff', background: P.coral, borderRadius: 28, padding: '18px 34px', boxShadow: '0 0 50px rgba(255,90,95,0.45)'}}>REVISIÓN SEP + OCT<br />−78,000</div>
        </div>
      )}
    </div>
  );
};

const Mexico: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(52) - 0.05, T(71) - 0.02);
  if (o <= 0) return null;
  const k = spr(f, T(62) - 0.1, 12, 200, 0.6);
  const kA = spr(f, T(52), 12, 200, 0.55);
  const ask = spr(f, T(66), 12, 200, 0.6);
  return (
    <div style={{opacity: o}}>
      <div style={{position: 'absolute', ...X, top: 330, textAlign: 'center', opacity: cl(kA * 2), fontFamily: FONT, fontWeight: 800, fontSize: 44, lineHeight: 1.15, color: P.white}}>Ventas no petroleras<br />de México a EE.UU.<br /><span style={{fontSize: 34, letterSpacing: '0.18em', color: P.mute}}>OCTUBRE · INEGI</span></div>
      {t >= T(62) - 0.12 && (
        <div style={{position: 'absolute', ...X, top: 640, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 250, lineHeight: 1, color: P.mint, letterSpacing: '-0.03em', opacity: cl(k * 2), transform: `scale(${lerp(0.6, 1, k)})`, textShadow: '0 0 70px rgba(53,224,161,0.4)'}}>+36.8%</div>
      )}
      {t >= T(66) && (
        <div style={{position: 'absolute', ...X, top: 960, opacity: cl(ask * 2), transform: `translateY(${(1 - ask) * 40}px)`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '22px 28px'}}>¿Crees que lo que pasa en EE.UU. toca tu bolsillo?</div>
        </div>
      )}
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: BLS, Employment Situation, 4 dic 2026 (empleo −6,000; revisión sep +3,000 y oct +144,000, −78,000 combinada; promedio 12 meses 67,000). INEGI vía Expansión y Crónica, 27 nov 2026.';

export const S04Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Hook a={0} b={T(8) - 0.05} first />
      <Count />
      <Compare />
      <Mexico />
      <Hook a={T(71) - 0.05} b={S04_TOTAL + 1} />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="NOTICIA · 4 DIC" total={S04_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s04-empleo-eeuu/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S04Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'navy'}]} />
      <div style={{position: 'absolute', ...X, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.white}}>Empleos en EE.UU.</div>
      <div style={{position: 'absolute', ...X, top: 430, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 260, color: P.coral, letterSpacing: '-0.03em', lineHeight: 1}}>−6,000</div>
      <div style={{position: 'absolute', ...X, top: 760, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.amber}}>en noviembre</div>
      <Frame serie="NOTICIA · 4 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
