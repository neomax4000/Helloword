// S06 · Semana de pruebas 2 · 5 dic 2026 · 19:00 · CON noticia (cierre del peso, 4 dic 2026)
// Estructura: mito vs realidad (titular: peso en su nivel más bajo del año → dato: 7 pesos por cada 100 dólares en un día) · ~24 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s06-peso-mito/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S06_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['DÓLAR', 'DIECINUEVE', 'MITO', 'REALIDAD', 'SIETE', 'DATO', 'DÓLARES', 'TITULAR'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(12), mood: 'plum'},
  {at: T(29), mood: 'forest'},
  {at: T(51), mood: 'steel'},
  {at: T(68), mood: 'navy'},
];
const win = (t: number, a: number, b: number) => cl(prog(t, a, a + 0.15)) * (1 - cl(prog(t, b, b + 0.15)));
const FONTW: React.CSSProperties = {fontFamily: FONT, fontWeight: 800};
const paperCard: React.CSSProperties = {borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink};

const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, 0.02, 12, 200, 0.6);
  const a = Math.max(1 - prog(t, T(12) - 0.12, T(12) + 0.05), cl(prog(t, T(68) - 0.1, T(68) + 0.2)));
  if (a <= 0) return null;
  const end = t >= T(68);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 360, opacity: a * (end ? 1 : cl(k * 2)), textAlign: 'center', ...FONTW}}>
      <div style={{fontSize: 36, letterSpacing: '0.2em', color: P.mute}}>DÓLAR · CIERRE VIE 4 DIC</div>
      <div style={{fontSize: 300, lineHeight: 1.05, letterSpacing: '-0.04em', color: P.white, textShadow: '0 0 70px rgba(127,178,255,0.4)'}}>$19.81</div>
      <div style={{fontSize: 44, color: P.amber, letterSpacing: '0.1em'}}>PESOS POR DÓLAR</div>
      {end && (
        <div style={{marginTop: 50, fontSize: 46, lineHeight: 1.12, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '20px 24px', opacity: cl(spr(f, T(71), 12, 200, 0.6) * 2)}}>¿Compras algo en dólares?</div>
      )}
    </div>
  );
};

const Mito: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(12), T(29) + 0.1);
  if (o <= 0) return null;
  const k1 = spr(f, T(12), 13, 190, 0.6);
  const k2 = spr(f, T(22), 13, 190, 0.6);
  const cross = prog(t, T(29) - 0.15, T(29) + 0.2);
  const st = spr(f, T(29) - 0.05, 10, 220, 0.5);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, opacity: cl(k1 * 2), transform: `translateY(${(1 - k1) * 80}px)`}}>
        <div style={{...paperCard, padding: '24px 34px 30px'}}>
          <div style={{fontSize: 30, letterSpacing: '0.18em', color: 'rgba(10,15,31,0.55)'}}>TITULAR</div>
          <div style={{fontSize: 62, lineHeight: 1.08}}>El peso, en su nivel más bajo del año</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 720, opacity: cl(k2 * 2), transform: `scale(${lerp(0.9, 1, k2)})`}}>
        <div style={{...paperCard, padding: '34px 34px 40px', position: 'relative'}}>
          <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: '#fff', background: P.coral, borderRadius: 999, padding: '6px 24px'}}>MITO</div>
          <div style={{fontSize: 66, lineHeight: 1.08, marginTop: 18, position: 'relative'}}>
            Tu dinero ya vale mucho menos
            <div style={{position: 'absolute', left: 0, top: '50%', height: 12, width: `${cross * 100}%`, background: P.coral, borderRadius: 6}} />
          </div>
          {t >= T(29) - 0.07 && (
            <div style={{position: 'absolute', right: 16, top: -34, transform: `rotate(-8deg) scale(${lerp(1.8, 1, st)})`, opacity: cl(st * 2), fontSize: 60, color: '#fff', background: P.coral, borderRadius: 18, padding: '6px 28px'}}>EXAGERADO</div>
          )}
        </div>
      </div>
    </div>
  );
};

