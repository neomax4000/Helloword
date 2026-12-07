// S10 · Semana de pruebas 2 · 7 dic 2026 · 19:00 · CON noticia
// Estructura: cuenta en vivo (3.5 % esperado; $100 → $103.50; $1,000 → +$35) · noticia: encuesta UMich dic 2026 · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s10-umich-esperan/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S10_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['TRES', 'CINCO', 'PRECIOS', 'MISHIGAN', 'SIETE', 'CIEN', 'DÓLARES', 'MIL', 'TREINTA', 'PRONÓSTICO'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(26), mood: 'steel'},
  {at: T(48), mood: 'forest'},
  {at: T(74), mood: 'plum'},
  {at: T(82), mood: 'navy'},
];
const win = (t: number, a: number, b: number) => t >= a - 0.05 && t < b;

const Pill: React.FC<{text: string; top: number; k: number; color?: string}> = ({text, top, k, color = P.white}) => (
  <div style={{position: 'absolute', left: 70, width: 830, top, display: 'flex', justifyContent: 'center', opacity: cl(k * 2), transform: `translateY(${(1 - k) * -20}px)`}}>
    <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.22)', borderRadius: 999, padding: '10px 30px', whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

const Big: React.FC<{text: string; top: number; size: number; color: string}> = ({text, top, size, color}) => (
  <div style={{position: 'absolute', left: 70, width: 830, top, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: '-0.03em', color, textShadow: '0 0 60px rgba(255,255,255,0.15)'}}>{text}</div>
);

const Label: React.FC<{text: string; top: number}> = ({text, top}) => (
  <div style={{position: 'absolute', left: 70, width: 830, top, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 32, letterSpacing: '0.18em', color: P.mute}}>{text}</div>
);

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (!win(t, 0, T(26))) return null;
  const out = 1 - prog(t, T(26) - 0.2, T(26) - 0.02);
  const k = spr(f, 0.02, 12, 200, 0.6);
  const k2 = spr(f, T(11), 12, 200, 0.6);
  return (
    <div style={{opacity: out}}>
      <Pill text="ENCUESTA UMICH · EE.UU. · 4 DIC 2026" top={330} k={Math.max(k, 0.01)} />
      <div style={{opacity: cl(k * 3), transform: `scale(${lerp(0.9, 1, k)})`}}><Big text="3.5%" top={440} size={300} color={P.amber} /></div>
      <Label text="INFLACIÓN ESPERADA A 1 AÑO" top={770} />
      {t >= T(11) - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 880, opacity: cl(k2 * 2), transform: `translateY(${(1 - k2) * 40}px)`}}>
          <div style={{borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '22px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.1, color: P.ink, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>Lo dicen los consumidores<br />de Estados Unidos</div>
        </div>
      )}
    </div>
  );
};

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (!win(t, T(26), T(48))) return null;
  const out = 1 - prog(t, T(48) - 0.2, T(48) - 0.02);
  const k = spr(f, T(26), 12, 200, 0.6);
  const b1 = easeOut(prog(t, T(29), T(31)));
  const b2 = easeOut(prog(t, T(31) + 0.1, T(31) + 0.6));
  const k3 = spr(f, T(35), 12, 200, 0.6);
  const W = 830;
  return (
    <div style={{opacity: out}}>
      <Pill text="INFLACIÓN ESPERADA A 1 AÑO" top={330} k={k} />
      <div style={{position: 'absolute', left: 70, width: W, top: 430, opacity: cl(k * 2)}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.white, marginBottom: 8}}>NOVIEMBRE</div>
        <div style={{height: 90, borderRadius: 22, background: 'rgba(255,255,255,0.1)', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${b1 * (3.7 / 5) * 100}%`, background: P.coral, borderRadius: 22}} />
          <div style={{position: 'absolute', right: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: P.white}}>3.7%</div>
        </div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.white, margin: '30px 0 8px'}}>DICIEMBRE</div>
        <div style={{height: 90, borderRadius: 22, background: 'rgba(255,255,255,0.1)', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${b2 * (3.5 / 5) * 100}%`, background: P.amber, borderRadius: 22}} />
          <div style={{position: 'absolute', right: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: P.white}}>3.5%</div>
        </div>
      </div>
      {t >= T(35) - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: W, top: 800, opacity: cl(k3 * 2), transform: `translateY(${(1 - k3) * 40}px)`}}>
          <div style={{borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '22px 20px', fontFamily: FONT, fontWeight: 800, color: P.ink, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>
            <div style={{fontSize: 30, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)'}}>ÁNIMO DEL CONSUMIDOR</div>
            <div style={{fontSize: 70, marginTop: 6}}>51.5 → <span style={{color: '#0f9d6b'}}>55.7</span></div>
          </div>
        </div>
      )}
    </div>
  );
};

