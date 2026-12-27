// LAB-1 · 27 dic 2026 · 15:00 · SIN noticia · estructura: cuenta en vivo ($199 × 12 = $2,388; × 3 = $7,164) · familia A ahorro y hábitos · ~15 s · voz 3
// VARIABLE DEL LABORATORIO: ambición de la animación (12 mensualidades que caen en cascada y suben el contador; tres pilas al final).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/lab-suscripcion/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const LAB1_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['CIENTO','NOVENTA','NUEVE','DOS','MIL','TRESCIENTOS','OCHENTA','OCHO','AÑO','DOCE','SIETE','SESENTA','CUATRO','TRES','MES'];
const MOOD_AT = [
  {at: 0, mood: 'plum'},
  {at: T(10), mood: 'ember'},
  {at: T(26), mood: 'navy'},
  {at: T(37), mood: 'plum'},
];
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const MESES = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
const T0 = T(10); // «cuesta»: empieza la cascada
const T1 = T(16) + 0.1; // «ocho»: aterriza el doceavo
const STEP = (T1 - T0) / 12;
const landAt = (k: number) => T0 + k * STEP;
const T_END = T(37);

const count = (t: number) => {
  if (t < T0) return 199;
  if (t < T_END && t < T(26)) {
    let n = 0;
    for (let k = 0; k < 12; k++) if (t >= landAt(k) + 0.18) n = k + 1;
    return 199 * Math.max(n, 1);
  }
  if (t >= T(26) && t < T_END) return lerp(2388, 7164, easeOut(prog(t, T(30), T(36) + 0.1)));
  return 199;
};

const Top: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const hook = t < T0 || t >= T_END;
  const n = count(t);
  const big = !hook && n > 1000;
  const sub = hook ? 'UNA SUSCRIPCIÓN · AL MES' : t < T(26) ? 'AL AÑO · UNA SUSCRIPCIÓN' : 'AL AÑO · TRES SUSCRIPCIONES';
  const pulse = !hook && t >= T1 - 0.05 && t < T1 + 0.4 ? 1 + 0.06 * Math.sin(prog(t, T1 - 0.05, T1 + 0.4) * Math.PI) : 1;
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>{hook ? 'TU CUENTA, EN VIVO' : 'LO QUE SE VA EN COBROS'}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 410, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: '-0.03em', color: hook ? P.white : P.coral, textShadow: hook ? '0 0 50px rgba(255,255,255,0.25)' : '0 0 60px rgba(255,90,95,0.45)', transform: `scale(${pulse})`}}>{money(n)}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 650, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{sub}</div>
      {hook && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.amber}}>× 12 meses = ?</div>
      )}
    </>
  );
};

const Tile: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const col = k % 4;
  const row = Math.floor(k / 4);
  const left = 70 + col * ((830 - 190) / 3);
  const top = 790 + row * 146;
  const at = landAt(k);
  const ghost = t < at - 0.02 || t >= T_END;
  // salida hacia las pilas
  const out = 1 - prog(t, T(26) - 0.15, T(26) + 0.15);
  if (t >= T(26)) return null;
  if (ghost) {
    return (
      <div style={{position: 'absolute', left, top, width: 190, height: 128, borderRadius: 22, border: '3px dashed rgba(255,255,255,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: 'rgba(255,255,255,0.35)'}}>{MESES[k]}</div>
    );
  }
  const s = spr(f, at * FPS / FPS, 11, 230, 0.6);
  const dy = (1 - s) * -520;
  const rot = (1 - s) * (k % 2 ? 16 : -16);
  const since = t - at;
  const ring = since >= 0 && since < 0.4 ? prog(t, at, at + 0.4) : -1;
  const wave = t >= T(19) && t < T(26) ? 0.5 + 0.5 * Math.sin((t - T(19)) * 9 - k * 0.7) : 0; // «doce cobros iguales»
  return (
    <div style={{position: 'absolute', left, top, width: 190, height: 128, opacity: cl(s * 3) * out, transform: `translateY(${dy}px) rotate(${rot}deg) scale(${1 + wave * 0.06})`}}>
      {ring >= 0 && <div style={{position: 'absolute', inset: -6, borderRadius: 28, border: '4px solid rgba(255,194,71,' + (1 - ring) + ')', transform: `scale(${1 + ring * 0.35})`}} />}
      <div style={{height: '100%', borderRadius: 22, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: `0 16px 30px rgba(0,0,0,0.4), 0 0 ${wave * 26}px rgba(255,90,95,0.55)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800}}>
        <span style={{fontSize: 26, color: 'rgba(10,15,31,0.55)', letterSpacing: '0.12em'}}>{MESES[k]}</span>
        <span style={{fontSize: 44, color: '#D6343A'}}>-$199</span>
      </div>
    </div>
  );
};

const STACKS = [
  {label: 'SUSCRIPCIÓN 1', at: T(26) - 0.1, y: 800},
  {label: 'SUSCRIPCIÓN 2', at: T(27), y: 950},
  {label: 'SUSCRIPCIÓN 3', at: T(28), y: 1100},
];
const Stacks: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(26) - 0.1 || t >= T_END) return null;
  const out = 1 - prog(t, T_END - 0.25, T_END);
  return (
    <>
      {STACKS.map((s, r) => {
        const k = spr(f, s.at * FPS / FPS, 12, 210, 0.6);
        return (
          <div key={r} style={{position: 'absolute', left: 70, width: 830, top: s.y, height: 110, opacity: cl(k * 2) * out, transform: `translateX(${(1 - k) * (r % 2 ? 160 : -160)}px)`}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: '0.14em', color: P.mute, marginBottom: 10}}>{s.label} · $2,388</div>
            <div style={{display: 'flex', gap: 10}}>
              {MESES.map((m, i) => {
                const lit = spr(f, s.at + 0.05 + i * 0.03, 14, 240, 0.5);
                return <div key={i} style={{width: 60, height: 60, borderRadius: 14, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, opacity: 0.35 + 0.65 * cl(lit), transform: `scale(${0.6 + 0.4 * cl(lit)})`, boxShadow: '0 8px 16px rgba(0,0,0,0.35)'}} />;
              })}
            </div>
          </div>
        );
      })}
    </>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T_END - 0.05) return null;
  const k = spr(f, T_END, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 880, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Cuántas suscripciones pagas tú?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin intereses: $199 × 12 = $2,388; × 3 suscripciones = $7,164.';

export const Lab1Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Top />
      {Array.from({length: 12}, (_, k) => <Tile key={k} k={k} />)}
      <Stacks />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={LAB1_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('lab-suscripcion/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const Lab1Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'ember'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 220, color: P.coral, letterSpacing: '-0.03em', lineHeight: 1}}>$2,388</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>al año cuesta</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 710, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 66, color: P.amber, lineHeight: 1.05, whiteSpace: 'nowrap'}}>una suscripción de $199</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 850, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>al mes · ¿cuántas pagas tú?</div>
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
