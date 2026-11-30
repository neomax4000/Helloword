// INFLACIÓN EN TU SÚPER — T11 de la semana de pruebas (30 nov 2026)
// Variables a probar: apertura = zoom out (cifra enorme que se encoge) · texto = medio ·
// estructura = cronología (oct 3.75 % → 1a qna nov 3.96 % → qué subió) · fondo = estilo titular de noticia con imágenes dibujadas ·
// ~27 s · voz 3. Todo dibujado en Remotion; nombre del periódico inventado, sin fotos ni marcas.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/super-inflacion/words.json';
import {Brand, Captions, FONT, FPS, Wd, buildGroups, cl, easeIO, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const SUPER_TOTAL = blocks[blocks.length - 1].e + 0.3;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['NOVENTA', 'SEIS', 'SETENTA', 'CINCO', 'INEGI', 'MIL', 'TOMATE', 'JITOMATE', 'CHILE', 'POBLANO', 'SÚPER', 'IGUAL'];

const PAPER = '#F1EADB';
const INK = '#17130E';
const RED = '#C8372D';
const APP = {accent: '#FF6B57', accentDeep: '#C8372D', logo: false};
const SERIF = '"DejaVu Serif", Georgia, "Times New Roman", serif';
const serif = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: SERIF, fontWeight: weight, fontSize: size, color, lineHeight: 1.05});
const sans = (size: number, color = INK, weight = 700): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, lineHeight: 1.1});

/* ---------- cronograma ---------- */
const A_END = T(23) - 0.1; // fin de la portada
const B_A = T(23) - 0.15; // línea de tiempo
const B_END = T(34) - 0.1;
const C_A = T(34) - 0.12; // ticket
const C_END = T(57) - 0.12;
const D_A = T(57) - 0.1; // verduras
const D_END = T(72) - 0.12;
const E_A = T(72) - 0.1; // cierre en bucle
const ZOOM_END = 3.3;
const ZOOM_BACK = blocks[5].s + 2.9; // el número vuelve a crecer al final

const vis = (t: number, a: number, b: number) => (t >= a && t < b ? 1 : 0);
const fadeIn = (t: number, a: number, d = 0.18) => cl((t - a) / d);
const fadeOut = (t: number, b: number, d = 0.15) => cl((b - t) / d);
const fade = (t: number, a: number, b: number) => fadeIn(t, a) * fadeOut(t, b);

/* ---------- dibujos (trazo grueso, estilo grabado) ---------- */
const Jitomate: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={260 * s} height={260 * s} viewBox="0 0 260 260">
    <ellipse cx="130" cy="150" rx="105" ry="92" fill="#D9382B" stroke={INK} strokeWidth="9" />
    <path d="M60,120 Q80,95 110,92" stroke="#F58B7E" strokeWidth="12" strokeLinecap="round" fill="none" />
    <path d="M130,64 L108,34 L130,50 L152,30 L152,62 L186,52 L156,76 L130,66 L100,80 L110,60 Z" fill="#3F8F3C" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
  </svg>
);
const TomateVerde: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={260 * s} height={260 * s} viewBox="0 0 260 260">
    <path d="M130,40 Q40,40 36,150 Q36,230 130,232 Q224,230 224,150 Q220,40 130,40 Z" fill="#B7D56B" stroke={INK} strokeWidth="9" />
    <path d="M130,40 Q70,70 56,140 M130,40 Q130,120 130,232 M130,40 Q190,70 204,140" stroke={INK} strokeWidth="5" fill="none" opacity="0.55" />
    <path d="M130,40 L116,14 M130,40 L146,14" stroke={INK} strokeWidth="9" strokeLinecap="round" />
  </svg>
);
const Chile: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={260 * s} height={260 * s} viewBox="0 0 260 260">
    <path d="M70,60 Q130,20 190,60 Q214,130 168,210 Q140,248 112,214 Q56,140 70,60 Z" fill="#2F6B3A" stroke={INK} strokeWidth="9" />
    <path d="M100,80 Q96,140 124,190" stroke="#7BC17E" strokeWidth="12" strokeLinecap="round" fill="none" />
    <path d="M110,40 Q130,18 150,40 L142,60 L118,60 Z" fill="#4C8A3A" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
    <path d="M130,22 L136,2" stroke={INK} strokeWidth="9" strokeLinecap="round" />
  </svg>
);
const Cart: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={340 * s} height={260 * s} viewBox="0 0 340 260">
    <path d="M14,24 L66,24 L108,166 L286,166 L316,66 L82,66" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M96,100 L300,100 M104,134 L292,134" stroke={INK} strokeWidth="8" opacity="0.6" />
    <circle cx="130" cy="214" r="22" fill={PAPER} stroke={INK} strokeWidth="11" />
    <circle cx="262" cy="214" r="22" fill={PAPER} stroke={INK} strokeWidth="11" />
    <circle cx="150" cy="44" r="26" fill="#D9382B" stroke={INK} strokeWidth="8" />
    <ellipse cx="218" cy="44" rx="20" ry="30" fill="#E6B93A" stroke={INK} strokeWidth="8" />
    <rect x="248" y="22" width="40" height="46" rx="8" fill="#6FA8DC" stroke={INK} strokeWidth="8" />
  </svg>
);

