// S02 · Semana de pruebas 2 · 3 dic 2026 · 19:00 · CON noticia (reacción EE.UU.)
// Estructura: cuenta en vivo (76,000 vs 80,000 esperado; octubre 86,000 → 67,000) · 30 s máx · voz 3
// Fuentes: Reuters (Lucia Mutikani, 2 dic 2026) y Fox Business (2 dic 2026). Sin pronósticos.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s02-adp-empleo/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S02_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['SETENTA', 'SEIS', 'MIL', 'OCHENTA', 'OCTUBRE', 'VIERNES', 'FED', 'DÓLAR', 'TASAS', 'DIECINUEVE'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: blocks[2].s, mood: 'steel'},
  {at: blocks[4].s, mood: 'plum'},
  {at: blocks[7].s, mood: 'navy'},
];
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const A1 = blocks[2].s - 0.05; // fin escena A
const B1 = blocks[4].s - 0.05; // fin escena B
const C1 = blocks[6].s - 0.05; // fin escena C
const X0 = 70;
const W0 = 830;

const Sc: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < a - 0.05 || t > b + 0.3) return null;
  const k = spr(f, a, 14, 200, 0.6);
  const out = 1 - prog(t, b, b + 0.22);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1300, opacity: cl(k * 2) * out, transform: `translateY(${(1 - k) * 40}px)`}}>{children}</div>;
};
const Lbl: React.FC<{y: number; children: React.ReactNode; color?: string; size?: number}> = ({y, children, color = P.mute, size = 32}) => (
  <div style={{position: 'absolute', left: X0, width: W0, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: size, letterSpacing: '0.16em', color}}>{children}</div>
);
const Num: React.FC<{y: number; size: number; color?: string; children: React.ReactNode; strike?: number}> = ({y, size, color = P.white, children, strike = 0}) => (
  <div style={{position: 'absolute', left: X0, width: W0, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: '-0.03em', color, textShadow: '0 0 60px rgba(53,224,161,0.25)'}}>
    <span style={{position: 'relative', display: 'inline-block'}}>
      {children}
      {strike > 0 && <span style={{position: 'absolute', left: -10, top: '52%', height: size * 0.07, width: `${strike * 108}%`, background: P.coral, borderRadius: 8}} />}
    </span>
  </div>
);
const Chip2: React.FC<{y: number; at: number; children: React.ReactNode; bg?: string; ink?: string; size?: number}> = ({y, at, children, bg = P.coral, ink = P.white, size = 70}) => {
  const f = useCurrentFrame();
  const k = spr(f, at, 11, 210, 0.55);
  return (
    <div style={{position: 'absolute', left: X0, width: W0, top: y, display: 'flex', justifyContent: 'center', opacity: cl(k * 2), transform: `scale(${lerp(0.6, 1, k)})`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: size, color: ink, background: bg, borderRadius: 28, padding: '10px 40px', whiteSpace: 'nowrap', boxShadow: '0 0 50px rgba(0,0,0,0.35)'}}>{children}</div>
    </div>
  );
};
const Bars: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const a = easeOut(prog(t, T(12), T(12) + 0.6));
  const b = easeOut(prog(t, T(15) - 0.2, T(15) + 0.5));
  const real = (76 / 80) * W0;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 770, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: P.mute, letterSpacing: '0.12em'}}>ESPERADO · 80,000</div>
      <div style={{position: 'absolute', left: X0, top: 816, width: W0 * a, height: 54, borderRadius: 18, background: 'rgba(255,255,255,0.14)', border: '3px dashed rgba(255,255,255,0.5)', boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: X0, top: 900, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: P.mint, letterSpacing: '0.12em'}}>REAL · 76,000</div>
      <div style={{position: 'absolute', left: X0, top: 946, width: real * Math.min(1, easeOut(prog(t, T(0), T(10)))), height: 54, borderRadius: 18, background: P.mint}} />
      <div style={{position: 'absolute', left: X0 + real, top: 946, width: (W0 - real) * b, height: 54, borderRadius: '0 18px 18px 0', background: P.coral, opacity: b}} />
    </>
  );
};
const CalCard: React.FC<{y: number; at: number; day: string; mon: string; l1: string; l2: string; hot?: boolean}> = ({y, at, day, mon, l1, l2, hot}) => {
  const f = useCurrentFrame();
  const k = spr(f, at, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: X0, width: W0, top: y, height: 190, opacity: cl(k * 2), transform: `translateX(${(1 - k) * -140}px)`}}>
      <div style={{height: '100%', borderRadius: 34, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 32px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', fontFamily: FONT, color: P.ink}}>
        <div style={{width: 130, textAlign: 'center', background: hot ? P.coral : P.ink, color: P.white, borderRadius: 24, padding: '10px 0'}}>
          <div style={{fontSize: 24, fontWeight: 700, letterSpacing: '0.12em'}}>{mon}</div>
          <div style={{fontSize: 74, fontWeight: 800, lineHeight: 1}}>{day}</div>
        </div>
        <div>
          <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.1}}>{l1}</div>
          <div style={{fontSize: 32, fontWeight: 600, color: 'rgba(10,15,31,0.65)', marginTop: 6}}>{l2}</div>
        </div>
      </div>
    </div>
  );
};
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < C1) return null;
  const k = spr(f, C1 + 0.1, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: X0, width: W0, top: 900, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.12, textAlign: 'center', color: P.ink, background: P.amber, borderRadius: 30, padding: '26px 30px', boxShadow: '0 0 60px rgba(255,194,71,0.45)'}}>¿Qué dato de EE.UU. sigues tú?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. ADP es un reporte privado; el oficial es el del BLS. Fuentes: Reuters y Fox Business, 2 dic 2026. Sin pronósticos.';