const SceneC: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (!win(t, T(48), T(63))) return null;
  const out = 1 - prog(t, T(63) - 0.2, T(63) - 0.02);
  const k = spr(f, T(48), 12, 200, 0.6);
  const v = 100 + 3.5 * easeOut(prog(t, T(56), T(59) + 0.2));
  return (
    <div style={{opacity: out}}>
      <Pill text="$100 × 1.035" top={330} k={k} />
      <Big text={'$' + v.toFixed(2)} top={450} size={210} color={P.mint} />
      <Label text="EN UN AÑO" top={700} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 800, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 44, color: P.white, opacity: cl(spr(f, T(51), 12, 200, 0.6) * 2)}}>hoy: $100.00 dólares</div>
    </div>
  );
};

const SceneD: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (!win(t, T(63), T(74))) return null;
  const out = 1 - prog(t, T(74) - 0.2, T(74) - 0.02);
  const k = spr(f, T(63), 12, 200, 0.6);
  const k2 = spr(f, T(69), 10, 220, 0.5);
  return (
    <div style={{opacity: out}}>
      <Pill text="$1,000 de súper × 3.5 %" top={330} k={k} />
      <Big text="$1,000" top={450} size={190} color={P.white} />
      {t >= T(69) - 0.05 && (
        <div style={{opacity: cl(k2 * 2), transform: `scale(${lerp(1.5, 1, k2)})`}}><Big text="+$35" top={700} size={230} color={P.coral} /></div>
      )}
    </div>
  );
};

const SceneE: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(74) - 0.05) return null;
  const k = spr(f, T(74), 10, 220, 0.5);
  const k2 = spr(f, T(82), 12, 200, 0.6);
  return (
    <>
      {t < T(82) - 0.1 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 560, display: 'flex', justifyContent: 'center', opacity: cl(k * 2), transform: `rotate(-4deg) scale(${lerp(1.6, 1, k)})`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, color: '#fff', background: P.coral, borderRadius: 22, padding: '18px 36px', textAlign: 'center', lineHeight: 1.1, boxShadow: '0 0 40px rgba(255,90,95,0.5)'}}>EXPECTATIVA<br />NO ES PRONÓSTICO</div>
        </div>
      )}
      {t >= T(82) - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 760, opacity: cl(k2 * 2), transform: `translateY(${(1 - k2) * 40}px)`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '22px 28px'}}>¿Cuánto subió tu súper este mes?</div>
        </div>
      )}
    </>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuente: University of Michigan, Surveys of Consumers, preliminar dic 2026 (inflación esperada 3.5 % vs 3.7 %; sentimiento 55.7 vs 51.5); Xinhua, 4 dic. Cuentas: ejemplo hipotético.';

export const S10Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <SceneA />
      <SceneB />
      <SceneC />
      <SceneD />
      <SceneE />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="NOTICIA · 4 DIC · EE.UU." total={S10_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s10-umich-esperan/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S10Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'navy'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 66, color: P.white}}>EE.UU. espera precios</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 300, color: P.amber, letterSpacing: '-0.03em', lineHeight: 1}}>+3.5%</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 790, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: P.white}}>en un año</div>
      <Frame serie="NOTICIA · 4 DIC · EE.UU." total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