/* ---------- papel ---------- */
const Paper: React.FC = () => (
  <AbsoluteFill style={{background: PAPER}}>
    <AbsoluteFill style={{background: 'radial-gradient(1200px 1500px at 50% 40%, rgba(255,255,255,0.35), transparent 70%)'}} />
    {/* columnas de texto gris, como una página de periódico */}
    {[90, 400, 710].map((x) => (
      <div key={x} style={{position: 'absolute', left: x, top: 330, width: 280, bottom: 560, opacity: 0.12, backgroundImage: `repeating-linear-gradient(0deg, ${INK} 0 5px, transparent 5px 24px)`}} />
    ))}
    <AbsoluteFill style={{background: 'radial-gradient(1400px 2000px at 50% 45%, transparent 60%, rgba(60,40,10,0.28) 100%)'}} />
  </AbsoluteFill>
);

const Masthead: React.FC<{f: number}> = ({f}) => {
  const k = spr(f, 0.3, 14, 200, 0.7);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 150, opacity: cl(k * 2)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', ...sans(24, INK, 700), letterSpacing: '0.12em'}}>
        <span>LUN 30 NOV 2026</span>
        <span>EDICIÓN FINANZAS</span>
      </div>
      <div style={{borderTop: `5px solid ${INK}`, borderBottom: `2px solid ${INK}`, marginTop: 8, padding: '8px 0 4px', textAlign: 'center', ...serif(78, INK, 900), letterSpacing: '-0.01em'}}>EL PRECIO DEL DÍA</div>
    </div>
  );
};

