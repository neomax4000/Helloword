// CETES EN CÓMIC — E2 del EXPERIMENTO CETES (7 dic 2026). Mismo guion y MISMO audio que el Cetes original (7 nov, 537 vistas);
// lo único que cambia es el formato visual: página de cómic con 6 viñetas dibujadas en código y cámara que se acerca a cada una.
// Sin rostro de Brandon: protagonista = moneda con ojos (mascota en potencia, hermana del logo).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/cetes-comic/words.json';
import {Captions, FONT, FPS, Frame, Wd, buildGroups, cl, easeIO, lerp, spr} from './pro';

const lines = data.lines as {p: number; s: number; e: number}[];
const words: Wd[] = (data.words as any[]).map((w) => ({i: w.i, w: w.w, s: w.s, e: w.e, b: w.p}));
export const CCOM_TOTAL = data.total + 0.6;
const groups = buildGroups(words, lines, 15, 3);
const KEYS = ['PRESTARLE', 'GOBIERNO', 'CETES', 'DESCUENTO', 'COMPLETO', 'PLAZO', 'CORTOS', 'LARGOS', 'POCO', 'BAJAR', 'SÍGUEME', 'LIKE'];

const INK = '#14110A';
const PAPER = '#FFF3D6';
const YEL = '#FFC83D';
const RED = '#E5484D';
const BLUE = '#2F6BFF';
const GREEN = '#22B27A';
const NAVY = '#0B1026';

// página: 2 columnas × 3 filas
const PW = 960;
const PHT = 910;
const CW = 470;
const CH = 290;
const GAP = 20;
const pos = (k: number) => ({x: (k % 2) * (CW + GAP), y: Math.floor(k / 2) * (CH + GAP)});
const ZOOM = 1.8;

