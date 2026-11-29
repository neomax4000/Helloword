// GASTO HORMIGA: la cuenta del café — T10 de la semana de pruebas (29 nov 2026)
// Variables a probar: apertura = pantalla de calculadora como primer cuadro · texto = poco (solo números) ·
// estructura = cuenta en vivo (50 × 5 × 52) · fondo = panel de datos / terminal oscuro (la calculadora se vuelve tablero) ·
// ~21 s · voz 3. Todo dibujado en Remotion, sin fotos ni marcas.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/hormiga-cafe/words.json';
import {Brand, Captions, FONT, FPS, Wd, buildGroups, cl, easeIO, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const HORMIGA_TOTAL = blocks[blocks.length - 1].e + 0.3;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['CINCUENTA', 'CAFÉ', 'TRECE', 'MIL', 'HORMIGA', 'CUENTA', 'DOSCIENTOS', 'GASTO'];

const BG = '#070B14';
const GREEN = '#3DF2A0';
const AMBER = '#FFB020';
const DIM = 'rgba(61,242,160,0.5)';
const MONO = 'ui-monospace, "DejaVu Sans Mono", Menlo, Consolas, monospace';
const APP = {accent: '#3DF2A0', accentDeep: '#1DBE7B', logo: false};
const mono = (size: number, color = GREEN, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, color, lineHeight: 1.05});
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/* ---------- cronograma de la cuenta ---------- */
const P_X1 = T(15) - 0.1; // ×
const P_5 = T(15) + 0.35; // 5
const P_EQ1 = T(20) - 0.05; // =  → 250
const P_X2 = T(23) - 0.05; // ×
const P_5b = T(24); // 5
const P_2 = T(25) - 0.05; // 2
const P_EQ2 = T(27) - 0.02; // = → 13,000
const PRESS = [
  {t: P_X1, k: '×'},
  {t: P_5, k: '5'},
  {t: P_EQ1, k: '='},
  {t: P_X2, k: '×'},
  {t: P_5b, k: '5'},
  {t: P_2, k: '2'},
  {t: P_EQ2, k: '='},
];
const SWITCH_A = 12.15; // calculadora → panel
const SWITCH_B = blocks[6].s - 0.05; // panel → calculadora (cierre en bucle)
const TYPE_50 = T(57); // vuelve a teclearse «50»

const calcX = (t: number) => {
  if (t < SWITCH_A) return 0;
  if (t < SWITCH_A + 0.38) return -1150 * easeIO((t - SWITCH_A) / 0.38);
  if (t < SWITCH_B) return -1150;
  if (t < SWITCH_B + 0.38) return -1150 + 1150 * easeIO((t - SWITCH_B) / 0.38);
  return 0;
};

