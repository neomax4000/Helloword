// S18 · 22 dic 2026 · 12:00 · SIN noticia
// Estructura: duelo A vs B (regla del 72: tasa de ejemplo 4 % vs 6 %) · familia C · ~24 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s18-regla-72/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S18_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['DUPLICAR', 'DOCE', 'DIECIOCHO', 'SETENTA', 'CUATRO', 'SEIS', 'APROXIMACIÓN', 'PROMESA'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(20), mood: 'plum'},
  {at: T(47), mood: 'forest'},
  {at: T(62), mood: 'navy'},
];
const END_FADE = T(62) - 0.1;

const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, 0.02, 12, 200, 0.6);
  const a = 1 - prog(t, T(7) - 0.12, T(7) + 0.05);
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 340, opacity: a * cl(k * 2), transform: `scale(${lerp(0.92, 1, k)})`, fontFamily: FONT, fontWeight: 800, textAlign: 'center'}}>
      <div style={{borderRadius: 40, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '36px 20px 40px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink}}>
        <div style={{fontSize: 36, letterSpacing: '0.18em', color: 'rgba(10,15,31,0.6)'}}>DUPLICAR TU DINERO</div>
        <div style={{fontSize: 120, lineHeight: 1.1, letterSpacing: '-0.02em'}}>$10,000 → $20,000</div>
      </div>
      <div style={{marginTop: 40, fontSize: 200, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.03em'}}>12 <span style={{fontSize: 80, color: P.white}}>o</span> 18</div>
      <div style={{fontSize: 40, letterSpacing: '0.2em', color: P.mute}}>AÑOS</div>
    </div>
  );
};

const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, T(7), 12, 200, 0.6);
  const a = cl(k * 2) * (1 - prog(t, T(20) - 0.12, T(20) + 0.05));
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 420, opacity: a, transform: `translateY(${(1 - k) * 80}px)`, fontFamily: FONT, fontWeight: 800, textAlign: 'center'}}>
      <div style={{fontSize: 40, letterSpacing: '0.2em', color: P.mute}}>LA REGLA DEL 72</div>
      <div style={{marginTop: 20, borderRadius: 40, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '40px 20px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink, fontSize: 110, lineHeight: 1.1}}>72 ÷ TASA</div>
      <div style={{marginTop: 24, fontSize: 70, color: P.mint}}>= AÑOS PARA DUPLICAR</div>
    </div>
  );
};

const Duel: React.FC<{who: 'A' | 'B'}> = ({who}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const A = who === 'A';
  const at = A ? T(20) : T(35);
  const k = spr(f, at, 13, 190, 0.6);
  const out = 1 - prog(t, END_FADE, END_FADE + 0.15);
  const v1 = spr(f, A ? T(33) : T(45), 10, 200, 0.6);
  const col = A ? P.coral : P.mint;
  const top = A ? 320 : 700;
  const eq = A ? '72 ÷ 4' : '72 ÷ 6';
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top, opacity: cl(k * 2) * out, transform: `translateY(${(1 - k) * 90}px)`, fontFamily: FONT, fontWeight: 800}}>
      <div style={{borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '24px 34px 28px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink, minHeight: 340}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{fontSize: 32, borderRadius: 999, padding: '4px 22px', background: col, color: A ? '#fff' : P.ink}}>{A ? 'A' : 'B'}</div>
          <div style={{fontSize: 44}}>{A ? 'Tasa de ejemplo · 4 %' : 'Tasa de ejemplo · 6 %'}</div>
        </div>
        <div style={{fontSize: 60, marginTop: 14, color: 'rgba(10,15,31,0.55)'}}>{eq} =</div>
        <div style={{opacity: cl(v1 * 2), transform: `scale(${lerp(0.7, 1, v1)})`, transformOrigin: 'left center'}}>
          <div style={{fontSize: 140, lineHeight: 1.05, letterSpacing: '-0.02em', color: A ? P.coral : '#119B6B'}}>{A ? '18 años' : '12 años'}</div>
        </div>
      </div>
    </div>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(47) - 0.05) return null;
  const k = spr(f, T(47), 9, 220, 0.5);
  const out = 1 - prog(t, END_FADE, END_FADE + 0.15);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 1110, textAlign: 'center', opacity: cl(k * 2) * out, transform: `scale(${lerp(1.6, 1, k)}) rotate(-2deg)`, fontFamily: FONT, fontWeight: 800}}>
      <div style={{display: 'inline-block', fontSize: 58, color: P.ink, background: P.amber, borderRadius: 24, padding: '4px 36px'}}>+2 PUNTOS = −6 AÑOS</div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(62) - 0.1) return null;
  const k = spr(f, T(62), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 560, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿En cuántos años se duplicaría tu dinero?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Tasas de ejemplo; la regla del 72 es una aproximación y no garantiza rendimientos. Fuentes: Infobae (15 jul 2026), Tu Aprendizaje Financiero (2026).';

export const S18Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Hero />
      <Rule />
      <Duel who="A" />
      <Duel who="B" />
      <Verdict />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="FINANZAS FÁCILES · INTERÉS COMPUESTO" total={S18_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s18-regla-72/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S18Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'plum'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>Duplicar tu dinero</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 450, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, color: P.amber, letterSpacing: '-0.03em', lineHeight: 1}}>12 o 18</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 760, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 90, color: P.mint}}>AÑOS</div>
      <Frame serie="FINANZAS FÁCILES · INTERÉS COMPUESTO" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