const stroke = {stroke: INK, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const T: React.FC<{x: number; y: number; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode; rot?: number}> = ({x, y, size = 30, fill = INK, anchor = 'middle', children, rot = 0}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={size} fill={fill} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>
);

/* ---------- personaje: moneda con ojos ---------- */
const Coin: React.FC<{x: number; y: number; r?: number; look?: number; mood?: 'ok' | 'think' | 'happy'; wob?: number}> = ({x, y, r = 56, look = 0, mood = 'ok', wob = 0}) => (
  <g transform={`translate(${x} ${y + wob}) `}>
    <circle r={r} fill={YEL} {...stroke} />
    <circle r={r * 0.78} fill="none" stroke={INK} strokeWidth={3} opacity={0.35} />
    <circle cx={-r * 0.3} cy={-r * 0.12} r={r * 0.2} fill="#fff" {...stroke} strokeWidth={4} />
    <circle cx={r * 0.3} cy={-r * 0.12} r={r * 0.2} fill="#fff" {...stroke} strokeWidth={4} />
    <circle cx={-r * 0.3 + look} cy={-r * 0.12} r={r * 0.08} fill={INK} />
    <circle cx={r * 0.3 + look} cy={-r * 0.12} r={r * 0.08} fill={INK} />
    {mood === 'happy' ? (
      <path d={`M${-r * 0.3},${r * 0.28} Q0,${r * 0.62} ${r * 0.3},${r * 0.28}`} fill="#fff" {...stroke} strokeWidth={4} />
    ) : mood === 'think' ? (
      <path d={`M${-r * 0.22},${r * 0.38} L${r * 0.22},${r * 0.32}`} fill="none" {...stroke} strokeWidth={5} />
    ) : (
      <path d={`M${-r * 0.25},${r * 0.32} Q0,${r * 0.5} ${r * 0.25},${r * 0.32}`} fill="none" {...stroke} strokeWidth={5} />
    )}
    <text y={r * 0.98} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={r * 0.34} fill={INK} opacity={0.0}>BF</text>
  </g>
);
const Bubble: React.FC<{x: number; y: number; w: number; h: number; tail?: 'l' | 'r' | 'b'; children: React.ReactNode}> = ({x, y, w, h, tail = 'b', children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={26} fill="#fff" {...stroke} />
    {tail === 'b' && <path d={`M${x + w * 0.3},${y + h - 2} l-10,26 l34,-26 z`} fill="#fff" {...stroke} strokeWidth={5} />}
    {tail === 'l' && <path d={`M${x + 2},${y + h * 0.6} l-26,14 l28,6 z`} fill="#fff" {...stroke} strokeWidth={5} />}
    {tail === 'r' && <path d={`M${x + w - 2},${y + h * 0.6} l26,14 l-28,6 z`} fill="#fff" {...stroke} strokeWidth={5} />}
    {children}
  </g>
);
const Building: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80,-50 L0,-100 L80,-50 Z" fill="#E8E1CF" {...stroke} />
    {[-60, -20, 20, 60].map((cx) => <rect key={cx} x={cx - 9} y={-44} width={18} height={70} fill="#fff" {...stroke} strokeWidth={4} />)}
    <rect x={-88} y={26} width={176} height={16} fill="#E8E1CF" {...stroke} />
    <rect x={-98} y={42} width={196} height={16} fill="#D8D0BA" {...stroke} />
    <path d="M0,-100 L0,-140" {...stroke} strokeWidth={4} />
    <path d="M0,-140 L34,-130 L0,-120 Z" fill={RED} {...stroke} strokeWidth={4} />
  </g>
);

/* ---------- viñetas ---------- */
const S1: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={CW} height={CH} fill="#BFE3FF" />
    <circle cx={60} cy={60} r={80} fill="#9ED2FA" />
    <Building x={360} y={190} s={0.9} />
    <rect y={236} width={CW} height={54} fill="#7BC27A" />
    <Coin x={110} y={196} r={52} look={3} mood="ok" wob={Math.sin(t * 5) * 3} />
    <g transform={`translate(${176 + Math.sin(t * 6) * 6} 190)`}>
      <circle r={16} fill={YEL} {...stroke} strokeWidth={4} />
      <path d="M-4,-7 h8 M0,-7 v14" {...stroke} strokeWidth={3} />
    </g>
    <Bubble x={40} y={18} w={250} h={76} tail="b">
      <T x={165} y={62} size={30}>¿Prestarle al gobierno?</T>
    </Bubble>
  </g>
);
const S2: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={CW} height={CH} fill="#FFE29A" />
    <g transform={`rotate(${-3 + Math.sin(t * 2) * 1} 235 150)`}>
      <rect x={60} y={40} width={350} height={210} rx={8} fill="#FFFBEF" {...stroke} />
      <rect x={76} y={56} width={318} height={178} rx={4} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="10 6" />
      <T x={235} y={116} size={58} fill={BLUE}>CETES</T>
      <T x={235} y={152} size={20}>CERTIFICADOS DE LA TESORERÍA</T>
      <T x={235} y={176} size={20}>DE LA FEDERACIÓN</T>
      <g transform="translate(340 206)">
        <circle r={30} fill={RED} {...stroke} strokeWidth={4} />
        <path d="M0,-16 L5,-4 L18,-4 L8,5 L12,18 L0,10 L-12,18 L-8,5 L-18,-4 L-5,-4 Z" fill="#fff" />
      </g>
    </g>
    <Coin x={58} y={236} r={36} mood="happy" look={2} />
  </g>
);
const S3: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={CW} height={CH} fill="#CFF3DF" />
    <g transform="translate(110 150)">
      <path d="M-80,-60 h120 l40,60 l-40,60 h-120 z" fill="#fff" {...stroke} />
      <circle cx={-56} cy={0} r={10} fill="#CFF3DF" {...stroke} strokeWidth={4} />
      <T x={-6} y={-6} size={22}>CON</T>
      <T x={-6} y={22} size={22} fill={RED}>DESCUENTO</T>
    </g>
    <g transform={`translate(${250 + Math.sin(t * 6) * 5} 150)`}>
      <path d="M0,0 H60 M42,-20 L64,0 L42,20" fill="none" {...stroke} strokeWidth={9} />
    </g>
    <g transform="translate(375 150)">
      <path d="M-70,-4 q-20,-70 70,-70 q90,0 70,70 q30,80 -70,76 q-100,4 -70,-76 z" fill={GREEN} {...stroke} />
      <T x={0} y={-4} size={26} fill="#fff">VALOR</T>
      <T x={0} y={28} size={26} fill="#fff">COMPLETO</T>
    </g>
    <rect x={150} y={246} width={170} height={36} rx={10} fill={YEL} {...stroke} strokeWidth={4} />
    <T x={235} y={272} size={20}>AL VENCER</T>
  </g>
);
const S4: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={CW} height={CH} fill="#E7DBFF" />
    <rect x={40} y={50} width={110} height={36} rx={10} fill={BLUE} {...stroke} strokeWidth={4} />
    <T x={95} y={77} size={22} fill="#fff">CORTO</T>
    <rect x={40} y={110} width={390} height={36} rx={10} fill={RED} {...stroke} strokeWidth={4} />
    <T x={235} y={137} size={22} fill="#fff">LARGO</T>
    <g transform="translate(60 230)">
      {[0, 1, 2].map((k) => <circle key={k} cx={k * 26} cy={-k * 14} r={22} fill={YEL} {...stroke} strokeWidth={4} />)}
    </g>
    <Bubble x={200} y={176} w={240} h={80} tail="l">
      <T x={320} y={226} size={24}>¡Empieza con poco!</T>
    </Bubble>
  </g>
);
const S5: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={CW} height={CH} fill="#FFD9D2" />
    <Coin x={100} y={178} r={52} mood="think" look={-3} wob={Math.sin(t * 4) * 2} />
    <g transform="translate(205 110)">
      <rect x={0} y={0} width={230} height={150} rx={14} fill="#fff" {...stroke} />
      <path d="M22,30 L80,50 L130,86 L170,118 L206,128" fill="none" stroke={RED} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M186,100 L208,130 L174,134 Z" fill={RED} />
      <T x={115} y={-12} size={24}>SI VENDES ANTES…</T>
    </g>
    <g transform="translate(70 70)">
      <path d="M-18,-30 h36 l-10,30 l10,30 h-36 l10,-30 z" fill={YEL} {...stroke} strokeWidth={4} />
    </g>
  </g>
);
const S6: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={CW} height={CH} fill="#FFE29A" />
    <g transform={`translate(130 150) scale(${1 + Math.sin(t * 7) * 0.05})`}>
      <path d="M0,60 C-100,-10 -60,-80 0,-34 C60,-80 100,-10 0,60 Z" fill={RED} {...stroke} />
    </g>
    <rect x={250} y={100} width={190} height={62} rx={31} fill={INK} />
    <T x={345} y={142} size={28} fill="#fff">+ SÍGUEME</T>
    <Coin x={375} y={230} r={34} mood="happy" look={-2} />
  </g>
);
const SCENES = [S1, S2, S3, S4, S5, S6];
const SFX_WORDS: {i: number; txt: string; k: number}[] = [
  {i: 3, txt: '¡PLOP!', k: 0},
  {i: 9, txt: '¡TA-DÁ!', k: 1},
  {i: 22, txt: '¡PAF!', k: 2},
  {i: 36, txt: '¡TIC TAC!', k: 3},
  {i: 47, txt: '¡PLAF!', k: 4},
  {i: 56, txt: '¡POP!', k: 5},
];

