// FRAUDE: CÓMO RECONOCER UN MENSAJE FALSO DEL BANCO — T12 de la semana de pruebas (30 nov 2026)
// Variables a probar: apertura = mensaje falso en pantalla ya empezado (el SMS ya se está escribiendo en el cuadro 0) ·
// texto = medio (señales marcadas, alertas, lista) · estructura = error común · fondo = interfaz de alerta roja ·
// ~28 s · voz 5. Todo dibujado en Remotion; banco y enlace inventados (sin marcas reales, sin fotos).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/fraude-mensaje/words.json';
import {Brand, Captions, FONT, FPS, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const FRAUDE_TOTAL = blocks[blocks.length - 1].e + 0.3;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['FALSO', 'ENLACE', 'TOKEN', 'PRISA', 'NADA', 'OFICIAL', 'TARJETA', 'CONTRASEÑA', 'CUENTA', 'ERROR'];

const BG = '#0A0C12';
const RED = '#FF3B30';
const GREEN = '#34D399';
const BUB = '#1F2430';
const TXT = '#E8ECF4';
const LINK = '#6CB6FF';
const APP = {accent: '#FF6B5E', accentDeep: '#FF3B30', logo: false};
const MONO = '"DejaVu Sans Mono", ui-monospace, Menlo, monospace';
const sans = (size: number, color = TXT, weight = 700): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, lineHeight: 1.12});

/* ---------- cronograma ---------- */
const S1_A = T(6); // error: enlace
const S2_A = T(20) - 0.12; // página falsa
const S3_A = T(37) - 0.12; // acceso
const S4_A = T(46) - 0.1; // señales
const S5_A = T(61) - 0.1; // lista correcta
const S6_A = T(78) - 0.1; // cierre en bucle
const TAP = T(13) + 0.1;

const LINES = ['AVISO URGENTE:', 'cargo no reconocido', 'por $8,450.', 'Cancélalo en 10 min', 'con tu NIP aquí:'];
const URL = 'banco-aviso.example/cancelar';
const FULL = LINES.join('\n') + '\n' + URL;
const INIT = 22; // caracteres ya escritos en el cuadro 0
const typedAt = (t: number) => {
  if (t >= S6_A) return INIT;
  return Math.min(FULL.length, INIT + Math.floor(Math.max(0, t - 0.15) * 20));
};
const vis = (t: number, a: number, b: number) => cl((t - a) / 0.16) * cl((b - t) / 0.14);

