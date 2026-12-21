// S17 · 21 dic 2026 · 12:00 · SIN noticia
// Estructura: mito vs realidad (a tu Afore no le puedes poner dinero extra → sí, desde $50) · familia B Afore y Buró · ~13 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s17-afore-extra/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S17_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const LOOP = S17_TOTAL - 0.4;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['AFORE', 'EXTRA', 'FALSO', 'CINCUENTA', 'OCHO', 'CIEN', 'MÓVIL', 'MITO'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(10), mood: 'forest'},
  {at: T(16), mood: 'plum'},
  {at: T(29), mood: 'steel'},
  {at: LOOP, mood: 'navy'},
];
const paper = `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`;
const box: React.CSSProperties = {position: 'absolute', left: 70, width: 830, fontFamily: FONT, fontWeight: 800, textAlign: 'center'};

// Primer cuadro (y último, para el bucle): el mito arriba y el dato de $50 abajo
const Mito: React.FC<{stamp: boolean}> = ({stamp}) => {
  const f = useCurrentFrame();
  const s = spr(f, T(10), 10, 220, 0.5);
  const cross = stamp ? prog(f / FPS, T(10), T(10) + 0.3) : 0;
  return (
    <>
      <div style={{...box, top: 350, textAlign: 'left'}}>
        <div style={{borderRadius: 36, background: paper, padding: '34px 40px 44px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', position: 'relative'}}>
          <div style={{display: 'inline-block', fontSize: 34, letterSpacing: '0.18em', color: '#fff', background: P.coral, borderRadius: 999, padding: '6px 28px'}}>MITO</div>
          <div style={{fontSize: 82, lineHeight: 1.1, color: P.ink, marginTop: 22, textDecoration: cross > 0.5 ? 'line-through' : 'none', textDecorationColor: P.coral, textDecorationThickness: 10}}>A tu Afore no le puedes poner dinero extra</div>
          {stamp && (
            <div style={{position: 'absolute', right: 20, top: -34, transform: `rotate(-8deg) scale(${lerp(1.8, 1, s)})`, opacity: cl(s * 2), fontSize: 72, color: '#fff', background: P.coral, borderRadius: 18, padding: '8px 34px', boxShadow: '0 0 40px rgba(255,90,95,0.5)'}}>FALSO</div>
          )}
        </div>
      </div>
      <div style={{...box, top: 850, fontSize: 250, lineHeight: 1, color: P.amber, textShadow: '0 0 60px rgba(255,194,71,0.4)'}}>$50</div>
      <div style={{...box, top: 1120, fontSize: 44, letterSpacing: '0.14em', color: P.white}}>APORTACIÓN EXTRA</div>
    </>
  );
};

const Desde: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, T(11), 12, 200, 0.6);
  return (
    <>
      <div style={{...box, top: 370, fontSize: 80, color: P.white, opacity: cl(k * 2)}}>SÍ PUEDES</div>
      <div style={{...box, top: 500, fontSize: 56, letterSpacing: '0.3em', color: P.mute, opacity: cl(k * 2)}}>DESDE</div>
      <div style={{...box, top: 580, fontSize: 340, lineHeight: 1, color: P.mint, textShadow: '0 0 70px rgba(53,224,161,0.4)', transform: `scale(${lerp(0.7, 1, spr(f, T(13), 9, 200, 0.6))})`}}>$50</div>
      {[0, 1, 2].map((i) => {
        const p = prog(t, T(14) + i * 0.18, T(14) + i * 0.18 + 0.35);
        return <div key={i} style={{position: 'absolute', left: 320 + i * 140, top: lerp(890, 1010, p * p), width: 90, height: 90, borderRadius: 99, background: P.amber, border: '6px solid #E59A12', opacity: p > 0 ? 1 : 0}} />;
      })}
      <div style={{...box, top: 1100}}>
        <div style={{display: 'inline-block', borderRadius: 28, background: paper, color: P.ink, fontSize: 52, padding: '16px 60px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>TU AFORE</div>
      </div>
    </>
  );
};

const Ocho: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, T(16), 12, 200, 0.6);
  const lit = Math.round(8 * prog(t, T(21) - 0.05, T(21) + 0.5));
  return (
    <div style={{opacity: cl(k * 2)}}>
      <div style={{...box, top: 340, fontSize: 44, letterSpacing: '0.14em', color: P.mute}}>EN 2024, CON CUENTA AFORE</div>
      <div style={{position: 'absolute', left: 215, top: 430, width: 540, display: 'flex', flexWrap: 'wrap', gap: 10}}>
        {Array.from({length: 100}, (_, i) => (
          <div key={i} style={{width: 45, height: 45, borderRadius: 99, background: i < lit ? P.mint : 'rgba(255,255,255,0.2)', boxShadow: i < lit ? '0 0 18px rgba(53,224,161,0.8)' : 'none', opacity: cl(spr(f, T(16) + i * 0.006, 14, 220, 0.5) * 2)}} />
        ))}
      </div>
      <div style={{...box, top: 1000, fontSize: 130, lineHeight: 1, color: P.mint, whiteSpace: 'nowrap', opacity: t >= T(21) - 0.05 ? 1 : 0}}>8 de cada 100</div>
      <div style={{...box, top: 1150, fontSize: 46, color: P.white, opacity: t >= T(25) - 0.05 ? 1 : 0}}>aportaron dinero extra</div>
    </div>
  );
};