const Halftone: React.FC<{id: string; color: string}> = ({id, color}) => (
  <pattern id={id} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
    <circle cx={7} cy={7} r={2.4} fill={color} />
  </pattern>
);

const Page: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const last = lines[lines.length - 1].e;
  // índice activo y cámara
  let idx = 0;
  lines.forEach((l, k) => {
    if (t >= l.s - 0.15) idx = k;
  });
  const tgt = (k: number) => {
    const c = pos(k);
    return {x: c.x + CW / 2, y: c.y + CH / 2};
  };
  const from = tgt(Math.max(0, idx - 1));
  const to = tgt(idx);
  const ts = idx === 0 ? 0 : lines[idx].s - 0.15;
  const m = idx === 0 ? 1 : easeIO(cl((t - ts) / 0.45));
  let cx = lerp(from.x, to.x, m);
  let cy = lerp(from.y, to.y, m);
  let s = ZOOM;
  // zoom out final
  const zo = easeIO(cl((t - (last + 0.25)) / 0.9));
  cx = lerp(cx, PW / 2, zo);
  cy = lerp(cy, PHT / 2, zo);
  s = lerp(ZOOM, 0.98, zo);
  const tx = PW / 2 - cx * s;
  const ty = PHT / 2 - cy * s;
  return (
    <div style={{position: 'absolute', left: 60, top: 300, width: PW, height: PHT, overflow: 'hidden', borderRadius: 28, background: PAPER, boxShadow: '0 30px 90px rgba(0,0,0,0.55)', border: `8px solid ${INK}`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PHT, transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: '0 0'}}>
        <svg width={PW} height={PHT} viewBox={`0 0 ${PW} ${PHT}`} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <Halftone id="ht" color="rgba(20,17,10,0.13)" />
          </defs>
          <rect width={PW} height={PHT} fill={PAPER} />
          <rect width={PW} height={PHT} fill="url(#ht)" />
          {SCENES.map((Sc, k) => {
            const p = pos(k);
            const at = lines[k].s - 0.2;
            const a = spr(f, at, 12, 200, 0.55);
            const pop = t >= at ? 1 : 0;
            return (
              <g key={k} transform={`translate(${p.x + CW / 2} ${p.y + CH / 2}) scale(${lerp(0.82, 1, a)}) translate(${-CW / 2} ${-CH / 2})`} opacity={pop * cl(a * 2)}>
                <clipPath id={`cl${k}`}>
                  <rect width={CW} height={CH} rx={8} />
                </clipPath>
                <g clipPath={`url(#cl${k})`}>
                  <Sc t={t} />
                  <rect width={CW} height={CH} fill="url(#ht)" opacity={0.5} />
                </g>
                <rect width={CW} height={CH} rx={8} fill="none" stroke={INK} strokeWidth={8} />
              </g>
            );
          })}
          {SFX_WORDS.map((w) => {
            const ww = words[w.i];
            if (!ww || t < ww.s) return null;
            const q = spr(f, ww.s, 10, 260, 0.45);
            const p = pos(w.k);
            const fade = cl(1 - (t - ww.s - 0.8) / 0.4);
            return (
              <g key={w.i} transform={`translate(${p.x + CW - 100} ${p.y + 56}) rotate(-8) scale(${lerp(0.4, 1, q)})`} opacity={fade}>
                <path d="M0,-34 L22,-12 L56,-26 L40,4 L70,22 L34,26 L26,52 L4,32 L-22,50 L-22,22 L-58,12 L-34,-6 L-46,-34 L-14,-22 Z" fill={YEL} {...stroke} strokeWidth={5} />
                <text textAnchor="middle" y={10} fontFamily={FONT} fontWeight={800} fontSize={28} fill={INK}>{w.txt}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export const CetesComicMain: React.FC<{audio?: boolean}> = ({audio = true}) => {
  return (
    <AbsoluteFill style={{background: NAVY}}>
      <AbsoluteFill style={{background: 'radial-gradient(1200px 900px at 50% 28%, #1C2A66 0%, rgba(11,16,38,0) 70%)'}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,200,61,0.10) 3px, transparent 3.5px)', backgroundSize: '34px 34px'}} />
      <Page />
      <Captions groups={groups} keys={KEYS} y={1290} />
      <Frame serie="GLOSARIO · CETES EN CÓMIC" total={CCOM_TOTAL} nota="Contenido educativo, no es recomendación de inversión. El valor puede subir o bajar; no es garantía. Fuente: guía «Aprende a Invertir», cetesdirecto (Tesorería de la Federación)." />
      {audio && <Audio src={staticFile('cetes-comic/audio.wav')} />}
    </AbsoluteFill>
  );
};

export const CetesComicCover: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <AbsoluteFill style={{background: 'radial-gradient(1200px 900px at 50% 28%, #1C2A66 0%, rgba(11,16,38,0) 70%)'}} />
    <div style={{position: 'absolute', left: 80, right: 80, top: 360, display: 'flex', justifyContent: 'center'}}>
      <svg width={920} height={600} viewBox={`0 0 ${CW} ${CH}`} style={{borderRadius: 24, border: `8px solid ${INK}`, background: PAPER}}>
        <S1 t={0} />
      </svg>
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1040, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 130, lineHeight: 1, color: YEL, textShadow: '0 8px 0 rgba(0,0,0,0.5)'}}>CETES</div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1200, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: '#fff'}}>en cómic</div>
  </AbsoluteFill>
);
