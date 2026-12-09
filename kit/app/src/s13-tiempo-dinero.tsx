// S13 · Semana de pruebas 2 · 9 dic 2026 · 12:00 · SIN noticia
// Estructura: cuenta en vivo ($10,000 a tasa de ejemplo 8 % anual) · familia C interés compuesto · 17 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s13-tiempo-dinero/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S13_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['DIEZ', 'MIL', 'DUPLICAN', 'NUEVE', 'OCHO', 'TIEMPO', 'MONTO', 'VEINTE'];
const MOOD_AT = [
  {at: 0, mood: 'forest'},
  {at: T(18), mood: 'navy'},
  {at: T(39), mood: 'forest'},
];
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

// puntos de la cuenta: [tiempo, valor, año]
const KF = [
  {t: 0, v: 10000, y: 0},
  {t: T(4), v: 10000, y: 0},
  {t: T(7) + 0.1, v: 19990, y: 9},
  {t: T(18), v: 19990, y: 9},
  {t: T(22), v: 10800, y: 1},
  {t: T(24), v: 10800, y: 1},
  {t: T(30), v: 21589, y: 10},
  {t: T(32), v: 21589, y: 10},
  {t: T(38), v: 46610, y: 20},
];
const cur = (t: number) => {
  for (let i = KF.length - 1; i >= 0; i--) {
    if (t >= KF[i].t) {
      const a = KF[i];
      const b = KF[i + 1];
      if (!b) return a;
      const k = easeOut(prog(t, a.t, Math.min(b.t, a.t + 0.5)));
      return {v: lerp(a.v, b.v, k), y: Math.round(lerp(a.y, b.y, k))};
    }
  }
  return KF[0];
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const {v, y} = cur(t);
  const big = t > T(32);
  const chipK = spr(f, T(8), 14, 200, 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center', opacity: t < 0.1 ? 1 : 1, gap: 14}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>×2 EN 9 AÑOS</div>
        {t >= T(8) && (
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: P.white, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap', opacity: cl(chipK * 2)}}>TASA DE EJEMPLO: 8 % ANUAL</div>
        )}
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 420, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: big ? 250 : 230, lineHeight: 1, letterSpacing: '-0.03em', color: big ? P.amber : P.mint, textShadow: '0 0 60px rgba(53,224,161,0.35)'}}>{fmt(v)}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 670, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{y === 0 ? 'HOY' : 'AÑO ' + y}</div>
    </>
  );
};

const Timeline: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const {y} = cur(t);
  const W = 830;
  const pos = (n: number) => (n / 20) * W;
  return (
    <div style={{position: 'absolute', left: 70, top: 750, width: W, height: 60}}>
      <div style={{position: 'absolute', left: 0, top: 24, width: W, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.16)'}} />
      <div style={{position: 'absolute', left: 0, top: 24, width: pos(y), height: 12, borderRadius: 6, background: P.mint}} />
      {[0, 9, 10, 20].map((n) => (
        <div key={n} style={{position: 'absolute', left: pos(n) - 2, top: 14, width: 4, height: 32, background: y >= n ? P.mint : 'rgba(255,255,255,0.35)'}} />
      ))}
      <div style={{position: 'absolute', left: pos(y) - 18, top: 12, width: 36, height: 36, borderRadius: 18, background: P.white, boxShadow: '0 0 24px rgba(53,224,161,0.7)'}} />
    </div>
  );
};

const CARDS = [
  {name: 'AÑO 1', amt: '$10,800', show: T(18), hit: T(22)},
  {name: 'AÑO 10', amt: '$21,589', show: T(23), hit: T(30)},
  {name: 'AÑO 20', amt: '$46,610', show: T(31), hit: T(38)},
];
const StepCard: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const s = CARDS[i];
  const end = T(44);
  if (t < s.show - 0.05 || t >= end) return null;
  const k = spr(f, s.show, 12, 220, 0.55);
  const out = 1 - prog(t, end, end + 0.2);
  const hit = t >= s.hit;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 860 + i * 120, height: 100, opacity: cl(k * 2) * out, transform: `translateX(${(1 - k) * -120}px)`}}>
      <div style={{height: '100%', borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', fontFamily: FONT, fontWeight: 800}}>
        <span style={{fontSize: 40, color: P.ink}}>{s.name}</span>
        <span style={{fontSize: 56, color: hit ? '#0E9F6E' : 'rgba(10,15,31,0.3)'}}>{s.amt}</span>
      </div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(46) - 0.05) return null;
  const k = spr(f, T(46), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Cuántos años le das a tu dinero?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético: $10,000 con interés compuesto anual del 8 %; la tasa no es real ni está garantizada. Fórmula: capital × (1 + tasa) ^ años.';

export const S13Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Counter />
      <Timeline />
      <StepCard i={0} />
      <StepCard i={1} />
      <StepCard i={2} />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · INTERÉS COMPUESTO" total={S13_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s13-tiempo-dinero/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S13Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 200, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$10,000</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 560, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>se duplican en</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 690, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 200, color: P.amber, lineHeight: 1}}>9 años</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 940, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>tasa de ejemplo 8 %</div>
      <Frame serie="FINANZAS FÁCILES · INTERÉS COMPUESTO" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