export const S02Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Sc a={0} b={A1}>
        <Lbl y={330}>EMPLEOS PRIVADOS · NOVIEMBRE</Lbl>
        <Num y={400} size={230} color={P.mint}>76,000</Num>
        <Lbl y={650} size={30}>REPORTE ADP · EE.UU.</Lbl>
        <Bars />
        <Chip2 y={1060} at={T(15)} size={76}>−4,000</Chip2>
      </Sc>
      <Sc a={blocks[2].s} b={B1}>
        <Lbl y={330}>OCTUBRE</Lbl>
        <Num y={400} size={190} color="rgba(255,255,255,0.6)" strike={easeOut(prog(useCurrentFrame() / FPS, T(22), T(22) + 0.4))}>86,000</Num>
        <Num y={640} size={230} color={P.amber}>{prog(useCurrentFrame() / FPS, T(27) - 0.1, T(27) + 0.3) > 0 ? '67,000' : ''}</Num>
        <Chip2 y={930} at={T(32)} size={74}>−19,000 de corrección</Chip2>
      </Sc>
      <Sc a={blocks[4].s} b={C1}>
        <Lbl y={330}>LO QUE SIGUE</Lbl>
        <CalCard y={420} at={T(42)} mon="VIE" day="4" l1="Empleo oficial (BLS)" l2="Se esperan +90,000" hot />
        <CalCard y={650} at={T(52)} mon="MIÉ" day="9" l1="Decisión de la Fed" l2="Mueve el dólar y las tasas" />
      </Sc>
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="NOTICIA · EE.UU. · 3 DIC" total={S02_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s02-adp-empleo/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S02Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'navy'}]} />
      <Lbl y={330}>EMPLEOS PRIVADOS · EE.UU.</Lbl>
      <Num y={400} size={230} color={P.mint}>76,000</Num>
      <Lbl y={660} size={34}>ESPERABAN 80,000</Lbl>
      <Chip2 y={780} at={0} size={90}>−4,000</Chip2>
      <div style={{position: 'absolute', left: X0, width: W0, top: 1000, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber}}>y octubre se corrigió</div>
      <Frame serie="NOTICIA · EE.UU. · 3 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
