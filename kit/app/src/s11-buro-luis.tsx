// S11 · Semana de pruebas 2 · mar 8 dic 2026 · 12:00 · SIN noticia
// Estructura: caso con personaje (Luis, hipotético) · familia B (Buró) · ~28 s · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s11-buro-luis/words.json';
import {Backdrop, Brand, CANAL, Captions, Card, FONT, FPS, Frame, Grain, P, Pop, Rise, Scene, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S11_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['LUIS', 'PAGÓ', 'BURÓ', 'OCHO', 'MIL', 'TRES', 'MESES', 'NEGARON', 'NO', 'BORRA', 'ATRASO', 'VISIBLE', 'CUATRO', 'SEIS', 'NADIE', 'DESCONFÍA'];
const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(8) - 0.1, mood: 'plum'},
  {at: T(33) - 0.1, mood: 'steel'},
  {at: T(49) - 0.1, mood: 'forest'},
  {at: T(71) - 0.1, mood: 'ember'},
  {at: T(82) - 0.1, mood: 'navy'},
];
const X0 = 70;
const WD = 830;
const RED = '#D63A40';
const GREEN = '#119B6B';

const Avatar: React.FC<{size?: number}> = ({size = 170}) => (
  <svg width={size} height={size} viewBox="0 0 190 190">
    <circle cx={95} cy={95} r={92} fill="#6FB7FF" />
    <path d="M30,178 C34,138 62,124 95,124 C128,124 156,138 160,178 C140,192 50,192 30,178 Z" fill="#FFC247" />
    <circle cx={95} cy={84} r={36} fill="#D9A27C" />
    <path d="M58,76 C58,50 78,42 96,42 C118,42 134,52 132,78 C122,66 106,62 92,62 C78,62 66,66 58,76 Z" fill="#1E1410" />
    <circle cx={82} cy={88} r={4.5} fill="#222" />
    <circle cx={108} cy={88} r={4.5} fill="#222" />
    <path d="M84,106 C92,102 102,102 110,106" stroke="#7A3B2C" strokeWidth={4} fill="none" strokeLinecap="round" />
  </svg>
);