/* ---------- A: portada con zoom out ---------- */
const Front: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const z0 = lerp(3.5, 1, easeOut(prog(t, 0, ZOOM_END)));
  const zEnd = lerp(1, 3.5, easeIO(prog(t, ZOOM_BACK, SUPER_TOTAL - 0.05)));
  const zoom = t < ZOOM_BACK ? z0 : zEnd;
  const show = t < A_END + 0.2 || t >= E_A;
  if (!show) return null;
  const op = t < A_END ? 1 : t < E_A ? 0 : fadeIn(t, E_A, 0.3);
  const inA = t < A_END + 0.2;
  const o = inA ? fadeOut(t, A_END + 0.2) : op;
  const stamp = spr(f, T(16), 8, 260, 0.6);
  const detail = fadeIn(t, ZOOM_END - 0.5, 0.4) * (zoom < 2 ? 1 : 0);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 640px', transform: `scale(${zoom})`}}>
        <div style={{position: 'absolute', left: 90, right: 70, top: 345, textAlign: 'left', opacity: detail, ...sans(32, RED, 800), letterSpacing: '0.14em'}}>INFLACIÓN ANUAL<br/>MÉXICO</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', ...serif(300, INK, 900), letterSpacing: '-0.04em'}}>
          3.96<span style={{color: RED}}>%</span>
        </div>
        <div style={{position: 'absolute', left: 90, right: 90, top: 800, textAlign: 'center', opacity: detail, ...serif(58, INK, 800)}}>Los precios suben otra vez</div>
        <div style={{position: 'absolute', left: 340, top: 900, opacity: detail, transform: 'rotate(-3deg)'}}>
          <Cart s={1.2} />
        </div>
        {/* sello INEGI */}
        {t >= T(14) - 0.05 && t < E_A && (
          <div style={{position: 'absolute', right: 80, top: 330, transform: `rotate(-9deg) scale(${lerp(2.2, 1, stamp)})`, opacity: cl(stamp * 2), border: `7px solid ${RED}`, borderRadius: 18, padding: '10px 24px', textAlign: 'center', color: RED, ...sans(34, RED, 900), letterSpacing: '0.06em', background: 'rgba(241,234,219,0.85)'}}>
            INEGI
            <div style={{fontSize: 24, fontWeight: 700}}>1A QNA NOV 2026</div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- B: línea de tiempo ---------- */
const Timeline: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const o = fade(t, B_A, B_END);
  if (o <= 0) return null;
  const lineK = easeOut(prog(t, B_A + 0.1, B_A + 0.7));
  const oct = spr(f, T(27), 10, 220, 0.6);
  const nov = spr(f, (B_A + 0.2), 10, 220, 0.6);
  const arrow = easeOut(prog(t, T(31), T(33) + 0.3));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 70, right: 70, top: 380, textAlign: 'center', ...sans(34, RED, 800), letterSpacing: '0.18em'}}>CRONOLOGÍA · INFLACIÓN ANUAL</div>
      <div style={{position: 'absolute', left: 150, top: 840, width: 780 * lineK, height: 10, background: INK, borderRadius: 5}} />
      {/* octubre */}
      <div style={{position: 'absolute', left: 150, top: 840, transform: `translate(-50%, -50%) scale(${oct})`}}>
        <div style={{width: 52, height: 52, borderRadius: 26, background: PAPER, border: `10px solid ${INK}`}} />
      </div>
      <div style={{position: 'absolute', left: 80, top: 520, width: 360, opacity: cl(oct * 2), transform: `translateY(${(1 - oct) * 40}px)`}}>
        <div style={{...sans(36, INK, 800), letterSpacing: '0.1em'}}>OCTUBRE</div>
        <div style={{...serif(150, INK, 900), letterSpacing: '-0.03em', marginTop: 10}}>3.75<span style={{fontSize: 90}}>%</span></div>
        <div style={{...sans(28, 'rgba(23,19,14,0.6)', 600), marginTop: 10}}>INPC mensual</div>
      </div>
      {/* noviembre */}
      <div style={{position: 'absolute', left: 930, top: 840, transform: `translate(-50%, -50%) scale(${nov})`}}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: RED, border: `10px solid ${INK}`}} />
      </div>
      <div style={{position: 'absolute', right: 80, top: 520, width: 400, textAlign: 'right', opacity: cl(nov * 2), transform: `translateY(${(1 - nov) * 40}px)`}}>
        <div style={{...sans(36, RED, 800), letterSpacing: '0.1em'}}>1A QNA NOV</div>
        <div style={{...serif(150, RED, 900), letterSpacing: '-0.03em', marginTop: 10}}>3.96<span style={{fontSize: 90}}>%</span></div>
        <div style={{...sans(28, 'rgba(23,19,14,0.6)', 600), marginTop: 10}}>INPC quincenal</div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 930, transform: `translateX(-50%) scale(${arrow})`, opacity: arrow, ...sans(46, RED, 900), background: 'rgba(200,55,45,0.1)', border: `5px solid ${RED}`, borderRadius: 999, padding: '10px 36px', whiteSpace: 'nowrap'}}>▲ SUBE</div>
    </div>
  );
};