/* ---------- calculadora ---------- */
const ROWS = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '⌫', '='],
];
const CALC_TOP = 270;
const Cup: React.FC<{k: number}> = ({k}) => (
  <svg width={110} height={110} viewBox="0 0 110 110" style={{transform: `scale(${lerp(0.4, 1, k)})`, opacity: cl(k * 2), transformOrigin: '0 100%'}}>
    <path d="M14,34 L82,34 L74,92 Q72,100 62,100 L34,100 Q24,100 22,92 Z" fill="none" stroke={GREEN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M82,44 Q106,44 102,64 Q98,80 78,80" fill="none" stroke={GREEN} strokeWidth={6} />
    <path d="M32,24 Q26,14 34,6 M50,24 Q44,14 52,6 M68,24 Q62,14 70,6" fill="none" stroke={DIM} strokeWidth={5} strokeLinecap="round" />
  </svg>
);
const Calc: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const x = calcX(t);
  // pantalla
  let expr = '50';
  let res = '';
  if (t >= P_X1) expr = '50 ×';
  if (t >= P_5) expr = '50 × 5';
  if (t >= P_EQ1) res = '250';
  if (t >= P_X2) {
    expr = '250 ×';
    res = '';
  }
  if (t >= P_5b) expr = '250 × 5';
  if (t >= P_2) expr = '250 × 52';
  let resVal = 0;
  if (t >= P_EQ2) {
    expr = '250 × 52';
    resVal = 13000 * easeOut(prog(t, P_EQ2, P_EQ2 + 0.45));
    res = fmt(resVal);
  }
  if (t >= SWITCH_B) {
    expr = t >= TYPE_50 ? '50' : '';
    res = '';
  }
  const caret = Math.floor(t * 2.4) % 2 === 0 && t >= SWITCH_B && t < TYPE_50;
  const pressed = PRESS.find((p) => t >= p.t && t < p.t + 0.24);
  const cupK = spr(f, T(7) - 0.05, 10, 220, 0.6);
  const showCup = t >= T(7) - 0.05 && t < P_X1 + 0.6;
  return (
    <div style={{position: 'absolute', left: 150, top: CALC_TOP, width: 780, transform: `translateX(${x}px)`}}>
      <div style={{background: 'linear-gradient(180deg, #121B2E 0%, #0B1222 100%)', borderRadius: 54, padding: 36, boxShadow: '0 0 0 3px rgba(61,242,160,0.25), 0 40px 80px rgba(0,0,0,0.6), 0 0 80px rgba(61,242,160,0.12)'}}>
        <div style={{height: 210, borderRadius: 28, background: '#04120F', border: '2px solid rgba(61,242,160,0.35)', position: 'relative', overflow: 'hidden', padding: '0 30px'}}>
          <div style={{position: 'absolute', left: 24, top: 14}}>{showCup && <Cup k={cupK} />}</div>
          <div style={{position: 'absolute', right: 30, top: 24, ...mono(86, DIM, 600), whiteSpace: 'pre'}}>
            {expr}
            {caret ? '▌' : ''}
          </div>
          <div style={{position: 'absolute', right: 30, top: 108, ...mono(100, GREEN, 800), textShadow: `0 0 28px ${GREEN}`}}>{res}</div>
        </div>
        <div style={{marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16}}>
          {ROWS.flat().map((k, i) => {
            const on = pressed && pressed.k === k;
            const op = ['÷', '×', '−', '+', '='].includes(k);
            return (
              <div key={i} style={{height: 104, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(52, on ? '#04120F' : op ? AMBER : '#CFE9DF', 700), background: on ? GREEN : op ? 'rgba(255,176,32,0.12)' : 'rgba(255,255,255,0.06)', boxShadow: on ? `0 0 40px ${GREEN}` : 'none', transform: on ? 'scale(0.93)' : 'none'}}>
                {k}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------- panel de datos ---------- */
const CH_L = 90;
const CH_W = 900;
const CH_BASE = 1160;
const CH_H = 470;
const T0 = SWITCH_A + 0.3;
const STEP = 2.4 / 52;
const Ant: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const w = Math.sin(t * 22) * 5;
  return (
    <svg width={100} height={80} viewBox="0 0 100 80" style={{position: 'absolute', left: x - 50, top: y - 66, overflow: 'visible'}}>
      <circle cx={60} cy={6} r={12} fill={AMBER} stroke="#fff" strokeWidth={3} />
      <g stroke={GREEN} strokeWidth={4} strokeLinecap="round" fill="none">
        <path d={`M30,58 L${22 + w},76 M44,58 L${44 - w},78 M58,58 L${66 + w},76`} />
      </g>
      <circle cx={26} cy={50} r={13} fill={GREEN} />
      <circle cx={46} cy={46} r={11} fill={GREEN} />
      <circle cx={66} cy={40} r={15} fill={GREEN} />
      <path d="M72,30 L86,16 M76,32 L92,24" stroke={GREEN} strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};
const Panel: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const x = calcX(t) + 1150;
  const n = cl(Math.floor((t - T0) / STEP) + 1, 0, 52);
  const total = n * 250;
  const label = '> GASTO HORMIGA';
  const typed = Math.floor(cl((t - T(44)) * 14, 0, label.length));
  const antP = cl((t - T(44)) / 2.7);
  const antC = antP * 51;
  const antX = CH_L + (antC + 0.5) * (CH_W / 52);
  const antY = CH_BASE - ((Math.floor(antC) + 1) / 52) * CH_H;
  const hot = t >= T(44);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${x}px)`}}>
      <div style={{position: 'absolute', left: CH_L, right: 90, top: 250, display: 'flex', justifyContent: 'space-between', ...mono(40, DIM, 600)}}>
        <span>AÑO 1</span>
        <span>$50 × 5 × 52</span>
      </div>
      <div style={{position: 'absolute', left: CH_L, top: 318, ...mono(196, hot ? AMBER : GREEN, 800), textShadow: `0 0 40px ${hot ? AMBER : GREEN}`}}>${fmt(total)}</div>
      <div style={{position: 'absolute', left: CH_L, top: 560, ...mono(46, AMBER, 700), minHeight: 52}}>
        {label.slice(0, typed)}
        {typed > 0 && typed < label.length ? '▌' : ''}
      </div>
      {/* líneas guía */}
      {[0.5, 1].map((g, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: CH_L, width: CH_W, top: CH_BASE - g * CH_H, height: 2, background: 'rgba(61,242,160,0.22)'}} />
          <div style={{position: 'absolute', right: 90, top: CH_BASE - g * CH_H - 40, ...mono(30, DIM, 600)}}>${fmt(13000 * g)}</div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: CH_L, width: CH_W, top: CH_BASE, height: 3, background: DIM}} />
      <div style={{position: 'absolute', left: CH_L, top: CH_BASE + 14, ...mono(30, DIM, 600)}}>SEM 1</div>
      <div style={{position: 'absolute', right: 90, top: CH_BASE + 14, ...mono(30, DIM, 600)}}>SEM 52</div>
      {Array.from({length: 52}).map((_, i) => {
        const a = T0 + i * STEP;
        const k = easeOut(prog(t, a, a + 0.16));
        if (k <= 0) return null;
        const h = ((i + 1) / 52) * CH_H * k;
        return <div key={i} style={{position: 'absolute', left: CH_L + i * (CH_W / 52), top: CH_BASE - h, width: CH_W / 52 - 4, height: h, background: hot ? AMBER : GREEN, borderRadius: '3px 3px 0 0', boxShadow: `0 0 12px ${hot ? 'rgba(255,176,32,0.5)' : 'rgba(61,242,160,0.5)'}`}} />;
      })}
      {antP > 0 && <Ant x={antX} y={antY} t={t} />}
    </div>
  );
};

/* ---------- fondo, pie y avisos ---------- */
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const off = (f * 0.6) % 60;
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill style={{background: 'radial-gradient(900px 900px at 50% 28%, rgba(61,242,160,0.10), transparent 70%)'}} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(61,242,160,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(61,242,160,0.07) 2px, transparent 2px)', backgroundSize: '60px 60px', backgroundPosition: `0 ${off}px`, maskImage: 'linear-gradient(180deg, transparent 0%, #000 25%, #000 70%, transparent 100%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 25%, #000 70%, transparent 100%)'}} />
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 2px, transparent 2px 6px)', opacity: 0.5}} />
      <AbsoluteFill style={{background: 'radial-gradient(1300px 1800px at 50% 45%, transparent 55%, rgba(0,0,0,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < SWITCH_B + 0.3) return null;
  const k = spr(f, SWITCH_B + 0.3, 14, 200, 0.6);
  const caret = Math.floor(t * 2.4) % 2 === 0;
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 168, opacity: cl(k * 2), transform: `translateY(${(1 - k) * -30}px)`, ...mono(36, '#04120F', 800), background: GREEN, borderRadius: 18, padding: '16px 26px', boxShadow: `0 0 40px rgba(61,242,160,0.5)`, whiteSpace: 'nowrap'}}>
      {'> ¿QUÉ GASTO CHIQUITO TIENES TÚ?'}
      {caret ? '▌' : ' '}
    </div>
  );
};
const Foot: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const follow = spr(f, SWITCH_B + 0.6, 12, 200, 0.7);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(t / HORMIGA_TOTAL) * 100}%`, background: GREEN}} />
      <div style={{position: 'absolute', top: 96, left: 70, ...mono(28, DIM, 700), letterSpacing: '0.14em'}}>● FINANZAS FÁCILES · GASTO HORMIGA</div>
      {t > SWITCH_B + 0.6 && (
        <div style={{position: 'absolute', right: 70, top: 1190, transform: `scale(${lerp(0.6, 1, follow)})`, opacity: cl(follow * 2), transformOrigin: '100% 50%', ...mono(30, '#04120F', 800), background: AMBER, padding: '8px 26px', borderRadius: 999}}>＋ SÍGUEME</div>
      )}
      <div style={{position: 'absolute', left: 70, right: 200, top: 1532, fontFamily: FONT, fontWeight: 400, fontSize: 23, lineHeight: 1.3, color: 'rgba(255,255,255,0.55)'}}>
        Contenido educativo, no es recomendación de inversión. Ejemplo hipotético: café de $50, 5 días por semana, 52 semanas. Gasto hormiga: definición de CONDUSEF.
      </div>
    </>
  );
};

const Live: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Calc f={f} />
      <Panel f={f} />
    </>
  );
};

export const HormigaCafeMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={APP}>
    <AbsoluteFill style={{background: BG}}>
      <Bg />
      <Live />
      <Ask />
      <Captions groups={groups} keys={KEYS} y={1300} />
      <Foot />
      {audio && <Audio src={staticFile('hormiga-cafe/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const HormigaCafeCover: React.FC = () => (
  <Brand value={APP}>
    <AbsoluteFill style={{background: BG}}>
      <Bg />
      <div style={{position: 'absolute', left: 150, top: 270, width: 780, height: 560, borderRadius: 54, background: '#04120F', border: '2px solid rgba(61,242,160,0.4)', boxShadow: '0 0 80px rgba(61,242,160,0.18)'}}>
        <div style={{position: 'absolute', right: 40, top: 70, ...mono(110, DIM, 600)}}>250 × 52</div>
        <div style={{position: 'absolute', right: 40, top: 250, ...mono(190, GREEN, 800), textShadow: `0 0 36px ${GREEN}`}}>13,000</div>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 900, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 96, color: '#fff', lineHeight: 1.05}}>$50 al día de café</div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1030, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: AMBER}}>gasto hormiga</div>
    </AbsoluteFill>
  </Brand>
);
