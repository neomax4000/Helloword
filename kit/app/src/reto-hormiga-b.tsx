// RETO 1 · 27 dic 2026 · 12:00 · SIN noticia · cuenta en vivo ($45 × 30 = $1,350; × 365 = $16,425) · familia A · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/reto-hormiga-b/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const RHB_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['GASTO','CAFÉ','SNACK','CASA','CUARENTA','CINCO','MIL','TRESCIENTOS','CINCUENTA','TREINTA','DIECISÉIS','CUATROCIENTOS','VEINTICINCO','HORMIGA','MES','AÑO'];
const MOOD_AT = [
  {at: 0, mood: 'plum'},
  {at: T(9), mood: 'ember'},
  {at: T(24), mood: 'navy'},
  {at: T(49), mood: 'ember'},
  {at: T(58), mood: 'plum'},
];
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const T0 = T(18); // «suma»: empieza la cascada de 30 días
const T1 = T(23); // «mes»: aterriza el día 30
const STEP = (T1 - T0) / 30;
const landAt = (k: number) => T0 + k * STEP;
const T_END = T(58);

const count = (t: number) => {
  if (t < T0) return 45;
  if (t < T(24)) {
    let n = 0;
    for (let k = 0; k < 30; k++) if (t >= landAt(k) + 0.1) n = k + 1;
    return 45 * Math.max(n, 1);
  }
  if (t < T(49)) return 1350;
  if (t < T_END) return lerp(1350, 16425, easeOut(prog(t, T(54), T(57) + 0.2)));
  return 45;
};

const Top: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const hook = t < T(9) || t >= T_END;
  const year = t >= T(49) && t < T_END;
  const n = count(t);
  const sub = hook ? 'UN GASTO HORMIGA · AL DÍA' : year ? 'AL AÑO · UNA SOLA HORMIGA' : 'AL MES · 30 DÍAS';
  const pulse = !hook && t >= T1 - 0.05 && t < T1 + 0.4 ? 1 + 0.06 * Math.sin(prog(t, T1 - 0.05, T1 + 0.4) * Math.PI) : 1;
  const big = year && n > 10000;
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>{hook ? 'RETO 1 · CERO GASTOS HORMIGA' : year ? 'LO QUE SE VA EN UN AÑO' : 'LO QUE SE VA EN UN MES'}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 410, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: big ? 200 : 230, lineHeight: 1, letterSpacing: '-0.03em', color: hook ? P.white : P.coral, textShadow: hook ? '0 0 50px rgba(255,255,255,0.25)' : '0 0 60px rgba(255,90,95,0.45)', transform: `scale(${pulse})`}}>{money(n)}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 650, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>{sub}</div>
      {hook && <div style={{position: 'absolute', left: 70, width: 830, top: 722, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.amber}}>TREINTA DÍAS</div>}
    </>
  );
};

const Tile: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const col = k % 10;
  const row = Math.floor(k / 10);
  const left = 70 + col * 84;
  const top = 800 + row * 104;
  const at = landAt(k);
  if (t >= T(49) - 0.1) return null;
  if (t < at - 0.02) {
    return <div style={{position: 'absolute', left, top, width: 70, height: 90, borderRadius: 16, border: '3px dashed rgba(255,255,255,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: 'rgba(255,255,255,0.35)'}}>{k + 1}</div>;
  }
  const s = spr(f, at, 11, 230, 0.6);
  const dy = (1 - s) * -520;
  const rot = (1 - s) * (k % 2 ? 16 : -16);
  // «sin comprarlo»: cada día se vuelve verde, en cadena
  const saved = prog(t, T(30) + k * 0.04, T(30) + k * 0.04 + 0.25);
  const bg = saved > 0.5 ? `linear-gradient(180deg, ${P.mint} 0%, #1FB985 100%)` : `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`;
  return (
    <div style={{position: 'absolute', left, top, width: 70, height: 90, opacity: cl(s * 3), transform: `translateY(${dy}px) rotate(${rot}deg) scale(${1 + 0.15 * Math.sin(saved * Math.PI)})`}}>
      <div style={{height: '100%', borderRadius: 16, background: bg, boxShadow: '0 12px 22px rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800}}>
        <span style={{fontSize: 22, color: 'rgba(10,15,31,0.6)'}}>{k + 1}</span>
        <span style={{fontSize: saved > 0.5 ? 38 : 24, color: saved > 0.5 ? P.ink : '#D6343A'}}>{saved > 0.5 ? '✓' : '-$45'}</span>
      </div>
    </div>
  );
};

const MESES = ['E','F','M','A','M','J','J','A','S','O','N','D'];
const Months: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(49) || t >= T_END) return null;
  const out = 1 - prog(t, T_END - 0.25, T_END);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 800, opacity: out}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: '0.14em', color: P.mute, marginBottom: 14}}>12 MESES × $1,350</div>
      <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
        {MESES.map((m, i) => {
          const lit = spr(f, T(49) + 0.15 + i * (T(57) - T(49) - 0.4) / 12, 14, 240, 0.5);
          return <div key={i} style={{width: 62, height: 90, borderRadius: 14, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, opacity: 0.3 + 0.7 * cl(lit), transform: `scale(${0.6 + 0.4 * cl(lit)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#D6343A'}}>{m}</div>;
        })}
      </div>
    </div>
  );
};

const Cards: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(24) || t >= T(49)) return null;
  const items = [{at: T(26), a: 'CAFÉ', b: 'tu propio café'}, {at: T(37), a: 'SNACK', b: 'hecho en casa'}];
  return (
    <>
      {items.map((it, i) => {
        const k = spr(f, it.at, 12, 210, 0.6);
        return (
          <div key={i} style={{position: 'absolute', left: 70 + i * 425, width: 405, top: 1112, height: 112, borderRadius: 24, background: 'rgba(53,224,161,0.16)', border: '3px solid ' + P.mint, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800}}>
            <span style={{fontSize: 26, letterSpacing: '0.14em', color: P.mute}}>{it.a} →</span>
            <span style={{fontSize: 40, color: P.white}}>{it.b}</span>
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
    <div style={{position: 'absolute', left: 70, width: 830, top: 860, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Te animas?<br />Comenta tu día</div>
      <div style={{marginTop: 22, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.amber}}>#Reto30SinHormiga</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Ejemplo hipotético sin intereses: $45 × 30 = $1,350; × 365 = $16,425.';

export const RHBMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Top />
      {Array.from({length: 30}, (_, k) => <Tile key={k} k={k} />)}
      <Cards />
      <Months />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={RHB_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('reto-hormiga-b/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const RHBCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'ember'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 210, color: P.coral, letterSpacing: '-0.03em', lineHeight: 1}}>$16,425</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>al año cuesta</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 710, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 66, color: P.amber, whiteSpace: 'nowrap'}}>un gasto hormiga de $45</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 850, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>Reto 30 días sin hormiga</div>
      <Frame serie="FINANZAS FÁCILES · HÁBITOS" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
