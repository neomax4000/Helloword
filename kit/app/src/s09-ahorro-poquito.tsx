// S09 · Semana de pruebas 2 · 7 dic 2026 · 12:00 · SIN noticia
// Estructura: mito vs realidad (ahorrar poquito no sirve → $200 × 24 quincenas = $4,800) · familia A ahorro y hábitos · ~15 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s09-ahorro-poquito/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S09_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['POQUITO', 'FALSO', 'DOSCIENTOS', 'QUINCENA', 'MIL', 'AÑO', 'CINCO', 'CONSTANCIA'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(4), mood: 'forest'},
  {at: T(24), mood: 'plum'},
  {at: T(33), mood: 'navy'},
];
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const MitoCard: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t > T(5) + 0.1) return null;
  const k = spr(f, 0.05, 12, 200, 0.6);
  const out = 1 - prog(t, T(5), T(5) + 0.2);
  const cross = prog(t, T(4), T(4) + 0.3);
  const stamp = spr(f, T(4), 10, 220, 0.5);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 420, opacity: cl(k * 2) * out, transform: `scale(${lerp(0.9, 1, k)})`}}>
      <div style={{borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '34px 40px 44px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', fontFamily: FONT, fontWeight: 800, position: 'relative'}}>
        <div style={{display: 'inline-block', fontSize: 32, letterSpacing: '0.18em', color: '#fff', background: P.coral, borderRadius: 999, padding: '6px 24px'}}>MITO</div>
        <div style={{fontSize: 90, lineHeight: 1.05, color: P.ink, marginTop: 22, position: 'relative'}}>
          Guardar poquito no sirve
          <div style={{position: 'absolute', left: 0, top: '50%', height: 12, width: `${cross * 100}%`, background: P.coral, borderRadius: 6}} />
        </div>
        {t >= T(4) - 0.02 && (
          <div style={{position: 'absolute', right: 20, top: -34, transform: `rotate(-8deg) scale(${lerp(1.8, 1, stamp)})`, opacity: cl(stamp * 2), fontSize: 66, color: '#fff', background: P.coral, borderRadius: 18, padding: '8px 30px', boxShadow: '0 0 40px rgba(255,90,95,0.5)'}}>FALSO</div>
        )}
      </div>
    </div>
  );
};

const Count: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(5) - 0.1 || t > T(24) - 0.05) return null;
  const k = spr(f, T(5), 12, 200, 0.6);
  const phase2 = t >= T(16);
  const v1 = 4800 * easeOut(prog(t, T(11), T(15)));
  const v2 = 24000 * easeOut(prog(t, T(19), T(20) + 0.2));
  const v = phase2 ? v2 : v1;
  const label = phase2 ? 'EN 5 AÑOS' : 'AL AÑO';
  const chip = phase2 ? '$4,800 × 5 años' : '$200 × 24 quincenas';
  const k2 = spr(f, T(16), 12, 200, 0.6);
  const out = 1 - prog(t, T(24) - 0.15, T(24) - 0.02);
  return (
    <div style={{opacity: cl(k * 2) * out}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - k) * -20}px)`}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: P.white, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.22)', borderRadius: 999, padding: '10px 32px', whiteSpace: 'nowrap'}}>{chip}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 480, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: phase2 ? 220 : 250, lineHeight: 1, letterSpacing: '-0.03em', color: P.mint, textShadow: '0 0 60px rgba(53,224,161,0.35)', transform: phase2 ? `scale(${lerp(0.85, 1, k2)})` : undefined}}>{fmt(v)}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 760, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 36, letterSpacing: '0.2em', color: P.mute}}>{label}</div>
      {phase2 && t >= T(21) - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 860, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.amber, opacity: cl(spr(f, T(21), 12, 200, 0.6) * 2)}}>SIN CONTAR INTERESES</div>
      )}
    </div>
  );
};

const Constancia: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(24) - 0.05) return null;
  const k = spr(f, T(24), 12, 200, 0.55);
  const k2 = spr(f, T(30), 12, 200, 0.55);
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 460, opacity: cl(k * 2), transform: `translateX(${(1 - k) * -120}px)`}}>
        <div style={{borderRadius: 28, background: P.amber, padding: '26px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 64, whiteSpace: 'nowrap', lineHeight: 1.1, color: P.ink, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>LA CONSTANCIA</div>
      </div>
      {t >= T(30) - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 640, opacity: cl(k2 * 2), transform: `translateY(${(1 - k2) * 50}px)`}}>
          <div style={{borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '26px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 64, whiteSpace: 'nowrap', lineHeight: 1.1, color: P.ink, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>pesa más que el monto</div>
        </div>
      )}
    </>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(33)) return null;
  const k = spr(f, T(33), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '22px 28px'}}>¿Cuánto apartarías cada quincena?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético: $200 × 24 quincenas = $4,800 al año; × 5 años = $24,000, sin intereses ni promesa de rendimiento.';

export const S09Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <MitoCard />
      <Count />
      <Constancia />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · AHORRO" total={S09_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s09-ahorro-poquito/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S09Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: P.white}}>$200 a la quincena</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$4,800</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 720, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: P.white}}>al año</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 860, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 90, color: P.coral}}>MITO: FALSO</div>
      <Frame serie="FINANZAS FÁCILES · AHORRO" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