/* ---------- mensaje ---------- */
const BUB_LEFT = 90;
const BUB_TOP = 470;
const LH = 66;
const Message: React.FC<{f: number; marks?: boolean}> = ({f, marks = false}) => {
  const t = f / FPS;
  const n = typedAt(t);
  const text = FULL.slice(0, n);
  const lines = text.split('\n');
  const caret = Math.floor(t * 2.6) % 2 === 0 && n < FULL.length;
  const tapK = prog(t, TAP, TAP + 0.5);
  const showTap = t >= TAP && t < TAP + 0.6;
  const linkOn = t >= S1_A && t < S2_A;
  const mk = (a: number) => spr(f, a, 9, 240, 0.6);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      <div style={{position: 'absolute', left: 90, top: 372, ...sans(30, 'rgba(232,236,244,0.55)', 600), letterSpacing: '0.1em'}}>BANCO-AVISO · SMS</div>
      <div style={{position: 'absolute', left: BUB_LEFT, top: BUB_TOP, width: 860, borderRadius: 44, borderTopLeftRadius: 12, background: BUB, padding: '36px 44px 44px', boxShadow: '0 0 0 2px rgba(255,59,48,0.35), 0 30px 70px rgba(0,0,0,0.6)'}}>
        {Array.from({length: 6}).map((_, i) => {
          const ln = lines[i];
          const isLink = i === 5;
          return (
            <div key={i} style={{height: LH, fontFamily: isLink ? MONO : FONT, fontWeight: isLink ? 700 : 600, fontSize: isLink ? 38 : 46, color: isLink ? LINK : TXT, textDecoration: isLink ? 'underline' : 'none', whiteSpace: 'pre', display: 'flex', alignItems: 'center', background: isLink && linkOn && ln ? 'rgba(108,182,255,0.18)' : 'transparent', borderRadius: 10}}>
              {ln ?? ''}
              {i === lines.length - 1 && caret ? '▌' : ''}
            </div>
          );
        })}
      </div>
      {showTap && (
        <div style={{position: 'absolute', left: 620, top: BUB_TOP + 36 + 5 * LH + 20, width: 140, height: 140, borderRadius: 70, border: `8px solid ${RED}`, transform: `translate(-50%, -50%) scale(${lerp(0.4, 1.8, tapK)})`, opacity: 1 - tapK}} />
      )}
      {marks && (
        <>
          {[0, 3].map((li) => (
            <div key={li} style={{position: 'absolute', left: BUB_LEFT + 24, top: BUB_TOP + 30 + li * LH, width: 520, height: LH + 6, border: `6px solid ${RED}`, borderRadius: 16, opacity: cl(mk(T(50) - 0.1) * 2), transform: `scale(${lerp(1.15, 1, mk(T(50) - 0.1))})`}} />
          ))}
          <div style={{position: 'absolute', left: BUB_LEFT + 24, top: BUB_TOP + 30 + 5 * LH, width: 790, height: LH + 6, border: `6px solid ${RED}`, borderRadius: 16, opacity: cl(mk(T(52) - 0.1) * 2), transform: `scale(${lerp(1.15, 1, mk(T(52) - 0.1))})`}} />
          <div style={{position: 'absolute', left: BUB_LEFT + 24, top: BUB_TOP + 30 + 4 * LH, width: 560, height: LH + 6, border: `6px solid ${RED}`, borderRadius: 16, opacity: cl(mk(T(54) - 0.1) * 2), transform: `scale(${lerp(1.15, 1, mk(T(54) - 0.1))})`}} />
          {[
            {a: T(50) - 0.1, y: BUB_TOP + 30 + 1.5 * LH, txt: '1 · PRISA'},
            {a: T(54) - 0.1, y: BUB_TOP + 30 + 4 * LH - 4, txt: '3 · PIDE DATOS'},
            {a: T(52) - 0.1, y: BUB_TOP + 30 + 5 * LH + 84, txt: '2 · ENLACE'},
          ].map((c, i) => {
            const k = mk(c.a);
            return (
              <div key={i} style={{position: 'absolute', right: 130, top: c.y, transform: `scale(${lerp(0.4, 1, k)})`, opacity: cl(k * 2), transformOrigin: '100% 50%', ...sans(38, '#fff', 900), background: RED, borderRadius: 999, padding: '8px 28px', boxShadow: '0 10px 30px rgba(255,59,48,0.5)'}}>
                {c.txt}
              </div>
            );
          })}
        </>
      )}
    </div>
  );
};

/* ---------- página falsa ---------- */
const Phish: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const o = vis(t, S2_A, S3_A);
  if (o <= 0) return null;
  const k = spr(f, S2_A, 13, 180, 0.8);
  const dots = (a: number, len: number, str: string) => {
    const c = Math.floor(cl((t - a) / 0.5) * len);
    return str.slice(0, c);
  };
  const fields = [
    {label: 'USUARIO', at: T(31), val: dots(T(31), 9, 'brandon_r'), plain: true},
    {label: 'CONTRASEÑA', at: T(32), val: dots(T(32), 8, '••••••••'), plain: false},
    {label: 'CÓDIGO DEL TOKEN', at: T(34), val: dots(T(34), 6, '482 913'), plain: true},
  ];
  const stamp = spr(f, T(25), 8, 260, 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 90, top: 380, width: 900, transform: `translateY(${(1 - k) * 120}px)`}}>
        <div style={{background: '#F4F6FA', borderRadius: 36, padding: '30px 40px 44px', boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, borderBottom: '3px solid #D5DAE3', paddingBottom: 20}}>
            <div style={{width: 54, height: 54, borderRadius: 14, background: '#1B3A8A'}} />
            <div style={{...sans(36, '#1B3A8A', 800)}}>BANCO · ACCESO SEGURO</div>
          </div>
          <div style={{fontFamily: MONO, color: '#6A7385', fontSize: 28, marginTop: 14}}>banco-aviso.example/cancelar</div>
          {fields.map((fl, i) => {
            const on = t >= fl.at - 0.05 && t < fl.at + 1.0;
            return (
              <div key={i} style={{marginTop: 28}}>
                <div style={{...sans(26, '#6A7385', 700), letterSpacing: '0.1em'}}>{fl.label}</div>
                <div style={{marginTop: 8, height: 86, borderRadius: 16, border: `4px solid ${on ? RED : '#C9CFDA'}`, background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: '#10131A', boxShadow: on ? '0 0 30px rgba(255,59,48,0.4)' : 'none'}}>
                  {fl.val}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', right: -10, top: 80, transform: `rotate(-12deg) scale(${lerp(2.2, 1, stamp)})`, opacity: cl(stamp * 2), border: `9px solid ${RED}`, borderRadius: 18, padding: '8px 26px', color: RED, ...sans(60, RED, 900), background: 'rgba(244,246,250,0.92)'}}>PÁGINA FALSA</div>
      </div>
    </div>
  );
};

/* ---------- acceso de otra persona ---------- */
const Breach: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const o = vis(t, S3_A, S4_A);
  if (o <= 0) return null;
  const k = spr(f, S3_A, 11, 170, 0.8);
  const open = easeOut(prog(t, T(41), T(42) + 0.4));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 140, top: 430, width: 800, height: 640, borderRadius: 40, background: BUB, border: `4px solid rgba(255,59,48,0.5)`, transform: `scale(${lerp(0.85, 1, k)})`, boxShadow: '0 0 90px rgba(255,59,48,0.25)'}}>
        <svg width={800} height={420} viewBox="0 0 800 420" style={{position: 'absolute', left: 0, top: 30}}>
          <g transform={`translate(400,230)`}>
            <path d={`M-80,-20 L-80,-90 Q-80,-170 0,-170 Q80,-170 80,-90 L80,${-20 - open * 40}`} fill="none" stroke={TXT} strokeWidth="22" strokeLinecap="round" transform={`rotate(${open * -24},-80,-20)`} />
            <rect x="-130" y="-20" width="260" height="190" rx="28" fill={open > 0.3 ? RED : '#4B5568'} />
            <circle cx="0" cy="62" r="24" fill={BG} />
            <rect x="-8" y="62" width="16" height="56" rx="6" fill={BG} />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', ...sans(52, '#fff', 900), color: RED}}>ACCESO NO AUTORIZADO</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 545, textAlign: 'center', ...sans(34, 'rgba(232,236,244,0.65)', 600)}}>otra persona dentro de tu cuenta</div>
      </div>
    </div>
  );
};

