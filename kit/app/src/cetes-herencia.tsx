// CETES · «$10,000 EL DÍA QUE NACISTE» — Estándar Pro (7 dic 2026). Estructura: caso con personaje + cuenta en vivo.
// Cifras con tasa SUPUESTA de 7 % anual constante (ejemplo ilustrativo, no es rendimiento ni promesa): 10,000 × 1.07^n.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/cetes-herencia/words.json';
import {Backdrop, Captions, Chip, FONT, FPS, Frame, Grain, P, Pop, Rise, Scene, Wd, buildGroups, cl, easeOut, lerp, money, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const HER_TOTAL = blocks[blocks.length - 1].e + 0.3;
const T = (i: number) => words[i].s;
const A = blocks.map((b, i) => (i === 0 ? 0 : b.s - 0.1));
const groups = buildGroups(words, blocks);
const KEYS = ['DIEZ', 'NACISTE', 'CATORCE', 'VEINTE', 'TREINTA', 'CIENTO', 'OCHOCIENTOS', 'NADIE', 'TÚ', 'CETES', 'HOY'];
const POINTS = [
  {age: 5, v: 10000 * 1.07 ** 5, b: 2},
  {age: 10, v: 10000 * 1.07 ** 10, b: 3},
  {age: 20, v: 10000 * 1.07 ** 20, b: 4},
  {age: 40, v: 10000 * 1.07 ** 40, b: 5},
  {age: 65, v: 10000 * 1.07 ** 65, b: 6},
];
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 800, color = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05});

const Coin: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={200 * s} height={200 * s} viewBox="-100 -100 200 200" style={{filter: 'drop-shadow(0 20px 26px rgba(0,0,0,0.45))'}}>
    <circle r={92} fill={P.amberDeep} />
    <circle r={80} fill={P.amber} />
    <circle r={62} fill="none" stroke="rgba(10,15,31,0.28)" strokeWidth={6} />
    <text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={96} fill={P.ink}>$</text>
  </svg>
);
const Basket: React.FC = () => (
  <svg width={560} height={330} viewBox="0 0 560 330" style={{filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.45))'}}>
    <path d="M40 120 Q280 20 520 120 L480 270 Q280 320 80 270Z" fill="#E7C08A" />
    <path d="M40 120 Q280 60 520 120 Q280 150 40 120Z" fill="#F4D9AA" />
    <path d="M70 190 Q280 240 490 190" stroke="rgba(10,15,31,0.18)" strokeWidth={8} fill="none" />
    <path d="M100 235 Q280 280 460 235" stroke="rgba(10,15,31,0.18)" strokeWidth={8} fill="none" />
    <ellipse cx={280} cy={118} rx={190} ry={30} fill="#9ED2FA" />
    <circle cx={330} cy={96} r={44} fill="#FFE1C4" />
    <path d="M300 62 Q330 40 360 64" stroke="#14110A" strokeWidth={9} fill="none" strokeLinecap="round" />
    <circle cx={316} cy={96} r={5} fill="#14110A" />
    <circle cx={346} cy={96} r={5} fill="#14110A" />
    <path d="M320 112 Q331 122 342 112" stroke="#14110A" strokeWidth={5} fill="none" strokeLinecap="round" />
  </svg>
);
const Gov: React.FC = () => (
  <svg width={170} height={150} viewBox="-85 -80 170 150">
    <path d="M-76 -22 L0 -70 L76 -22Z" fill={P.paper} />
    {[-48, -16, 16, 48].map((x) => <rect key={x} x={x - 9} y={-14} width={18} height={60} rx={3} fill={P.paper} />)}
    <rect x={-80} y={52} width={160} height={14} rx={4} fill={P.paper} />
  </svg>
);
const Tag: React.FC = () => (
  <svg width={170} height={150} viewBox="-85 -75 170 150">
    <path d="M-70 -10 L-10 -64 H66 V12 L10 66 Z" fill={P.amber} />
    <circle cx={42} cy={-34} r={9} fill={P.ink} />
    <text x={-8} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={P.ink}>−%</text>
  </svg>
);

/* ---------------- gancho (también es el último fotograma: bucle) ---------------- */
const HookBase: React.FC<{f: number; coin?: number}> = ({f, coin = 1}) => (
  <>
    <div style={{...center(310), ...txt(190)}}>$10,000</div>
    <div style={{...center(520), ...txt(70, 600, P.mute, 0.18)}}>EL DÍA QUE NACISTE</div>
    <div style={{...center(660), transform: `translateY(${Math.sin(f / 10) * 6}px)`}}>
      <Basket />
    </div>
    <div style={{...center(520 + (1 - coin) * -160), opacity: coin, transform: `translateY(${(1 - coin) * -80}px)`}} />
  </>
);

