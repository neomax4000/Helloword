// S01 · Semana de pruebas 2 · 3 dic 2026 · 12:00 · SIN noticia
// Estructura: cuenta en vivo (6,000 − 2,000 − 1,500 − 1,000 = 1,500) · familia A ahorro y hábitos · 17 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s01-aguinaldo-partes/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S01_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['AGUINALDO', 'SEIS', 'MIL', 'QUEDAN', 'CUARTA', 'ENERO', 'REGALOS', 'CUENTA'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(15), mood: 'ember'},
  {at: T(43), mood: 'navy'},
];
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const T_RESET = T(43);
const STEPS = [
  {name: 'REGALOS', amt: 2000, show: T(15), hit: T(17)},
  {name: 'CENAS Y SALIDAS', amt: 1500, show: T(21), hit: T(24)},
  {name: 'ANTOJOS Y COMPRAS', amt: 1000, show: T(30), hit: T(33)},
];

const remaining = (t: number) => {
  if (t >= T_RESET) return 6000 - 4500 * (1 - easeOut(prog(t, T_RESET, T_RESET + 0.45)));
  let v = 6000;
  STEPS.forEach((s) => {
    v -= s.amt * easeOut(prog(t, s.hit, s.hit + 0.45));
  });
  return v;
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const v = remaining(t);
  const reset = t >= T_RESET;
  const low = v < 3000 && !reset;
  const color = low ? P.coral : P.mint;
  const baseK = spr(f, T(9), 14, 200, 0.6);
  return (
    <>
      {t >= T(9) && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center', opacity: cl(baseK * 2), transform: `translateY(${(1 - baseK) * -20}px)`}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: P.white, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.22)', borderRadius: 999, padding: '10px 30px', whiteSpace: 'nowrap'}}>$12,000 ÷ 30 × 15 días = $6,000</div>
        </div>
      )}
      <div style={{position: 'absolute', left: 70, width: 830, top: 392, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: '-0.03em', color, textShadow: `0 0 60px ${low ? 'rgba(255,90,95,0.4)' : 'rgba(53,224,161,0.35)'}`}}>{fmt(v)}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 628, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 32, letterSpacing: '0.2em', color: P.mute}}>TE QUEDAN</div>
    </>
  );
};

const Bar: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const v = remaining(t);
  const W = 830;
  const spentW = ((6000 - v) / 6000) * W;
  return (
    <div style={{position: 'absolute', left: 70, top: 690, width: W, height: 70, borderRadius: 24, background: 'rgba(255,255,255,0.1)', overflow: 'hidden', boxShadow: '0 0 0 3px rgba(255,255,255,0.18)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: W - spentW, background: v < 3000 ? P.amber : P.mint, borderRadius: 24}} />
      <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: spentW, background: P.coral}} />
    </div>
  );
};

const StepCard: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const s = STEPS[i];
  if (t < s.show - 0.05 || t >= T(37)) return null;
  const k = spr(f, s.show, 12, 220, 0.55);
  const out = 1 - prog(t, T(37), T(37) + 0.2);
  const hit = t >= s.hit;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 800 + i * 120, height: 100, opacity: cl(k * 2) * out, transform: `translateX(${(1 - k) * -120}px)`}}>
      <div style={{height: '100%', borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', fontFamily: FONT, fontWeight: 800}}>
        <span style={{fontSize: 38, color: P.ink, letterSpacing: '0.02em'}}>{s.name}</span>
        <span style={{fontSize: 52, color: hit ? P.coral : 'rgba(10,15,31,0.35)'}}>−{fmt(s.amt)}</span>
      </div>
    </div>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(37) - 0.05) return null;
  const k = spr(f, T(37), 11, 200, 0.6);
  const ask = spr(f, T(39), 12, 200, 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 810, display: 'flex', justifyContent: 'center', opacity: cl(k * 2), transform: `scale(${lerp(0.6, 1, k)})`}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 74, color: P.ink, background: P.amber, borderRadius: 30, padding: '12px 44px', whiteSpace: 'nowrap', boxShadow: '0 0 60px rgba(255,194,71,0.45)'}}>= UNA CUARTA PARTE</div>
      </div>
      {t > T(39) && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 970, opacity: cl(ask * 2), transform: `translateY(${(1 - ask) * 40}px)`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Cuánto de tu aguinaldo llega a enero?</div>
        </div>
      )}
    </>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético con sueldo de $12,000 al mes; los gastos son supuestos. Aguinaldo: mínimo 15 días de salario, antes del 20 de dic (LFT art. 87; Profedet).';

export const S01Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Counter />
      <Bar />
      <StepCard i={0} />
      <StepCard i={1} />
      <StepCard i={2} />
      <Result />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · AGUINALDO" total={S01_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s01-aguinaldo-partes/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S01Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'ember'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$6,000</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>de aguinaldo</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 740, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 130, color: P.coral, letterSpacing: '-0.02em'}}>−$4,500</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 920, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.amber}}>se va por partes</div>
      <Frame serie="FINANZAS FÁCILES · AGUINALDO" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