const App: React.FC = () => {
  const f = useCurrentFrame();
  const k = spr(f, T(29), 12, 200, 0.6);
  const tap = spr(f, T(32), 8, 220, 0.5);
  return (
    <div style={{opacity: cl(k * 2), transform: `translateY(${(1 - k) * 60}px)`}}>
      <div style={{position: 'absolute', left: 235, top: 340, width: 500, height: 560, borderRadius: 56, background: '#10162B', border: '10px solid #2B3350', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', fontFamily: FONT, fontWeight: 800, textAlign: 'center'}}>
        <div style={{fontSize: 44, color: P.white, marginTop: 34}}>AforeMóvil</div>
        <div style={{margin: '36px 34px 0', borderRadius: 28, background: paper, color: P.ink, fontSize: 42, lineHeight: 1.15, padding: '26px 10px', transform: `scale(${lerp(1.08, 1, tap)})`}}>Ahorro voluntario</div>
        <div style={{margin: '30px 34px 0', fontSize: 130, color: P.mint, lineHeight: 1.1}}>$50</div>
        <div style={{margin: '24px 34px 0', borderRadius: 999, background: P.amber, color: P.ink, fontSize: 44, padding: '14px 0'}}>Aportar</div>
      </div>
      <div style={{...box, top: 950}}>
        <div style={{fontSize: 50, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 28px'}}>¿Ya le pusiste dinero extra a tu Afore?</div>
      </div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. ENIF 2024 (INEGI, CNBV): 8 % de quienes tienen cuenta Afore aportó de forma voluntaria. Mínimo de $50. Pantalla ilustrativa.';
const SERIE = 'FINANZAS FÁCILES · AFORE';

export const S17Main: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <Brand value={CANAL}>
      <AbsoluteFill style={{background: P.ink}}>
        <Backdrop moods={MOOD_AT} />
        {t < T(11) - 0.05 ? <Mito stamp={t >= T(10) - 0.02} /> : t < T(16) - 0.05 ? <Desde /> : t < T(29) - 0.05 ? <Ocho /> : t < LOOP ? <App /> : <Mito stamp={false} />}
        <Grain />
        {t < LOOP && <Captions groups={groups} keys={KEYS} y={1240} />}
        <Frame serie={SERIE} total={S17_TOTAL} nota={NOTA} />
        {audio && <Audio src={staticFile('s17-afore-extra/voz_mix.wav')} />}
      </AbsoluteFill>
    </Brand>
  );
};

export const S17Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{...box, top: 360, fontSize: 86, lineHeight: 1.1, color: P.white}}>Ponle dinero extra a tu Afore</div>
      <div style={{...box, top: 640, fontSize: 56, letterSpacing: '0.3em', color: P.mute}}>DESDE</div>
      <div style={{...box, top: 720, fontSize: 360, lineHeight: 1, color: P.mint}}>$50</div>
      <div style={{...box, top: 1130, fontSize: 90, color: P.coral}}>MITO: FALSO</div>
      <Frame serie={SERIE} total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