const Real: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(29), T(51) + 0.05);
  if (o <= 0) return null;
  const k = spr(f, T(29), 13, 190, 0.6);
  const k7 = spr(f, T(36), 9, 220, 0.5);
  const k1 = spr(f, T(40), 12, 200, 0.6);
  const k2 = spr(f, T(46), 12, 200, 0.6);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 80}px)`}}>
        <div style={{...paperCard, padding: '26px 34px 34px', textAlign: 'center'}}>
          <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: P.ink, background: P.mint, borderRadius: 999, padding: '6px 24px'}}>REALIDAD · EN UN DÍA</div>
          <div style={{fontSize: 54, marginTop: 14}}>100 dólares costaron</div>
          <div style={{opacity: cl(k7 * 2), transform: `scale(${lerp(1.6, 1, k7)}) rotate(-3deg)`, fontSize: 250, lineHeight: 1.05, color: '#119B6B', letterSpacing: '-0.03em'}}>+$7</div>
          <div style={{fontSize: 38, color: 'rgba(10,15,31,0.6)'}}>pesos más</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, display: 'flex', gap: 24, justifyContent: 'center'}}>
        <div style={{...paperCard, padding: '14px 30px', textAlign: 'center', opacity: cl(k1 * 2), transform: `scale(${lerp(0.8, 1, k1)})`}}>
          <div style={{fontSize: 28, color: 'rgba(10,15,31,0.6)'}}>ANTES</div>
          <div style={{fontSize: 70}}>$1,974</div>
        </div>
        <div style={{alignSelf: 'center', fontSize: 70, color: P.white, opacity: cl(k2 * 2)}}>→</div>
        <div style={{...paperCard, padding: '14px 30px', textAlign: 'center', opacity: cl(k2 * 2), transform: `scale(${lerp(0.8, 1, k2)})`}}>
          <div style={{fontSize: 28, color: 'rgba(10,15,31,0.6)'}}>CIERRE</div>
          <div style={{fontSize: 70}}>$1,981</div>
        </div>
      </div>
    </div>
  );
};

const Bridge: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(51), T(68) - 0.1);
  if (o <= 0) return null;
  const k = spr(f, T(51), 13, 190, 0.6);
  const k2 = spr(f, T(60), 13, 190, 0.6);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 360, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 80}px)`}}>
        <div style={{...paperCard, padding: '30px 34px 36px', textAlign: 'center'}}>
          <div style={{fontSize: 34, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)'}}>EN LA SEMANA</div>
          <div style={{fontSize: 92, lineHeight: 1.05}}>menos de <span style={{color: P.coral}}>1 %</span></div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 760, opacity: cl(k2 * 2), transform: `translateY(${(1 - k2) * 60}px)`}}>
        <div style={{fontSize: 40, letterSpacing: '0.14em', color: P.mute, textAlign: 'center', marginBottom: 20}}>SE NOTA EN LO QUE COMPRAS EN DÓLARES</div>
        <div style={{display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap'}}>
          {['Viajes', 'Apps', 'Electrónicos'].map((x) => (
            <div key={x} style={{fontSize: 52, color: P.ink, background: P.amber, borderRadius: 999, padding: '12px 34px'}}>{x}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. USD/MXN al cierre: 19.8098 vs 19.7427 previo (Banxico, vía El Mañana, 4 dic 2026); La Jornada, 4 dic: 19.80, −0.66 % semanal. Cálculo ilustrativo de 100 dólares.';

export const S06Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Hero />
      <Mito />
      <Real />
      <Bridge />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 4 DIC · PESO" total={S06_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s06-peso-mito/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S06Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'plum'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.white}}>Dólar al cierre del viernes</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 280, color: P.white, letterSpacing: '-0.04em', lineHeight: 1}}>$19.81</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 780, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: P.coral}}>TITULAR vs DATO</div>
      <Frame serie="NOTICIA · 4 DIC · PESO" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
