// S07 · Semana de pruebas 2 · dom 6 dic 2026 · 12:00 · SIN noticia
// Estructura: cuenta en vivo, variante RANKING (tier list) · familia D inflación y costo de vida · 17 s objetivo · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s07-super-ranking/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S07_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['TOMATE', 'VERDE', 'JITOMATE', 'POBLANO', 'SERRANO', 'HUEVO', 'CEBOLLA', 'BAJÓ', 'SUBIÓ', 'TICKET'];
const MOOD_AT = [
  {at: 0, mood: 'ember'},
  {at: T(26), mood: 'forest'},
  {at: T(31), mood: 'navy'},
];

type Item = {key: string; l1: string; l2: string; v: number; tier: number; idx: number; n: number; show: number; num: number};
const ITEMS: Item[] = [
  {key: 'tv', l1: 'TOMATE', l2: 'VERDE', v: 39.31, tier: 0, idx: 0, n: 3, show: -0.3, num: -0.3},
  {key: 'ji', l1: 'JITOMATE', l2: '', v: 28.95, tier: 0, idx: 1, n: 3, show: T(13) - 0.1, num: T(14)},
  {key: 'cp', l1: 'CHILE', l2: 'POBLANO', v: 26.97, tier: 0, idx: 2, n: 3, show: T(16) - 0.1, num: T(18)},
  {key: 'cs', l1: 'CHILE', l2: 'SERRANO', v: 17.2, tier: 1, idx: 0, n: 3, show: T(20) - 0.1, num: T(22)},
  {key: 'hu', l1: 'HUEVO', l2: '', v: 6.59, tier: 2, idx: 0, n: 3, show: T(24) - 0.1, num: T(25)},
  {key: 'ce', l1: 'CEBOLLA', l2: '', v: -16.88, tier: 3, idx: 0, n: 3, show: T(28) - 0.1, num: T(30)},
];
const TIERS = [
  {name: 'SE DISPARÓ', c: P.coral, y: 372, h: 262},
  {name: 'SUBIÓ FUERTE', c: P.amber, y: 650, h: 168},
  {name: 'SUBIÓ POCO', c: P.sky, y: 834, h: 168},
  {name: 'BAJÓ', c: P.mint, y: 1018, h: 168},
];
const X0 = 70;
const LW = 200;
const CW = 196;

const Tier: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const r = TIERS[i];
  const k = spr(f, -0.4 + i * 0.05, 14, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: X0, width: 830, top: r.y, height: r.h, opacity: cl(k * 2), transform: `translateX(${(1 - k) * -80}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.18)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: LW, borderRadius: '30px 0 0 30px', background: r.c, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: P.ink, padding: 12, letterSpacing: '0.02em'}}>{r.name}</div>
    </div>
  );
};

const Chip: React.FC<{it: Item}> = ({it}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < it.show - 0.02) return null;
  const tier = TIERS[it.tier];
  const k = spr(f, it.show, 11, 190, 0.65);
  const cnt = it.key === 'tv' ? 1 : easeOut(prog(t, it.num, it.num + 0.45));
  const val = it.v * cnt;
  const neg = it.v < 0;
  const color = neg ? '#0E8A5F' : it.tier === 0 ? '#D63A40' : P.ink;
  const left = X0 + LW + 16 + it.idx * (CW + 12);
  const top = tier.y + 16;
  const h = tier.h - 32;
  const txt = (neg ? '−' : '+') + Math.abs(val).toFixed(1) + '%';
  return (
    <div style={{position: 'absolute', left, top, width: CW, height: h, opacity: cl(k * 2.2), transform: `translateY(${(1 - k) * -340}px) scale(${lerp(0.9, 1, k)})`}}>
      <div style={{height: '100%', borderRadius: 24, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 18px 36px rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: P.ink}}>
        <div style={{fontWeight: 800, fontSize: 27, lineHeight: 1.05, textAlign: 'center', letterSpacing: '0.01em'}}>{it.l1}{it.l2 ? <><br />{it.l2}</> : null}</div>
        <div style={{fontWeight: 800, fontSize: 44, lineHeight: 1.1, color, letterSpacing: '-0.02em', marginTop: it.l2 ? 4 : 18}}>{txt}</div>
      </div>
    </div>
  );
};

const Head: React.FC = () => {
  const f = useCurrentFrame();
  const k = spr(f, -0.5, 14, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: X0, width: 830, top: 312, display: 'flex', justifyContent: 'center', opacity: cl(k * 2)}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 28, color: P.white, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.22)', borderRadius: 999, padding: '9px 28px', whiteSpace: 'nowrap', letterSpacing: '0.04em'}}>CAMBIO DE PRECIO EN UNA QUINCENA</div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(31) - 0.05) return null;
  const k = spr(f, T(31), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: X0, width: 830, top: 620, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 50}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(8,12,30,0.78)', border: '3px solid rgba(255,255,255,0.32)', borderRadius: 32, padding: '28px 30px'}}>¿Cuál de estos te subió más en tu súper?</div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 22, opacity: cl((t - T(33)) * 3)}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, letterSpacing: '0.12em', color: P.ink, background: P.amber, borderRadius: 999, padding: '10px 36px'}}>＋ SÍGUEME</div>
      </div>
    </div>
  );
};

const Board: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const dim = 1 - 0.88 * easeOut(prog(t, T(31), T(31) + 0.3));
  return (
    <AbsoluteFill style={{opacity: dim}}>
      <Head />
      {TIERS.map((_, i) => <Tier key={i} i={i} />)}
      {ITEMS.map((it) => <Chip key={it.key} it={it} />)}
    </AbsoluteFill>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Cambio de precio de cada genérico, 1.ª quincena de nov 2026 vs la quincena anterior (INEGI, 24 nov 2026; Excélsior, UnoTV, Por Esto!, Publimetro). No es el precio de tu súper.';

export const S07Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Board />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1235} />
      <Frame serie="FINANZAS FÁCILES · SÚPER" total={S07_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s07-super-ranking/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S07Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'ember'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 250, color: P.coral, letterSpacing: '-0.03em', lineHeight: 1}}>+39%</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 600, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: P.white}}>tomate verde</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 740, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.amber}}>en una quincena</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 880, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 46, color: P.mute}}>¿Y el resto del súper?</div>
      <Frame serie="FINANZAS FÁCILES · SÚPER" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