const S1: React.FC = () => (
  <Scene a={A[0]} b={A[2]} kind="none" out="up">
    {(lt, f) => {
      const c = spr(f, 0.2, 14, 160, 0.5);
      return (
        <AbsoluteFill>
          <HookBase f={f} />
          <div style={{...center(560), transform: `translateY(${(1 - c) * -200 + 250}px) scale(${lerp(1.1, 0.5, c)})`, opacity: 1 - c * 0.15}}>
            <Coin s={1} />
          </div>
          <Rise at={A[1] + 0.1} style={center(1060)}>
            <Chip size={36} bg={P.amber} color={P.ink}>TASA SUPUESTA · 7 % ANUAL</Chip>
          </Rise>
        </AbsoluteFill>
      );
    }}
  </Scene>
);

const MAXV = POINTS[4].v;
const S2: React.FC = () => (
  <Scene a={A[2]} b={A[7]} kind="up" out="zoom">
    {(lt, f) => {
      const t = f / FPS;
      // índice activo y valor que cuenta
      let idx = -1;
      POINTS.forEach((p, i) => {
        if (t >= A[p.b]) idx = i;
      });
      const prevV = idx <= 0 ? 10000 : POINTS[idx - 1].v;
      const cur = idx < 0 ? 10000 : POINTS[idx].v;
      const k = idx < 0 ? 1 : easeOut(cl((t - A[POINTS[idx].b] - 0.15) / 0.8));
      const val = lerp(prevV, cur, k);
      const age = idx < 0 ? 0 : POINTS[idx].age;
      return (
        <AbsoluteFill>
          <div style={{...center(335), ...txt(66, 700, P.mute, 0.2)}}>A LOS {age} AÑOS</div>
          <div style={{...center(415), ...txt(190, 800, idx === 4 ? P.mint : P.white)}}>{money(val)}</div>
          <div style={{position: 'absolute', left: 90, right: 190, top: 660, height: 540}}>
            {POINTS.map((p, i) => {
              const bp = spr(f, A[p.b] + 0.05, 14, 170, 0.55);
              const h = Math.max(18, (p.v / MAXV) * 500) * bp;
              const w = 126;
              return (
                <div key={i} style={{position: 'absolute', left: i * 150, bottom: 0, width: w, height: h, borderRadius: '18px 18px 6px 6px', background: i === 4 ? P.mint : P.amber, boxShadow: '0 20px 30px rgba(0,0,0,0.35)'}}>
                  <div style={{position: 'absolute', bottom: -44, left: 0, right: 0, textAlign: 'center', ...txt(30, 700, P.mute, 0)}}>{p.age}</div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      );
    }}
  </Scene>
);

const S3: React.FC = () => (
  <Scene a={A[7]} b={A[9]} kind="zoom" out="zoom">
    {(lt, f) => {
      const x = spr(f, T(54), 12, 190, 0.6); // «Quizá»
      const y = spr(f, T(61), 9, 240, 0.65); // «tú»
      return (
        <AbsoluteFill>
          <div style={{...center(420), opacity: (1 - cl(y * 1.5) * 0.8) * cl(x * 2), transform: `scale(${lerp(0.7, 1, x)})`}}>
            <div style={txt(230, 800, P.mute, -0.03)}>NADIE</div>
          </div>
          <div style={{...center(700), opacity: (1 - cl(y * 1.5) * 0.8) * cl(x * 2), ...txt(60, 600, P.mute, 0.1)}}>LO HIZO POR TI</div>
          <div style={{...center(780), opacity: cl(y * 2), transform: `scale(${lerp(2.2, 1, y)}) rotate(${lerp(-10, -4, y)}deg)`}}>
            <div style={{...txt(260, 800, P.ink, -0.02), background: P.mint, padding: '6px 70px 0', borderRadius: 34, border: `10px solid ${P.ink}`, boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>TÚ SÍ</div>
          </div>
          <Rise at={T(63)} style={center(1100)}>
            <Chip size={34} bg={P.white} color={P.ink}>PUEDES HACERLO POR TI</Chip>
          </Rise>
        </AbsoluteFill>
      );
    }}
  </Scene>
);

const STEPS = [
  {w: 69, icon: <Gov />, t: 'LE PRESTAS', s: 'al gobierno'},
  {w: 73, icon: <Tag />, t: 'COMPRAS', s: 'con descuento'},
  {w: 79, icon: <Coin s={0.8} />, t: 'TE PAGAN', s: 'el valor completo'},
];
const S4: React.FC = () => (
  <Scene a={A[9]} b={A[10]} kind="up" out="zoom">
    {() => (
      <AbsoluteFill>
        <Rise at={A[9] + 0.05} style={center(300)}>
          <div style={txt(110, 800, P.amber)}>CETES</div>
        </Rise>
        {STEPS.map((s, i) => (
          <Pop key={i} at={T(s.w) - 0.1} from={0.6} style={{position: 'absolute', left: 90, right: 190, top: 470 + i * 250, height: 220}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 26, height: '100%', padding: '0 34px', borderRadius: 36, background: 'rgba(255,255,255,0.1)', border: '3px solid rgba(255,255,255,0.18)'}}>
              <div style={{width: 170, display: 'flex', justifyContent: 'center'}}>{s.icon}</div>
              <div>
                <div style={txt(54, 800, P.white, 0)}>{s.t}</div>
                <div style={txt(40, 600, P.mute, 0)}>{s.s}</div>
              </div>
            </div>
          </Pop>
        ))}
      </AbsoluteFill>
    )}
  </Scene>
);

const S5: React.FC = () => (
  <Scene a={A[10]} b={HER_TOTAL} kind="zoom" out="none">
    {(lt, f) => (
      <AbsoluteFill>
        <HookBase f={f} />
      </AbsoluteFill>
    )}
  </Scene>
);

const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: A[2], mood: 'forest'},
  {at: A[7], mood: 'plum'},
  {at: A[9], mood: 'ember'},
  {at: A[10], mood: 'navy'},
];

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = spr(f, A[9] + 0.6, 12, 200, 0.6);
  if (t < A[9] + 0.6) return null;
  return (
    <div style={{position: 'absolute', left: 70, top: 1350, transform: `translateX(${(1 - p) * -200}px)`, opacity: cl(p * 2)}}>
      <Chip bg={P.white} color={P.ink} size={26}>＋ SÍGUEME</Chip>
    </div>
  );
};
/** pregunta ESCRITA para comentarios (nunca en la voz) */
const Pregunta: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = spr(f, A[10] + 0.4, 12, 200, 0.6);
  if (t < A[10] + 0.4) return null;
  return (
    <div style={{...center(1060), opacity: cl(p * 2), transform: `scale(${lerp(0.8, 1, p)})`}}>
      <div style={{...txt(40, 700, P.white, 0), textAlign: 'center', maxWidth: 760}}>¿Cuánto guardarías tú al mes?</div>
    </div>
  );
};

export const CetesHerenciaMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: P.ink}}>
    <Backdrop moods={MOOD_AT} />
    <S1 />
    <S2 />
    <S3 />
    <S4 />
    <S5 />
    <Grain />
    <Frame serie="FINANZAS FÁCILES" total={HER_TOTAL} nota="Ejemplo ilustrativo con tasa supuesta constante de 7 % anual, sin inflación ni impuestos: no es rendimiento ni promesa; las tasas reales de Cetes varían. Contenido educativo, no es recomendación de inversión." />
    <Cta />
    <Pregunta />
    <Captions groups={groups} keys={KEYS} />
    {audio && <Audio src={staticFile('cetes-herencia/voz_mix.wav')} />}
  </AbsoluteFill>
);

export const CetesHerenciaCover: React.FC = () => (
  <AbsoluteFill style={{background: P.ink}}>
    <Backdrop moods={[{at: 0, mood: 'navy'}]} />
    <div style={{...center(300), ...txt(200)}}>$10,000</div>
    <div style={{...center(540), ...txt(76, 600, P.mute, 0.14)}}>EL DÍA QUE NACISTE</div>
    <div style={center(700)}>
      <Basket />
    </div>
    <div style={{...center(1090), transform: 'rotate(-5deg)'}}>
      <div style={{...txt(100, 800, P.ink, -0.02), background: P.amber, padding: '6px 50px 0', borderRadius: 26, border: `8px solid ${P.ink}`}}>¿Y a los 65?</div>
    </div>
    <div style={center(1330)}>
      <Chip size={30}>FINANZAS FÁCILES</Chip>
    </div>
    <Grain />
  </AbsoluteFill>
);
