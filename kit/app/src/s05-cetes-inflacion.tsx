// S05 · Semana de pruebas 2 · 5 dic 2026 · 12:00 · SIN noticia
// Estructura: duelo A vs B (colchón vs Cetes 28 días, frente a la inflación) · familia C · ~27 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s05-cetes-inflacion/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S05_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['DIEZ', 'MIL', 'PIERDEN', 'COLCHÓN', 'CETES', 'INFLACIÓN', 'GANA', 'SEMANA', 'QUIETO'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(9), mood: 'plum'},
  {at: T(30), mood: 'forest'},
  {at: T(69), mood: 'navy'},
];
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const END_FADE = T(69) - 0.1;

const Hero: React.FC<{final?: boolean}> = ({final}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, 0.02, 12, 200, 0.6);
  const loss = spr(f, final ? T(69) + 0.3 : T(5), 9, 220, 0.5);
  const a = final ? cl(prog(t, T(69) - 0.1, T(69) + 0.2)) : 1 - prog(t, T(9) - 0.12, T(9) + 0.05);
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 340, opacity: a * cl(final ? 1 : k * 2), transform: `scale(${final ? 1 : lerp(0.92, 1, k)})`, fontFamily: FONT, fontWeight: 800, textAlign: 'center'}}>
      <div style={{borderRadius: 40, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '36px 20px 40px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink}}>
        <div style={{fontSize: 36, letterSpacing: '0.18em', color: 'rgba(10,15,31,0.6)'}}>QUIETOS UN AÑO</div>
        <div style={{fontSize: 190, lineHeight: 1.05, letterSpacing: '-0.03em'}}>$10,000</div>
      </div>
      <div style={{marginTop: 40, opacity: cl(loss * 2), transform: `scale(${lerp(1.7, 1, loss)}) rotate(-3deg)`}}>
        <div style={{display: 'inline-block', fontSize: 190, lineHeight: 1.05, color: P.coral, textShadow: '0 0 60px rgba(255,90,95,0.45)'}}>−$361</div>
        <div style={{fontSize: 34, letterSpacing: '0.16em', color: P.mute}}>DE PODER DE COMPRA</div>
      </div>
      {final && (
        <div style={{marginTop: 36, fontSize: 46, lineHeight: 1.12, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '20px 24px', opacity: cl(spr(f, T(72), 12, 200, 0.6) * 2)}}>¿Dónde está tu dinero hoy?</div>
      )}
    </div>
  );
};

const Duel: React.FC<{who: 'A' | 'B'}> = ({who}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const A = who === 'A';
  const at = A ? T(9) : T(30);
  const k = spr(f, at, 13, 190, 0.6);
  const out = 1 - prog(t, END_FADE, END_FADE + 0.15);
  const v1 = spr(f, A ? T(20) : T(42), 10, 200, 0.6);
  const v2 = spr(f, T(50), 10, 200, 0.6);
  const col = A ? P.coral : P.mint;
  const top = A ? 320 : 700;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top, opacity: cl(k * 2) * out, transform: `translateY(${(1 - k) * 90}px)`, fontFamily: FONT, fontWeight: 800}}>
      <div style={{borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '24px 34px 28px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink, minHeight: 340, position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{fontSize: 32, letterSpacing: '0.14em', color: '#fff', background: col, borderRadius: 999, padding: '4px 22px', color: A ? '#fff' : P.ink}}>{A ? 'A' : 'B'}</div>
          <div style={{fontSize: 44}}>{A ? 'Colchón · inflación 3.75 %' : 'Cetes 28 días · 6.20 %'}</div>
        </div>
        <div style={{opacity: cl(v1 * 2), transform: `scale(${lerp(0.7, 1, v1)})`, marginTop: 10}}>
          <div style={{fontSize: 30, letterSpacing: '0.12em', color: 'rgba(10,15,31,0.6)'}}>{A ? 'EN UN AÑO VALEN' : 'EN UN AÑO (SI LA TASA SE MANTUVIERA)'}</div>
          <div style={{fontSize: 130, lineHeight: 1.05, letterSpacing: '-0.02em', color: A ? P.coral : '#119B6B'}}>{fmt(A ? 9639 : 10620)}</div>
        </div>
        {!A && (
          <div style={{display: 'inline-block', marginTop: 6, opacity: cl(v2 * 2), transform: `scale(${lerp(0.7, 1, v2)})`, fontSize: 38, background: P.ink, color: P.mint, borderRadius: 18, padding: '8px 22px'}}>menos inflación: {fmt(10236)}</div>
        )}
      </div>
    </div>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(56) - 0.05) return null;
  const k = spr(f, T(56), 9, 220, 0.5);
  const out = 1 - prog(t, END_FADE, END_FADE + 0.15);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 1180, textAlign: 'center', opacity: cl(k * 2) * out, transform: `scale(${lerp(1.6, 1, k)}) rotate(-2deg)`, fontFamily: FONT, fontWeight: 800}}>
      <div style={{display: 'inline-block', fontSize: 64, color: P.ink, background: P.amber, borderRadius: 24, padding: '4px 44px'}}>GANA B</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin impuestos ni comisiones; la tasa de Cetes cambia en cada subasta y no es garantía. Cetes 28 d 6.20 % (Excélsior 1 dic 2026; cetes.app 4 dic). Inflación oct 3.75 % (INEGI, 9 nov).';

export const S05Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Hero />
      <Duel who="A" />
      <Duel who="B" />
      <Verdict />
      <Hero final />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="FINANZAS FÁCILES · CETES" total={S05_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s05-cetes-inflacion/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S05Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'plum'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: P.white}}>Diez mil pesos quietos</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 450, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 250, color: P.coral, letterSpacing: '-0.03em', lineHeight: 1}}>−$361</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 780, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 90, color: P.mint}}>COLCHÓN vs CETES</div>
      <Frame serie="FINANZAS FÁCILES · CETES" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