/* ---------- lista correcta ---------- */
const Safe: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const o = vis(t, S5_A, S6_A);
  if (o <= 0) return null;
  const head = spr(f, S5_A, 12, 200, 0.7);
  const items = [
    {at: T(63) - 0.1, txt: 'NO TOQUES NADA', sub: 'ni el enlace ni el número del mensaje'},
    {at: T(66) - 0.1, txt: 'ENTRA A LA APP OFICIAL', sub: 'o escribe tú la dirección del banco'},
    {at: T(72) - 0.1, txt: 'LLAMA AL NÚMERO DE TU TARJETA', sub: 'el que está en el plástico'},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 70, right: 70, top: 330, textAlign: 'center', opacity: cl(head * 2), transform: `translateY(${(1 - head) * -40}px)`, ...sans(58, GREEN, 900), letterSpacing: '0.04em'}}>LO CORRECTO</div>
      {items.map((it, i) => {
        const k = spr(f, it.at, 11, 200, 0.7);
        return (
          <div key={i} style={{position: 'absolute', left: 90, width: 860, top: 460 + i * 250, height: 210, borderRadius: 32, background: 'rgba(52,211,153,0.12)', border: `4px solid ${GREEN}`, transform: `translateX(${(1 - k) * -700}px)`, opacity: cl(k * 2), display: 'flex', alignItems: 'center', gap: 30, padding: '0 36px'}}>
            <div style={{width: 96, height: 96, borderRadius: 48, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', ...sans(64, BG, 900), flexShrink: 0}}>✓</div>
            <div>
              <div style={{...sans(i === 2 ? 40 : 46, '#fff', 900), lineHeight: 1.1}}>{it.txt}</div>
              <div style={{...sans(30, 'rgba(232,236,244,0.7)', 600), marginTop: 8}}>{it.sub}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- marco de alerta ---------- */
const Alert: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const safe = t >= S5_A && t < S6_A;
  const col = safe ? GREEN : RED;
  const pulse = 0.35 + 0.35 * Math.abs(Math.sin(t * 5));
  const falso = spr(f, T(5), 10, 240, 0.6);
  const scan = (t * 420) % 1700;
  return (
    <>
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${safe ? 110 : 190}px ${safe ? 20 : 40}px ${col}`, opacity: safe ? 0.28 : pulse, pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: scan, height: 6, background: `linear-gradient(90deg, transparent, ${col}, transparent)`, opacity: 0.35}} />
      <div style={{position: 'absolute', left: 70, right: 70, top: 178, height: 112, borderRadius: 22, background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, ...sans(44, safe ? BG : '#fff', 900), letterSpacing: '0.06em', boxShadow: `0 0 50px ${col}`}}>
        <span style={{fontSize: 56}}>{safe ? '✓' : '⚠'}</span>
        {safe ? 'ASÍ TE PROTEGES' : 'ALERTA · MENSAJE FALSO'}
      </div>
      {t >= T(5) - 0.05 && t < S2_A && (
        <div style={{position: 'absolute', right: 70, top: 1010, transform: `rotate(-8deg) scale(${lerp(2.2, 1, falso)})`, opacity: cl(falso * 2), border: `9px solid ${RED}`, borderRadius: 18, padding: '6px 30px', ...sans(76, RED, 900), background: 'rgba(10,12,18,0.85)', letterSpacing: '0.04em'}}>FALSO</div>
      )}
    </>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < S6_A) return null;
  const k = spr(f, S6_A, 14, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 1010, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 30}px)`, textAlign: 'center', ...sans(40, BG, 900), background: '#FFD60A', borderRadius: 16, padding: '16px 20px'}}>
      ¿QUÉ MENSAJE FALSO RECIBISTE?
    </div>
  );
};
const Foot: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const follow = spr(f, S6_A + 0.3, 12, 200, 0.7);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(t / FRAUDE_TOTAL) * 100}%`, background: RED}} />
      {t > S6_A + 0.3 && (
        <div style={{position: 'absolute', right: 70, top: 1190, transform: `scale(${lerp(0.6, 1, follow)})`, opacity: cl(follow * 2), transformOrigin: '100% 50%', ...sans(30, BG, 800), background: '#fff', padding: '8px 26px', borderRadius: 999}}>＋ SÍGUEME</div>
      )}
      <div style={{position: 'absolute', left: 70, right: 200, top: 1532, fontFamily: FONT, fontWeight: 400, fontSize: 23, lineHeight: 1.3, color: 'rgba(255,255,255,0.6)'}}>
        Contenido educativo, no es recomendación de inversión. Mensaje y banco de ejemplo, inventados. No compartas NIP, contraseñas ni códigos: recomendación de CONDUSEF y SSC CDMX.
      </div>
    </>
  );
};

const Bg: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <AbsoluteFill style={{background: 'radial-gradient(900px 900px at 50% 30%, rgba(255,59,48,0.10), transparent 70%)'}} />
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 7px)'}} />
  </AbsoluteFill>
);

const Live: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const msgOp = t < S2_A ? 1 : t < S4_A ? 0 : t < S5_A ? 1 : t < S6_A ? 0 : 1;
  const shift = t >= S2_A && t < S4_A ? 0 : 0;
  return (
    <>
      <div style={{opacity: msgOp, transform: `translateY(${shift}px)`}}>
        <Message f={f} marks={t >= S4_A && t < S5_A} />
      </div>
      <Phish f={f} />
      <Breach f={f} />
      <Safe f={f} />
    </>
  );
};

export const FraudeMensajeMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={APP}>
    <AbsoluteFill style={{background: BG}}>
      <Bg />
      <Live />
      <Alert f={useCurrentFrame()} />
      <Ask />
      <Captions groups={groups} keys={KEYS} y={1290} />
      <Foot />
      {audio && <Audio src={staticFile('fraude-mensaje/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const FraudeMensajeCover: React.FC = () => (
  <Brand value={APP}>
    <AbsoluteFill style={{background: BG}}>
      <Bg />
      <AbsoluteFill style={{boxShadow: `inset 0 0 190px 40px ${RED}`, opacity: 0.55}} />
      <div style={{position: 'absolute', left: 70, right: 70, top: 200, height: 112, borderRadius: 22, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, ...sans(44, '#fff', 900), letterSpacing: '0.06em'}}>
        <span style={{fontSize: 56}}>⚠</span>ALERTA · MENSAJE FALSO
      </div>
      <div style={{position: 'absolute', left: 90, top: 420, width: 860, borderRadius: 44, borderTopLeftRadius: 12, background: BUB, padding: '36px 44px 44px', boxShadow: '0 0 0 2px rgba(255,59,48,0.35)'}}>
        {LINES.map((l, i) => (
          <div key={i} style={{height: LH, display: 'flex', alignItems: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 46, color: TXT}}>{l}</div>
        ))}
        <div style={{height: LH, display: 'flex', alignItems: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: LINK, textDecoration: 'underline'}}>{URL}</div>
      </div>
      <div style={{position: 'absolute', right: 70, top: 960, transform: 'rotate(-8deg)', border: `10px solid ${RED}`, borderRadius: 18, padding: '6px 34px', ...sans(110, RED, 900), background: 'rgba(10,12,18,0.85)'}}>FALSO</div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1180, textAlign: 'center', ...sans(76, '#fff', 900)}}>No toques el enlace</div>
    </AbsoluteFill>
  </Brand>
);
