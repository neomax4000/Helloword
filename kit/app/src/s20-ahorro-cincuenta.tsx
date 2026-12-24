// S20 · 24 dic 2026 · 12:00 · SIN noticia · familia A (ahorro y hábitos)
// Estructura: mito vs realidad (50 pesos al día → 18,250 al año, sin rendimiento) · ~14 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s20-ahorro-cincuenta/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S20_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['CINCUENTA', 'DIECIOCHO', 'MITO', 'REALIDAD', 'HÁBITO', 'AÑO', 'NADA'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(11), mood: 'plum'},
  {at: T(18), mood: 'forest'},
  {at: T(30), mood: 'navy'},
];
const win = (t: number, a: number, b: number) => cl(prog(t, a, a + 0.15)) * (1 - cl(prog(t, b, b + 0.15)));
const FONTW: React.CSSProperties = {fontFamily: FONT, fontWeight: 800};
const paperCard: React.CSSProperties = {borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink};
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const a = Math.max(1 - prog(t, T(11) - 0.12, T(11) + 0.05), cl(prog(t, T(30) - 0.1, T(30) + 0.2)));
  if (a <= 0) return null;
  const end = t >= T(30);
  const k = spr(f, 0.02, 12, 200, 0.6);
  const cnt = 50;
  const big = 18250;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 350, opacity: a * (end ? 1 : cl(k * 2)), textAlign: 'center', ...FONTW}}>
      <div style={{fontSize: 36, letterSpacing: '0.2em', color: P.mute}}>CADA DÍA</div>
      <div style={{fontSize: 250, lineHeight: 1.05, letterSpacing: '-0.04em', color: P.white, textShadow: '0 0 70px rgba(127,178,255,0.4)'}}>{fmt(cnt)}</div>
      {!end && (
        <>
          <div style={{fontSize: 44, color: P.amber, letterSpacing: '0.1em', marginTop: 10}}>AL AÑO SON</div>
          <div style={{fontSize: 170, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#7CF0B8', opacity: cl(spr(f, 0.1, 12, 200, 0.6) * 2)}}>{fmt(big)}</div>
        </>
      )}
    </div>
  );
};

const Mito: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(11), T(18) + 0.1);
  if (o <= 0) return null;
  const k = spr(f, T(11), 13, 190, 0.6);
  const cross = prog(t, T(16) - 0.1, T(17) + 0.2);
  const st = spr(f, T(17) + 0.1, 10, 220, 0.5);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 480, opacity: cl(k * 2), transform: `scale(${lerp(0.9, 1, k)})`}}>
        <div style={{...paperCard, padding: '34px 34px 44px', position: 'relative'}}>
          <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: '#fff', background: P.coral, borderRadius: 999, padding: '6px 24px'}}>MITO</div>
          <div style={{fontSize: 78, lineHeight: 1.08, marginTop: 20, position: 'relative'}}>
            Con $50 al día no ahorras nada
            <div style={{position: 'absolute', left: 0, top: '50%', height: 12, width: `${cross * 100}%`, background: P.coral, borderRadius: 6}} />
          </div>
          {t >= T(17) + 0.05 && (
            <div style={{position: 'absolute', right: 16, top: -34, transform: `rotate(-8deg) scale(${lerp(1.8, 1, st)})`, opacity: cl(st * 2), fontSize: 60, color: '#fff', background: P.coral, borderRadius: 18, padding: '6px 28px'}}>FALSO</div>
          )}
        </div>
      </div>
    </div>
  );
};

const Real: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(18), T(30) + 0.05);
  if (o <= 0) return null;
  const k = spr(f, T(18), 13, 190, 0.6);
  const k1 = spr(f, T(19), 12, 200, 0.6);
  const k2 = spr(f, T(21), 12, 200, 0.6);
  const kr = spr(f, T(24), 9, 220, 0.5);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 80}px)`}}>
        <div style={{...paperCard, padding: '26px 34px 34px', textAlign: 'center'}}>
          <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: P.ink, background: P.mint, borderRadius: 999, padding: '6px 24px'}}>REALIDAD</div>
          <div style={{display: 'flex', gap: 20, justifyContent: 'center', alignItems: 'center', marginTop: 24}}>
            <div style={{fontSize: 110, opacity: cl(k1 * 2), transform: `scale(${lerp(0.7, 1, k1)})`}}>$50</div>
            <div style={{fontSize: 90, color: P.mute}}>×</div>
            <div style={{fontSize: 110, opacity: cl(k2 * 2), transform: `scale(${lerp(0.7, 1, k2)})`}}>365</div>
          </div>
          <div style={{fontSize: 38, color: 'rgba(10,15,31,0.6)', marginTop: 4}}>días del año</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 800, textAlign: 'center', opacity: cl(kr * 2), transform: `scale(${lerp(1.5, 1, kr)}) rotate(-2deg)`}}>
        <div style={{fontSize: 40, letterSpacing: '0.16em', color: P.mute}}>= EN UN AÑO</div>
        <div style={{fontSize: 190, lineHeight: 1.05, color: '#7CF0B8', letterSpacing: '-0.03em', textShadow: '0 0 60px rgba(124,240,184,0.35)'}}>$18,250</div>
      </div>
    </div>
  );
};

const Habit: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(30)) return null;
  const k = spr(f, T(30), 13, 190, 0.6);
  const k2 = spr(f, T(33), 12, 200, 0.6);
  return (
    <div style={FONTW}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 740, textAlign: 'center', opacity: cl(k * 2), transform: `translateY(${(1 - k) * 60}px)`, fontSize: 92, lineHeight: 1.08, color: P.white}}>
        el <span style={{color: P.mint}}>hábito</span> pesa más que el <span style={{color: P.amber}}>monto</span>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 1020, textAlign: 'center', opacity: cl(k2 * 2), transform: `scale(${lerp(0.85, 1, k2)})`, fontSize: 46, lineHeight: 1.12, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '20px 24px'}}>¿Cuánto separarías tú al día?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético: 50 × 365 = 18,250 pesos, sin rendimiento; no es promesa de resultados.';

export const S20Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Hero />
      <Mito />
      <Real />
      <Habit />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="AHORRO · MITO VS REALIDAD" total={S20_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s20-ahorro-cincuenta/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S20Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'plum'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.white}}>$50 al día son</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 220, color: '#7CF0B8', letterSpacing: '-0.04em', lineHeight: 1}}>$18,250</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 720, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: P.coral}}>MITO vs REALIDAD</div>
      <Frame serie="AHORRO · MITO VS REALIDAD" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
