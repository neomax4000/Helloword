// S19 · 23 dic 2026 · 12:00 · SIN noticia
// Estructura: cuenta en vivo (10,000 pesos con inflación constante de 3.88 %) · familia D inflación y costo de vida · 18 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s19-inflacion-cinco/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S19_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['DIEZ','MIL','SETECIENTOS','INFLACIÓN','NUEVE','SEISCIENTOS','OCHO','NOVECIENTOS','DOSCIENTOS','SESENTA','ENCOGE'];
const MOOD_AT = [
  {at: 0, mood: 'ember'},
  {at: T(8), mood: 'navy'},
  {at: T(43), mood: 'ember'},
];
const R = 1.0388;
const valOf = (y: number) => 10000 / Math.pow(R, y);
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

// años transcurridos en el tiempo
const KFY = [
  {t: 0, y: 0},
  {t: T(23), y: 0},
  {t: T(25) + 0.25, y: 1},
  {t: T(29), y: 1},
  {t: T(31) + 0.25, y: 3},
  {t: T(35), y: 3},
  {t: T(37) + 0.3, y: 5},
];
const curY = (t: number) => {
  for (let i = KFY.length - 1; i >= 0; i--) {
    if (t >= KFY[i].t) {
      const a = KFY[i];
      const b = KFY[i + 1];
      if (!b) return a.y;
      return lerp(a.y, b.y, easeOut(prog(t, a.t, b.t)));
    }
  }
  return 0;
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const hook = t < T(8) || t >= T(43);
  const y = curY(t);
  const yi = Math.round(y);
  const v = valOf(y);
  const last = t >= T(37);
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center', gap: 14}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>CUÁNTO COMPRAN $10,000</div>
      </div>
      {hook ? (
        <>
          <div style={{position: 'absolute', left: 70, width: 830, top: 420, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: '-0.03em', color: P.coral, textShadow: '0 0 60px rgba(255,90,95,0.4)'}}>-$1,733</div>
          <div style={{position: 'absolute', left: 70, width: 830, top: 670, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>EN 5 AÑOS · DE $10,000</div>
        </>
      ) : (
        <>
          <div style={{position: 'absolute', left: 70, width: 830, top: 420, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: last ? 250 : 230, lineHeight: 1, letterSpacing: '-0.03em', color: last ? P.coral : P.white, textShadow: '0 0 60px rgba(255,255,255,0.18)'}}>{money(v)}</div>
          <div style={{position: 'absolute', left: 70, width: 830, top: 670, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{yi === 0 ? 'HOY' : 'AÑO ' + yi + ' · LO QUE COMPRAN'}</div>
        </>
      )}
    </>
  );
};

const Timeline: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const hook = t < T(8) || t >= T(43);
  const y = hook ? 5 : curY(t);
  const W = 830;
  const pos = (n: number) => (n / 5) * W;
  return (
    <div style={{position: 'absolute', left: 70, top: 750, width: W, height: 90}}>
      <div style={{position: 'absolute', left: 0, top: 24, width: W, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.16)'}} />
      <div style={{position: 'absolute', left: 0, top: 24, width: pos(y), height: 12, borderRadius: 6, background: P.coral}} />
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <div key={n} style={{position: 'absolute', left: pos(n) - 2, top: 14, width: 4, height: 32, background: y >= n - 0.01 ? P.coral : 'rgba(255,255,255,0.35)'}} />
      ))}
      {[0, 5].map((n) => (
        <div key={'l' + n} style={{position: 'absolute', left: pos(n) - 60, width: 120, top: 52, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, color: P.mute}}>{n === 0 ? 'HOY' : '5 AÑOS'}</div>
      ))}
      <div style={{position: 'absolute', left: Math.min(pos(y), W - 18) - 18, top: 12, width: 36, height: 36, borderRadius: 18, background: P.white, boxShadow: '0 0 24px rgba(255,90,95,0.7)'}} />
    </div>
  );
};

const CARDS = [
  {name: 'AÑO 1', amt: '$9,626', show: T(23), hit: T(25), end: T(35), row: 0},
  {name: 'AÑO 3', amt: '$8,921', show: T(29), hit: T(31), end: T(35), row: 1},
  {name: 'AÑO 5', amt: '$8,267', show: T(35), hit: T(37), end: T(43), row: 0},
];
const StepCard: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const s = CARDS[i];
  if (t < s.show - 0.05 || t >= s.end) return null;
  const k = spr(f, s.show, 12, 220, 0.55);
  const out = 1 - prog(t, s.end - 0.2, s.end);
  const hit = t >= s.hit;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900 + s.row * 110, height: 92, opacity: cl(k * 2) * out, transform: `translateX(${(1 - k) * -120}px)`}}>
      <div style={{height: '100%', borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', fontFamily: FONT, fontWeight: 800}}>
        <span style={{fontSize: 40, color: P.ink}}>{s.name}</span>
        <span style={{fontSize: 56, color: hit ? '#D6343A' : 'rgba(10,15,31,0.3)'}}>{s.amt}</span>
      </div>
    </div>
  );
};

const Assume: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(8) - 0.05 || t >= T(23)) return null;
  const k = spr(f, T(8), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900, opacity: cl(k * 2) * (1 - prog(t, T(23) - 0.2, T(23))), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, lineHeight: 1.15, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>
        Inflación anual de 3.88 % <span style={{color: P.amber}}>cada año</span>
      </div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(43) - 0.05) return null;
  const k = spr(f, T(43), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Tu dinero crece o está quieto?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético: 10,000 ÷ 1.0388^años, con inflación anual constante de 3.88 % (INEGI, nov 2026). No es pronóstico.';

export const S19Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Counter />
      <Timeline />
      <Assume />
      <StepCard i={0} />
      <StepCard i={1} />
      <StepCard i={2} />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · INFLACIÓN" total={S19_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s19-inflacion-cinco/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S19Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'ember'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 200, color: P.coral, letterSpacing: '-0.03em', lineHeight: 1}}>-$1,733</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 560, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>de tus $10,000</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 700, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 120, color: P.amber, lineHeight: 1}}>en 5 años</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 900, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>con inflación de 3.88 %</div>
      <Frame serie="FINANZAS FÁCILES · INFLACIÓN" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
