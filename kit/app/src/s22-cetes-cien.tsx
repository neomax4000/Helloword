// S22 · 26 dic 2026 · 12:00 · SIN noticia · familia C (Cetes e interés compuesto)
// Estructura: mito vs realidad (Cetesdirecto desde 100 pesos, sin rendimiento) · ~12.6 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s22-cetes-cien/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S22_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['CIEN', 'CETES', 'MITO', 'REALIDAD', 'EMPEZAR', 'MONTO', 'DIRECTO'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(7), mood: 'plum'},
  {at: T(13), mood: 'forest'},
  {at: T(22), mood: 'navy'},
];
const win = (t: number, a: number, b: number) => cl(prog(t, a, a + 0.15)) * (1 - cl(prog(t, b, b + 0.15)));
const FONTW: React.CSSProperties = {fontFamily: FONT, fontWeight: 800};
const paperCard: React.CSSProperties = {borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink};
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const a = Math.max(1 - prog(t, T(7) - 0.12, T(7) + 0.05), cl(prog(t, T(22) - 0.1, T(22) + 0.2)));
  if (a <= 0) return null;
  const k = spr(f, 0.02, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 380, opacity: a * cl(k * 2), textAlign: 'center', ...FONTW}}>
      <div style={{fontSize: 40, letterSpacing: '0.2em', color: P.mute}}>PARA INVERTIR EN CETES</div>
      <div style={{fontSize: 300, lineHeight: 1.05, letterSpacing: '-0.04em', color: '#7CF0B8', textShadow: '0 0 70px rgba(124,240,184,0.35)', transform: `scale(${lerp(0.85, 1, k)})`}}>$100</div>
      <div style={{fontSize: 48, color: P.amber, letterSpacing: '0.1em', marginTop: 10}}>BASTAN</div>
    </div>
  );
};

const Mito: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = win(t, T(7), T(13) + 0.1);
  if (o <= 0) return null;
  const k = spr(f, T(7), 13, 190, 0.6);
  const cross = prog(t, T(9) - 0.1, T(10) + 0.2);
  const st = spr(f, T(11) + 0.1, 10, 220, 0.5);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 480, opacity: cl(k * 2), transform: `scale(${lerp(0.9, 1, k)})`}}>
        <div style={{...paperCard, padding: '34px 34px 44px', position: 'relative'}}>
          <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: '#fff', background: P.coral, borderRadius: 999, padding: '6px 24px'}}>MITO</div>
          <div style={{fontSize: 70, lineHeight: 1.08, marginTop: 20, position: 'relative'}}>
            Para invertir en Cetes necesitas mucho dinero
            <div style={{position: 'absolute', left: 0, top: '50%', height: 12, width: `${cross * 100}%`, background: P.coral, borderRadius: 6}} />
          </div>
          {t >= T(11) + 0.05 && (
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
  const o = win(t, T(13), T(22) + 0.05);
  if (o <= 0) return null;
  const k = spr(f, T(13), 13, 190, 0.6);
  const k1 = spr(f, T(15), 12, 200, 0.6);
  const k2 = spr(f, T(20), 12, 200, 0.6);
  const kr = spr(f, T(20)+0.3, 9, 220, 0.5);
  return (
    <div style={{opacity: o, ...FONTW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 80}px)`}}>
        <div style={{...paperCard, padding: '26px 34px 34px', textAlign: 'center'}}>
          <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: P.ink, background: P.mint, borderRadius: 999, padding: '6px 24px'}}>REALIDAD</div>
          <div style={{fontSize: 70, marginTop: 24, opacity: cl(k1 * 2), transform: `scale(${lerp(0.8, 1, k1)})`}}>Cetes<span style={{color: P.mute}}> · </span>Cetesdirecto</div>
          <div style={{fontSize: 38, color: 'rgba(10,15,31,0.6)', marginTop: 8}}>monto mínimo para comenzar</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 800, textAlign: 'center', opacity: cl(kr * 2), transform: `scale(${lerp(1.5, 1, kr)}) rotate(-2deg)`}}>
        <div style={{fontSize: 40, letterSpacing: '0.16em', color: P.mute}}>DESDE</div>
        <div style={{fontSize: 250, lineHeight: 1.05, color: '#7CF0B8', letterSpacing: '-0.03em', textShadow: '0 0 60px rgba(124,240,184,0.35)'}}>$100</div>
      </div>
    </div>
  );
};

const Habit: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(22)) return null;
  const k = spr(f, T(22), 13, 190, 0.6);
  const k2 = spr(f, T(26), 12, 200, 0.6);
  return (
    <div style={FONTW}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 900, textAlign: 'center', opacity: cl(k * 2), transform: `translateY(${(1 - k) * 60}px)`, fontSize: 68, lineHeight: 1.08, color: P.white}}>
        lo difícil no es el <span style={{color: P.amber}}>monto</span>: es <span style={{color: P.mint}}>empezar</span>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 1075, textAlign: 'center', opacity: cl(k2 * 2), transform: `scale(${lerp(0.85, 1, k2)})`, fontSize: 46, lineHeight: 1.12, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '20px 24px'}}>¿Con cuánto empezarías tú?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Monto mínimo según Cetesdirecto (gob.mx; Expansión, 26 nov 2026). Sin rendimiento: el valor puede subir o bajar; no es garantía.';

export const S22Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Hero />
      <Mito />
      <Real />
      <Habit />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="CETES · MITO VS REALIDAD" total={S22_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s22-cetes-cien/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S22Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'plum'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.white}}>Para invertir en Cetes bastan</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 260, color: '#7CF0B8', letterSpacing: '-0.04em', lineHeight: 1}}>$100</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 760, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: P.coral}}>MITO vs REALIDAD</div>
      <Frame serie="CETES · MITO VS REALIDAD" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