/* ---------- C: ticket de súper ---------- */
const Ticket: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const o = fade(t, C_A, C_END);
  if (o <= 0) return null;
  const k = spr(f, C_A, 13, 170, 0.8);
  const before = spr(f, T(41), 10, 220, 0.6);
  const n = 1000 + 39.6 * easeOut(prog(t, T(49), T(55) + 0.2));
  const done = t >= T(55) + 0.2;
  const hoy = spr(f, T(47), 10, 220, 0.6);
  const money = (v: number) => '$' + v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 140, top: 340, width: 800, transform: `translateY(${(1 - k) * 160}px) rotate(${lerp(-4, 0, k)}deg)`}}>
        <div style={{background: '#FFFDF6', border: `4px solid ${INK}`, padding: '36px 44px 56px', boxShadow: '0 30px 60px rgba(40,25,5,0.3)', ...sans(34, INK, 700), fontFamily: '"DejaVu Sans Mono", monospace'}}>
          <div style={{textAlign: 'center', ...serif(54, INK, 900)}}>EL SÚPER</div>
          <div style={{textAlign: 'center', fontSize: 26, opacity: 0.6, marginTop: 6}}>SI TODO SUBIERA IGUAL · EJEMPLO</div>
          <div style={{borderTop: `3px dashed ${INK}`, margin: '26px 0'}} />
          <div style={{display: 'flex', justifyContent: 'space-between', opacity: cl(before * 2), transform: `translateX(${(1 - before) * -60}px)`, fontSize: 40}}>
            <span>HACE UN AÑO</span>
            <span style={{fontWeight: 900}}>$1,000.00</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 34, opacity: cl(hoy * 2), transform: `translateX(${(1 - hoy) * -60}px)`, fontSize: 40}}>
            <span>HOY</span>
            <span style={{fontWeight: 900, color: RED}}>{money(n)}</span>
          </div>
          <div style={{borderTop: `3px dashed ${INK}`, margin: '30px 0 20px'}} />
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, opacity: done ? 1 : 0.15}}>
            <span>+3.96 % INPC</span>
            <span style={{fontWeight: 900}}>+$39.60</span>
          </div>
        </div>
        <div style={{height: 26, background: `conic-gradient(from 135deg at 50% 100%, transparent 0 90deg, #FFFDF6 90deg 270deg, transparent 270deg) 0 0 / 40px 26px repeat-x`}} />
      </div>
      <div style={{position: 'absolute', left: 330, top: 960, transform: `rotate(2deg) scale(${lerp(0.5, 1, k)})`, opacity: cl(k * 2)}}>
        <Cart s={1} />
      </div>
    </div>
  );
};

/* ---------- D: qué sí subió más ---------- */
const Veg: React.FC<{f: number; at: number; x: number; y: number; label: string; rot: number; children: React.ReactNode}> = ({f, at, x, y, label, rot, children}) => {
  const k = spr(f, at, 9, 200, 0.7);
  const arrow = spr(f, (at + 0.25), 8, 260, 0.6);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 280, textAlign: 'center', transform: `scale(${lerp(0.3, 1, k)}) rotate(${rot}deg)`, opacity: cl(k * 2)}}>
      {children}
      <div style={{...serif(42, INK, 900), marginTop: 6}}>{label}</div>
      <div style={{display: 'inline-block', marginTop: 10, transform: `scale(${arrow})`, ...sans(40, '#fff', 900), background: RED, borderRadius: 999, padding: '4px 26px'}}>▲ MÁS</div>
    </div>
  );
};
const Shelf: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const o = fade(t, D_A, D_END);
  if (o <= 0) return null;
  const head = spr(f, D_A, 12, 200, 0.7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 70, right: 70, top: 300, textAlign: 'center', opacity: cl(head * 2), transform: `translateY(${(1 - head) * -40}px)`}}>
        <div style={{...serif(84, INK, 900)}}>NO TODO SUBE IGUAL</div>
        <div style={{...sans(30, RED, 800), letterSpacing: '0.14em', marginTop: 14}}>LO QUE MÁS SUBIÓ · 1A QNA NOV</div>
      </div>
      <Veg f={f} at={T(63) - 0.1} x={70} y={620} label="TOMATE" rot={-5}>
        <TomateVerde s={1.05} />
      </Veg>
      <Veg f={f} at={T(65) - 0.1} x={400} y={760} label="JITOMATE" rot={3}>
        <Jitomate s={1.05} />
      </Veg>
      <Veg f={f} at={T(68) - 0.1} x={690} y={620} label="CHILE POBLANO" rot={-3}>
        <Chile s={1.05} />
      </Veg>
      <div style={{position: 'absolute', left: 70, right: 70, top: 1150, height: 14, background: INK, borderRadius: 7, opacity: 0.9}} />
    </div>
  );
};