/* ---------- gancho (y bucle final) ---------- */
const Hook: React.FC<{final?: boolean}> = ({final}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const st = spr(f, final ? T(82) + 0.25 : 0.35, 9, 220, 0.5);
  const q = spr(f, T(86), 12, 200, 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 330, display: 'flex', alignItems: 'center', gap: 28}}>
        <Avatar />
        <div style={{fontFamily: FONT}}>
          <div style={{fontWeight: 800, fontSize: 84, color: P.white, lineHeight: 1}}>LUIS</div>
          <div style={{fontWeight: 700, fontSize: 30, letterSpacing: '0.14em', color: P.ink, background: P.amber, borderRadius: 999, padding: '6px 20px', display: 'inline-block', marginTop: 12}}>PERSONAJE HIPOTÉTICO</div>
        </div>
      </div>
      <Card style={{position: 'absolute', left: X0, width: WD, top: 560, padding: '30px 40px', textAlign: 'center'}}>
        <div style={{fontWeight: 700, fontSize: 30, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)'}}>TARJETA · DEUDA</div>
        <div style={{fontWeight: 800, fontSize: 170, lineHeight: 1.0, letterSpacing: '-0.03em', color: GREEN}}>$8,000</div>
        <div style={{fontWeight: 800, fontSize: 52, color: GREEN}}>PAGADA ✓</div>
      </Card>
      <div style={{position: 'absolute', left: X0, width: WD, top: 920, textAlign: 'center', opacity: cl(st * 2), transform: `scale(${lerp(1.8, 1, st)}) rotate(-4deg)`}}>
        <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 70, color: RED, border: `8px solid ${RED}`, borderRadius: 20, padding: '4px 30px', background: 'rgba(255,255,255,0.92)'}}>SIGUE EN BURÓ</div>
      </div>
      {final && t >= T(86) - 0.05 && (
        <div style={{position: 'absolute', left: X0, width: WD, top: 1075, opacity: cl(q * 2), transform: `translateY(${(1 - q) * 30}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: P.white, background: 'rgba(8,12,30,0.8)', border: '3px solid rgba(255,255,255,0.32)', borderRadius: 24, padding: '12px 22px', whiteSpace: 'nowrap'}}>¿Sabías que pagar no lo borra?</div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, letterSpacing: '0.1em', color: P.ink, background: P.amber, borderRadius: 999, padding: '10px 22px', whiteSpace: 'nowrap', opacity: cl((t - T(87)) * 3)}}>＋ SÍGUEME</div>
        </div>
      )}
    </>
  );
};

const HookScene: React.FC = () => (
  <Scene a={0} b={T(8) - 0.1} kind="none" out="up">
    {() => <Hook />}
  </Scene>
);

/* ---------- chat ---------- */
const Bubble: React.FC<{at: number; text: string; me?: boolean; tone?: string}> = ({at, text, me, tone}) => {
  const f = useCurrentFrame();
  const k = spr(f, at, 12, 210, 0.6);
  return (
    <div style={{display: 'flex', justifyContent: me ? 'flex-start' : 'flex-end', opacity: cl(k * 2.2), transform: `translateY(${(1 - k) * 40}px) scale(${lerp(0.9, 1, k)})`}}>
      <div style={{maxWidth: 680, fontFamily: FONT, fontWeight: 700, fontSize: 46, lineHeight: 1.15, padding: '24px 34px', borderRadius: 34, background: tone ?? (me ? P.paper : P.mint), color: tone ? P.white : P.ink, boxShadow: '0 16px 30px rgba(0,0,0,0.35)'}}>{text}</div>
    </div>
  );
};

const Chat: React.FC = () => (
  <Scene a={T(8) - 0.1} b={T(33) - 0.1} kind="left" out="left">
    {() => (
      <>
        <div style={{position: 'absolute', left: X0, top: 320, display: 'flex', alignItems: 'center', gap: 20}}>
          <Avatar size={110} />
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: P.white}}>Luis</div>
        </div>
        <div style={{position: 'absolute', left: X0, width: WD, top: 470, display: 'flex', flexDirection: 'column', gap: 26}}>
          <Bubble at={T(9)} text="Debo $8,000 de la tarjeta" me />
          <Bubble at={T(17)} text="3 meses de atraso" me tone={RED} />
          <Bubble at={T(24) - 0.1} text="Ya la liquidé completa ✓" me />
          <Bubble at={T(28)} text="Crédito: RECHAZADO" tone="#3A4256" />
        </div>
      </>
    )}
  </Scene>
);

/* ---------- historial ---------- */
const Chip: React.FC<{at: number; text: string; bg: string}> = ({at, text, bg}) => {
  const f = useCurrentFrame();
  const c = spr(f, at, 9, 220, 0.6);
  return <span style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: P.white, background: bg, borderRadius: 999, padding: '10px 26px', opacity: cl(c * 2), transform: `scale(${lerp(0.5, 1, c)})`, marginRight: 14, marginTop: 14}}>{text}</span>;
};

const History: React.FC = () => (
  <Scene a={T(33) - 0.1} b={T(49) - 0.1} kind="zoom" out="down">
    {(lt, f) => {
      const t = f / FPS;
      const pulse = 0.5 + 0.5 * Math.sin(t * 7);
      return (
        <>
          <Pop at={T(33)} from={0.6} rot={-2} style={{position: 'absolute', left: X0, width: WD, top: 330}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 86, lineHeight: 1.0, color: P.white, textAlign: 'center'}}>PAGAR <span style={{color: P.coral}}>NO BORRA</span></div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 86, lineHeight: 1.05, color: P.white, textAlign: 'center'}}>EL ATRASO</div>
          </Pop>
          <Rise at={T(38)} dy={60} style={{position: 'absolute', left: X0, width: WD, top: 590}}>
            <Card style={{padding: '30px 40px 36px'}}>
              <div style={{fontWeight: 700, fontSize: 28, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)', paddingBottom: 12, borderBottom: '3px solid rgba(10,15,31,0.2)'}}>HISTORIAL DE CRÉDITO · EJEMPLO</div>
              <div style={{fontWeight: 800, fontSize: 48, color: P.ink, marginTop: 18}}>Tarjeta · $8,000</div>
              <div>
                <Chip at={T(43)} text="PAGADA ✓" bg={GREEN} />
                <span style={{display: 'inline-block', boxShadow: t > T(46) ? `0 0 ${20 + pulse * 26}px rgba(255,90,95,0.8)` : 'none', borderRadius: 999}}>
                  <Chip at={T(46)} text="ATRASO: 3 MESES" bg={RED} />
                </span>
              </div>
              <div style={{fontWeight: 700, fontSize: 34, color: 'rgba(10,15,31,0.65)', marginTop: 18, opacity: cl((t - T(47)) * 3)}}>el atraso sigue visible</div>
            </Card>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/* ---------- plazos ---------- */
const ROWS = [
  {m: 'hasta 25 UDIS', p: '≈ $220', y: '1 año', at: 52},
  {m: '25 a 500 UDIS', p: '≈ $4,400', y: '2 años', at: 52},
  {m: '500 a 1,000 UDIS', p: '≈ $8,800', y: '4 años', at: 54, hot: true},
  {m: 'más de 1,000 UDIS', p: '+ $8,800', y: '6 años', at: 65},
];
const Plazos: React.FC = () => (
  <Scene a={T(49) - 0.1} b={T(71) - 0.1} kind="up" out="up">
    {(lt, f) => (
      <Card style={{position: 'absolute', left: X0, width: WD, top: 330, padding: '26px 34px 18px'}}>
        <div style={{fontWeight: 700, fontSize: 28, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)', paddingBottom: 10, borderBottom: '3px solid rgba(10,15,31,0.2)'}}>CUÁNDO SE BORRA · SEGÚN EL MONTO</div>
        {ROWS.map((r, i) => {
          const k = spr(f, T(r.at) - (i < 2 ? 0.25 - i * 0.12 : 0), 12, 200, 0.6);
          const hot = r.hot && f / FPS > T(63) - 0.1;
          const six = i === 3 && f / FPS > T(70) - 0.1;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 16px', marginTop: 8, borderRadius: 22, background: hot ? 'rgba(255,194,71,0.35)' : 'transparent', border: hot ? `4px solid ${P.amber}` : '4px solid transparent', opacity: cl(k * 2) * (r.hot || i === 3 ? 1 : 0.6), transform: `translateX(${(1 - k) * 70}px)`}}>
              <div>
                <div style={{fontWeight: 800, fontSize: 42, color: P.ink}}>{r.m}</div>
                <div style={{fontWeight: 700, fontSize: 30, color: 'rgba(10,15,31,0.6)'}}>{r.p}{r.hot ? ' · la de Luis' : ''}</div>
              </div>
              <div style={{fontWeight: 800, fontSize: hot || six ? 70 : 52, color: hot || six ? RED : P.ink, whiteSpace: 'nowrap'}}>{r.y}</div>
            </div>
          );
        })}
      </Card>
    )}
  </Scene>
);

/* ---------- nadie puede borrarla antes ---------- */
const Nadie: React.FC = () => (
  <Scene a={T(71) - 0.1} b={T(82) - 0.1} kind="zoom" out="down">
    {() => (
      <>
        <Pop at={T(71)} from={0.6} rot={-3} style={{position: 'absolute', left: X0, width: WD, top: 360}}>
          <Card style={{padding: '36px 30px', textAlign: 'center'}}>
            <div style={{fontWeight: 800, fontSize: 76, lineHeight: 1.05}}>NADIE PUEDE</div>
            <div style={{fontWeight: 800, fontSize: 76, lineHeight: 1.05, color: RED}}>BORRARLA</div>
            <div style={{fontWeight: 800, fontSize: 76, lineHeight: 1.05}}>ANTES</div>
          </Card>
        </Pop>
        <Rise at={T(75)} dy={50} style={{position: 'absolute', left: X0, width: WD, top: 780}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, lineHeight: 1.15, textAlign: 'center', color: P.white, background: 'rgba(8,12,30,0.8)', border: `4px solid ${P.coral}`, borderRadius: 30, padding: '22px 28px'}}>¿Te cobran por «sacarte»?<br /><span style={{color: P.coral}}>Desconfía.</span></div>
        </Rise>
      </>
    )}
  </Scene>
);

const Final: React.FC = () => (
  <Scene a={T(82) - 0.1} b={S11_TOTAL + 1} kind="up" out="none">
    {() => <Hook final />}
  </Scene>
);

const NOTA = 'Contenido educativo, no es recomendación. Luis es un personaje hipotético. Plazos según la Ley para Regular las Sociedades de Información Crediticia (Expansión, 9 ene 2026; El Imparcial, 6 ago 2026); pesos aproximados; aplica sin juicio ni fraude.';

export const S11Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <HookScene />
      <Chat />
      <History />
      <Plazos />
      <Nadie />
      <Final />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="FINANZAS FÁCILES · BURÓ" total={S11_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s11-buro-luis/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S11Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'navy'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white, lineHeight: 1.05}}>Pagó su deuda…</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 470, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 200, color: P.mint, letterSpacing: '-0.03em', lineHeight: 1}}>$8,000</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 720, textAlign: 'center', transform: 'rotate(-4deg)'}}>
        <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: RED, border: `8px solid ${RED}`, borderRadius: 20, padding: '4px 30px', background: 'rgba(255,255,255,0.92)'}}>SIGUE EN BURÓ</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 920, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 48, color: P.amber}}>¿cuándo se borra?</div>
      <Frame serie="FINANZAS FÁCILES · BURÓ" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
