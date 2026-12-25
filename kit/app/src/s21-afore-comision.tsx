// S21 · 25 dic 2026 · 12:00 · SIN noticia
// Estructura: cuenta en vivo (comisión promedio Afore 2027: 0.53 % del saldo al año) · familia B Afore y Buró · ~18 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s21-afore-comision/words.json';
import {Backdrop, Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S21_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['QUINIENTOS','TREINTA','AFORE','CIEN','CINCUENTA','TRES','DOSCIENTOS','MIL','TRESCIENTOS','VEINTICINCO','SEISCIENTOS','AÑO'];
const MOOD_AT = [
  {at: 0, mood: 'forest'},
  {at: T(12), mood: 'navy'},
  {at: T(40), mood: 'forest'},
];
const RATE = 0.0053;
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

// saldo que se muestra en el tiempo
const KF = [
  {t: 0, s: 100000},
  {t: T(26), s: 100000},
  {t: T(30) + 0.2, s: 250000},
  {t: T(33), s: 250000},
  {t: T(36) + 0.3, s: 500000},
];
const curS = (t: number) => {
  for (let i = KF.length - 1; i >= 0; i--) {
    if (t >= KF[i].t) {
      const a = KF[i];
      const b = KF[i + 1];
      if (!b) return a.s;
      return lerp(a.s, b.s, easeOut(prog(t, a.t, b.t)));
    }
  }
  return 100000;
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const hook = t < T(12) || t >= T(40);
  const s = hook ? 100000 : curS(t);
  const last = !hook && t >= T(36) + 0.3;
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 830, top: 316, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.ink, background: P.amber, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>LO QUE COBRA TU AFORE</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 420, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: last ? 250 : 230, lineHeight: 1, letterSpacing: '-0.03em', color: P.coral, textShadow: '0 0 60px rgba(255,90,95,0.4)'}}>{money(s * RATE)}</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 670, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.2em', color: P.mute}}>AL AÑO · SI TU SALDO ES {money(s)}</div>
    </>
  );
};

const SaldoBar: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const hook = t < T(12) || t >= T(40);
  const s = hook ? 100000 : curS(t);
  const W = 830;
  return (
    <div style={{position: 'absolute', left: 70, top: 750, width: W, height: 90}}>
      <div style={{position: 'absolute', left: 0, top: 24, width: W, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.16)'}} />
      <div style={{position: 'absolute', left: 0, top: 24, width: (s / 500000) * W, height: 12, borderRadius: 6, background: P.amber}} />
      <div style={{position: 'absolute', left: Math.min((s / 500000) * W, W - 18) - 18, top: 12, width: 36, height: 36, borderRadius: 18, background: P.white, boxShadow: '0 0 24px rgba(255,200,80,0.7)'}} />
      <div style={{position: 'absolute', left: 0, top: 52, fontFamily: FONT, fontWeight: 700, fontSize: 26, color: P.mute}}>TU SALDO</div>
      <div style={{position: 'absolute', right: 0, top: 52, fontFamily: FONT, fontWeight: 700, fontSize: 26, color: P.mute}}>$500,000</div>
    </div>
  );
};

const Rate: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(12) - 0.05 || t >= T(26)) return null;
  const k = spr(f, T(12), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900, opacity: cl(k * 2) * (1 - prog(t, T(26) - 0.2, T(26))), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, lineHeight: 1.15, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>
        <span style={{color: P.amber}}>0.53 %</span> del saldo, cada año
      </div>
    </div>
  );
};

const CARDS = [
  {name: 'SALDO $250,000', amt: '$1,325', show: T(26), hit: T(30), end: T(40), row: 0},
  {name: 'SALDO $500,000', amt: '$2,650', show: T(33), hit: T(36), end: T(40), row: 1},
];
const StepCard: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const s = CARDS[i];
  if (t < s.show - 0.05 || t >= s.end) return null;
  const k = spr(f, s.show, 12, 220, 0.55);
  const out = 1 - prog(t, s.end - 0.2, s.end);
  const hit = t >= s.hit;
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900 + s.row * 110, height: 92, opacity: cl(k * 2) * out, transform: `translateX(${(1 - k) * -120}px)`}}>
      <div style={{height: '100%', borderRadius: 28, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', fontFamily: FONT, fontWeight: 800}}>
        <span style={{fontSize: 36, color: P.ink}}>{s.name}</span>
        <span style={{fontSize: 56, color: hit ? '#D6343A' : 'rgba(10,15,31,0.3)'}}>{s.amt}</span>
      </div>
    </div>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(40) - 0.05) return null;
  const k = spr(f, T(40), 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 900, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '24px 30px'}}>¿Sabías cuánto te cobra tu Afore?</div>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Comisión promedio 2027 de 0.53 % aprobada por la Consar (Expansión, Crónica); cada Afore cobra distinto. Ejemplo hipotético: saldo × 0.0053.';

export const S21Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <Counter />
      <SaldoBar />
      <Rate />
      <StepCard i={0} />
      <StepCard i={1} />
      <Ask />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1260} />
      <Frame serie="FINANZAS FÁCILES · AFORE" total={S21_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s21-afore-comision/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S21Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'forest'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 220, color: P.coral, letterSpacing: '-0.03em', lineHeight: 1}}>$530</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 580, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>al año cobra tu Afore</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 720, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 100, color: P.amber, lineHeight: 1}}>por cada $100,000</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 900, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: P.mute}}>comisión promedio 2027: 0.53 %</div>
      <Frame serie="FINANZAS FÁCILES · AFORE" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