/* ---------- pie ---------- */
const Band: React.FC = () => <div style={{position: 'absolute', left: 0, right: 0, top: 1240, height: 220, background: 'linear-gradient(180deg, rgba(20,17,13,0.0), rgba(20,17,13,0.92) 28%, rgba(20,17,13,0.92) 100%)'}} />;
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < E_A) return null;
  const k = spr(f, E_A, 14, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 300, opacity: cl(k * 2), transform: `translateY(${(1 - k) * -30}px)`, ...sans(38, '#fff', 800), background: RED, borderRadius: 14, padding: '16px 26px', textAlign: 'center', boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}}>
      ¿QUÉ PRODUCTO TE SUBIÓ MÁS?
    </div>
  );
};
const Foot: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const follow = spr(f, (E_A + 0.3), 12, 200, 0.7);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(t / SUPER_TOTAL) * 100}%`, background: RED}} />
      <Masthead f={f} />
      {t > E_A + 0.3 && (
        <div style={{position: 'absolute', right: 70, top: 1190, transform: `scale(${lerp(0.6, 1, follow)})`, opacity: cl(follow * 2), transformOrigin: '100% 50%', ...sans(30, '#fff', 800), background: INK, padding: '8px 26px', borderRadius: 999, border: '3px solid #fff'}}>＋ SÍGUEME</div>
      )}
      <div style={{position: 'absolute', left: 70, right: 200, top: 1532, fontFamily: FONT, fontWeight: 400, fontSize: 23, lineHeight: 1.3, color: 'rgba(23,19,14,0.75)'}}>
        Contenido educativo, no es recomendación de inversión. Inflación anual: INEGI, INPC, 1a quincena de nov 2026 (3.96 %) y octubre 2026 (3.75 %). Ticket: ejemplo hipotético si todo subiera igual.
      </div>
    </>
  );
};

const Live: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Front f={f} />
      <Timeline f={f} />
      <Ticket f={f} />
      <Shelf f={f} />
    </>
  );
};

export const SuperInflacionMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={APP}>
    <AbsoluteFill style={{background: INK}}>
      <Paper />
      <Live />
      <Band />
      <Ask />
      <Foot />
      <Captions groups={groups} keys={KEYS} y={1290} />
      {audio && <Audio src={staticFile('super-inflacion/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const SuperInflacionCover: React.FC = () => (
  <Brand value={APP}>
    <AbsoluteFill style={{background: INK}}>
      <Paper />
      <Masthead f={30} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', ...serif(285, INK, 900), letterSpacing: '-0.04em'}}>
        3.96<span style={{color: RED}}>%</span>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 860, textAlign: 'center', ...serif(80, INK, 900)}}>Tus precios subieron</div>
      <div style={{position: 'absolute', left: 330, top: 1000, transform: 'rotate(-3deg)'}}>
        <Cart s={1.2} />
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1340, textAlign: 'center', ...sans(52, '#fff', 800), background: RED, padding: '14px 0'}}>¿y tu súper?</div>
    </AbsoluteFill>
  </Brand>
);
