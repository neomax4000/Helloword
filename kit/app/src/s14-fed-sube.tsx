// S14 · Semana de pruebas 2 · 9 dic 2026 · 19:00 · CON noticia (decisión de la Fed, 9 dic 2026)
// Estructura: mito vs realidad (mito: la tasa de EE.UU. no llega a tu bolsillo → realidad: puede mover dólar y créditos) · ~24 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s14-fed-sube/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S14_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['FED', 'CUATRO', 'MITO', 'REALIDAD', 'DÓLAR', 'CRÉDITOS', 'ALZAS', 'SEMANA'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(16), mood: 'plum'},
  {at: T(29), mood: 'forest'},
  {at: T(40), mood: 'steel'},
  {at: T(70), mood: 'navy'},
];
const win = (t: number, a: number, b: number) => cl(prog(t, a, a + 0.15)) * (1 - cl(prog(t, b, b + 0.15)));
const FONTW: React.CSSProperties = {fontFamily: FONT, fontWeight: 800};
const paperCard: React.CSSProperties = {borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink};

const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, 0.02, 12, 200, 0.6);
  const a = Math.max(1 - prog(t, T(16) - 0.12, T(16) + 0.05), cl(prog(t, T(70) - 0.1, T(70) + 0.2)));
  if (a <= 0) return null;
  const end = t >= T(70);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 360, opacity: a * (end ? 1 : cl(k * 2)), textAlign: 'center', ...FONTW}}>
      <div style={{fontSize: 36, letterSpacing: '0.2em', color: P.mute}}>LA FED · HOY 9 DIC</div>
      <div style={{fontSize: 170, whiteSpace: 'nowrap', lineHeight: 1.1, letterSpacing: '-0.04em', color: P.white, textShadow: '0 0 70px rgba(127,178,255,0.4)'}}>4 – 4.25%</div>
      <div style={{fontSize: 44, color: P.amber, letterSpacing: '0.1em'}}>SUBIÓ ¼ DE PUNTO</div>
      {end && (
        <div style={{marginTop: 50, fontSize: 46, lineHeight: 1.12, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '20px 24px', opacity: cl(spr(f, T(73), 12, 200, 0.6) * 2)}}>¿Tienes crédito o compras dólares?</div>
      )}
    </div>
  );
};

const Mito: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(16), T(29) + 0.1);
  if (o <= 0) return null;
  const k1 = spr(f, T(16), 13, 190, 0.6);
  const cross = prog(t, T(27), T(28) + 0.5);
  const st = spr(f, T(28), 10, 220, 0.5);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 420, opacity: cl(k1 * 2), transform: `scale(${lerp(0.9, 1, k1)})`}}>
        <div style={{...paperCard, padding: '34px 34px 40px', position: 'relative'}}>
          <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: '#fff', background: P.coral, borderRadius: 999, padding: '6px 24px'}}>MITO</div>
          <div style={{fontSize: 70, lineHeight: 1.08, marginTop: 18, position: 'relative'}}>
            La tasa de EE.UU. no llega a tu bolsillo
            <div style={{position: 'absolute', left: 0, top: '50%', height: 12, width: `${cross * 100}%`, background: P.coral, borderRadius: 6}} />
          </div>
          {t >= T(28) - 0.07 && (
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
  const o = win(t, T(29), T(40) + 0.05);
  if (o <= 0) return null;
  const k = spr(f, T(29), 13, 190, 0.6);
  const k1 = spr(f, T(33), 12, 200, 0.6);
  const k2 = spr(f, T(36), 12, 200, 0.6);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 360, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 80}px)`}}>
        <div style={{...paperCard, padding: '26px 34px 34px', textAlign: 'center'}}>
          <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: P.ink, background: P.mint, borderRadius: 999, padding: '6px 24px'}}>REALIDAD</div>
          <div style={{fontSize: 66, lineHeight: 1.1, marginTop: 14}}>Puede mover</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 800, display: 'flex', gap: 24, justifyContent: 'center'}}>
        <div style={{...paperCard, padding: '22px 34px', textAlign: 'center', opacity: cl(k1 * 2), transform: `scale(${lerp(0.8, 1, k1)})`}}>
          <div style={{fontSize: 90}}>💵</div>
          <div style={{fontSize: 52}}>el dólar</div>
        </div>
        <div style={{...paperCard, padding: '22px 34px', textAlign: 'center', opacity: cl(k2 * 2), transform: `scale(${lerp(0.8, 1, k2)})`}}>
          <div style={{fontSize: 90}}>💳</div>
          <div style={{fontSize: 52}}>tus créditos</div>
        </div>
      </div>
    </div>
  );
};

const Bridge: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(40), T(70) - 0.1);
  if (o <= 0) return null;
  const k = spr(f, T(40), 13, 190, 0.6);
  const k2 = spr(f, T(51), 13, 190, 0.6);
  const k3 = spr(f, T(59), 13, 190, 0.6);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, display: 'flex', gap: 20, justifyContent: 'center', alignItems: 'center', opacity: cl(k * 2), transform: `translateY(${(1 - k) * 80}px)`}}>
        <div style={{...paperCard, padding: '16px 24px', textAlign: 'center'}}>
          <div style={{fontSize: 28, color: 'rgba(10,15,31,0.6)'}}>SEPTIEMBRE</div>
          <div style={{fontSize: 56}}>3.75–4%</div>
        </div>
        <div style={{fontSize: 64, color: P.white, opacity: cl(k2 * 2)}}>→</div>
        <div style={{...paperCard, padding: '16px 24px', textAlign: 'center', opacity: cl(k2 * 2), transform: `scale(${lerp(0.8, 1, k2)})`}}>
          <div style={{fontSize: 28, color: 'rgba(10,15,31,0.6)'}}>HOY</div>
          <div style={{fontSize: 56}}>4–4.25%</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 560, textAlign: 'center', opacity: cl(k2 * 2), fontSize: 64, color: P.white}}>2 alzas de <span style={{color: P.amber}}>¼ de punto</span></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 800, opacity: cl(k3 * 2), transform: `translateY(${(1 - k3) * 60}px)`}}>
        <div style={{fontSize: 40, letterSpacing: '0.14em', color: P.mute, textAlign: 'center', marginBottom: 20}}>ESTA SEMANA, REVISA PRECIOS</div>
        <div style={{display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap'}}>
          {['Dólares', 'Créditos'].map((x) => (
            <div key={x} style={{fontSize: 52, color: P.ink, background: P.amber, borderRadius: 999, padding: '12px 34px'}}>{x}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fed 9 dic 2026: tasa objetivo 4–4.25 % tras alza de 0.25 puntos (NPR, 1:05 p.m. CST; MPA). Sept 2026: 3.75–4 % (Euronews, 16 sep). Puede mover: no es pronóstico.';

export const S14Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Hero />
      <Mito />
      <Real />
      <Bridge />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 9 DIC · FED" total={S14_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s14-fed-sube/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S14Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'plum'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: P.white}}>La Fed subió su tasa</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 460, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 190, whiteSpace: 'nowrap', color: P.white, letterSpacing: '-0.04em', lineHeight: 1}}>4–4.25%</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 780, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: P.coral}}>MITO vs REALIDAD</div>
      <Frame serie="NOTICIA · 9 DIC · FED" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
