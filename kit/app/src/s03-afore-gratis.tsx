// S03 · Semana de pruebas 2 · 4 dic 2026 · 12:00 · SIN noticia
// Estructura: mito vs realidad (cambiarte de Afore cuesta dinero → es gratuito) · familia B Afore y Buró · 13 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s03-afore-gratis/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S03_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['AFORE', 'DINERO', 'FALSO', 'CERO', 'PESOS', 'COBRA', 'PAGAR', 'COMPARA'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(5), mood: 'forest'},
  {at: T(28), mood: 'navy'},
];

const MitoCard: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, 0.05, 12, 200, 0.6);
  const cross = prog(t, T(5), T(5) + 0.3);
  const stamp = spr(f, T(5), 10, 220, 0.5);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 330, opacity: cl(k * 2), transform: `scale(${lerp(0.9, 1, k)})`}}>
      <div style={{borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '34px 40px 44px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', fontFamily: FONT, fontWeight: 800, position: 'relative'}}>
        <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: '#fff', background: P.coral, borderRadius: 999, padding: '6px 24px'}}>MITO</div>
        <div style={{fontSize: 84, lineHeight: 1.05, color: P.ink, marginTop: 22, position: 'relative'}}>
          Cambiarte de Afore cuesta dinero
          <div style={{position: 'absolute', left: 0, top: '50%', height: 12, width: `${cross * 100}%`, background: P.coral, borderRadius: 6}} />
        </div>
        {t >= T(5) - 0.02 && (
          <div style={{position: 'absolute', right: 20, top: -34, transform: `rotate(-8deg) scale(${lerp(1.8, 1, stamp)})`, opacity: cl(stamp * 2), fontSize: 66, color: '#fff', background: P.coral, borderRadius: 18, padding: '8px 30px', boxShadow: '0 0 40px rgba(255,90,95,0.5)'}}>FALSO</div>
        )}
      </div>
    </div>
  );
};

const Zero: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(8) - 0.1) return null;
  const k = spr(f, T(9) - 0.1, 11, 200, 0.6);
  const out = 1 - prog(t, T(11) - 0.12, T(11) + 0.08);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 720, textAlign: 'center', opacity: cl(k * 2) * out, transform: `scale(${lerp(0.5, 1, k)})`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 300, lineHeight: 1, color: P.mint, letterSpacing: '-0.03em', textShadow: '0 0 70px rgba(53,224,161,0.4)'}}>$0</div>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>POR EL TRÁMITE</div>
    </div>
  );
};

const Cobra: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(11) - 0.05) return null;
  const k = spr(f, T(11), 12, 200, 0.55);
  const k2 = spr(f, T(20), 12, 200, 0.55);
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 770, opacity: cl(k * 2), transform: `translateX(${(1 - k) * -120}px)`}}>
        <div style={{borderRadius: 28, background: P.amber, padding: '22px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 48, whiteSpace: 'nowrap', lineHeight: 1.1, color: P.ink, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>¿Te cobran? Algo no cuadra</div>
      </div>
      {t >= T(20) - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 920, opacity: cl(k2 * 2), transform: `translateY(${(1 - k2) * 50}px)`}}>
          <div style={{borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '22px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 46, whiteSpace: 'nowrap', lineHeight: 1.1, color: P.ink, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>Compara → cambias sin pagar</div>
        </div>
      )}
    </>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(29)) return null;
  const k = spr(f, T(29), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 1070, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '22px 28px'}}>¿Sabías que cambiarte de Afore es gratis?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. El cambio de Afore es gratuito (guía de cambio de Afore, gob.mx; El Imparcial, 11 mar 2025). Revisa condiciones vigentes en CONSAR.';

export const S03Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <MitoCard />
      <Zero />
      <Cobra />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · AFORE" total={S03_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s03-afore-gratis/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S03Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: P.white}}>Cambiarte de Afore</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 300, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$0</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 780, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 90, color: P.coral}}>MITO: FALSO</div>
      <Frame serie="FINANZAS FÁCILES · AFORE" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
