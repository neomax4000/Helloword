// S16 · 20 dic 2026 · 12:00 · SIN noticia
// Estructura: cuenta en vivo (reto de 52 semanas, +$10 cada semana) · familia A ahorro y hábitos · 17 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s16-reto-52/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S16_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['TRECE','MIL','SETECIENTOS','OCHENTA','DIEZ','VEINTE','TREINTA','QUINIENTOS','JUNTO'];
const MOOD_AT = [
  {at: 0, mood: 'forest'},
  {at: T(8), mood: 'navy'},
  {at: T(28), mood: 'forest'},
];
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

// semana (w) en el tiempo; total ahorrado = 10 × w × (w+1) / 2
const KFW = [
  {t: 0, w: 52},
  {t: T(7) + 0.2, w: 52},
  {t: T(8), w: 0},
  {t: T(9), w: 0},
  {t: T(10), w: 1},
  {t: T(13), w: 1},
  {t: T(14), w: 2},
  {t: T(16), w: 2},
  {t: T(17), w: 3},
  {t: T(21), w: 3},
  {t: T(26), w: 52},
];
const curW = (t: number) => {
  for (let i = KFW.length - 1; i >= 0; i--) {
    if (t >= KFW[i].t) {
      const a = KFW[i];
      const b = KFW[i + 1];
      if (!b) return a.w;
      const k = a.w === 0 && b.w === 0 ? 0 : (b.w === 52 && a.w === 3 ? prog(t, a.t + 2.5, b.t) : easeOut(prog(t, a.t, Math.min(b.t, a.t + 0.6))));
      return lerp(a.w, b.w, k);
    }
  }
  return 52;
};
const totalOf = (w: number) => 5 * w * (w + 1);

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const w = curW(t);
  const wi = Math.round(w);
  const v = totalOf(w);
  const big = t > T(30);
  const preHook = t < T(8);
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center', gap: 14}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>RETO DE 52 SEMANAS</div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: P.white, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap'}}>SIN INTERESES</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 420, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: big ? 250 : 230, lineHeight: 1, letterSpacing: '-0.03em', color: big || preHook ? P.amber : P.mint, textShadow: '0 0 60px rgba(53,224,161,0.35)'}}>{'$' + Math.round(v).toLocaleString('en-US')}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 670, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{preHook ? 'EN UN AÑO' : wi === 0 ? 'HOY' : 'SEMANA ' + wi + ' · AHORRADO'}</div>
    </>
  );
};

const Timeline: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const w = curW(t);
  const W = 830;
  const pos = (n: number) => (n / 52) * W;
  return (
    <div style={{position: 'absolute', left: 70, top: 750, width: W, height: 60}}>
      <div style={{position: 'absolute', left: 0, top: 24, width: W, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.16)'}} />
      <div style={{position: 'absolute', left: 0, top: 24, width: pos(w), height: 12, borderRadius: 6, background: P.mint}} />
      {[0, 52].map((n) => (
        <div key={n} style={{position: 'absolute', left: pos(n) - 2, top: 14, width: 4, height: 32, background: w >= n ? P.mint : 'rgba(255,255,255,0.35)'}} />
      ))}
      <div style={{position: 'absolute', left: Math.min(pos(w), W - 18) - 18, top: 12, width: 36, height: 36, borderRadius: 18, background: P.white, boxShadow: '0 0 24px rgba(53,224,161,0.7)'}} />
    </div>
  );
};

const CARDS = [
  {name: 'SEMANA 1', amt: '+$10', show: T(8), hit: T(10), end: T(22), row: 0},
  {name: 'SEMANA 2', amt: '+$20', show: T(12), hit: T(14), end: T(22), row: 1},
  {name: 'SEMANA 3', amt: '+$30', show: T(15), hit: T(17), end: T(22), row: 2},
  {name: 'SEMANA 52', amt: '+$520', show: T(22), hit: T(26), end: T(34), row: 0},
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
    <div style={{position: 'absolute', left: 70, width: 830, top: 860 + s.row * 110, height: 92, opacity: cl(k * 2) * out, transform: `translateX(${(1 - k) * -120}px)`}}>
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
  if (t < T(34) - 0.05) return null;
  const k = spr(f, T(34), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Empiezas tu semana 1 hoy?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin intereses: 10 × (1 + 2 + … + 52) = $13,780. Ahorrar no garantiza rendimientos.';

export const S16Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Counter />
      <Timeline />
      <StepCard i={0} />
      <StepCard i={1} />
      <StepCard i={2} />
      <StepCard i={3} />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · AHORRO" total={S16_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s16-reto-52/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S16Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 200, color: P.amber, letterSpacing: '-0.03em', lineHeight: 1}}>$13,780</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 560, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>empezando con</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 690, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 200, color: P.mint, lineHeight: 1}}>$10</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 940, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>reto de 52 semanas</div>
      <Frame serie="FINANZAS FÁCILES · AHORRO" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
