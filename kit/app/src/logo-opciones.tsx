// Tres opciones de logo para «Bran | Finanzas» + mock de ubicación en un video vertical (zonas seguras de TikTok).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT} from './pro';

const NAVY = '#0A1330';
const GOLD = '#E8C468';
const CREAM = '#F5F3EE';

// 1) Sello: aro dorado + BF + flecha que sube
export const Logo1: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 120 120">
    <circle cx={60} cy={60} r={55} fill="none" stroke={GOLD} strokeWidth={4} />
    <circle cx={60} cy={60} r={47} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={0.6} />
    <text x={60} y={77} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={GOLD} letterSpacing={-2}>BF</text>
    <path d="M38,34 L60,18 L82,34" fill="none" stroke={GOLD} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
// 2) Insignia cuadrada: BF en negativo + línea de crecimiento
export const Logo2: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 120 120">
    <rect x={6} y={6} width={108} height={108} rx={26} fill={GOLD} />
    <text x={60} y={68} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={NAVY} letterSpacing={-3}>BF</text>
    <polyline points="22,98 44,86 62,92 98,64" fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={98} cy={64} r={6.5} fill={NAVY} />
  </svg>
);
// 3) Moneda con brote: símbolo que luego puede volverse mascota
export const Logo3: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 120 120">
    <circle cx={60} cy={70} r={44} fill={GOLD} />
    <circle cx={60} cy={70} r={36} fill="none" stroke={NAVY} strokeWidth={2.5} opacity={0.45} />
    <text x={60} y={84} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={NAVY} letterSpacing={-2}>BF</text>
    <path d="M60,26 C60,18 60,14 60,10" stroke={GOLD} strokeWidth={5} strokeLinecap="round" fill="none" />
    <path d="M60,20 C48,22 40,14 38,6 C50,4 58,10 60,20 Z" fill={GOLD} />
    <path d="M60,16 C72,18 80,10 82,2 C70,0 62,6 60,16 Z" fill={GOLD} />
  </svg>
);

const Lockup: React.FC<{Logo: React.FC<{s: number}>; s: number; size: number}> = ({Logo, s, size}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: s * 0.28}}>
    <Logo s={s} />
    <div style={{fontFamily: FONT, fontWeight: 700, fontSize: size, color: GOLD, letterSpacing: '0.01em', whiteSpace: 'nowrap'}}>Bran | Finanzas</div>
  </div>
);

export const LogoOpciones: React.FC = () => (
  <AbsoluteFill style={{background: NAVY, fontFamily: FONT}}>
    <div style={{position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center', color: CREAM, fontWeight: 800, fontSize: 50, whiteSpace: 'nowrap'}}>Bran | Finanzas · 3 opciones de logo</div>
    {[
      {L: Logo1, n: '1 · Sello', d: 'Clásico y serio: aro dorado, BF y una flecha que sube.'},
      {L: Logo2, n: '2 · Insignia', d: 'Moderno y legible chico: BF en negativo y línea de crecimiento.'},
      {L: Logo3, n: '3 · Moneda con brote', d: 'Símbolo listo para volverse mascota (ojos y gestos después).'},
    ].map((o, i) => (
      <div key={i} style={{position: 'absolute', left: 60, right: 60, top: 190 + i * 365, height: 330, borderRadius: 36, background: 'rgba(255,255,255,0.06)', border: '2px solid rgba(232,196,104,0.35)', display: 'flex', alignItems: 'center', padding: '0 44px', gap: 44}}>
        <o.L s={230} />
        <div>
          <div style={{color: GOLD, fontWeight: 800, fontSize: 48}}>{o.n}</div>
          <div style={{color: CREAM, fontWeight: 500, fontSize: 32, lineHeight: 1.25, marginTop: 8, width: 560}}>{o.d}</div>
          <div style={{marginTop: 22}}><Lockup Logo={o.L} s={64} size={36} /></div>
        </div>
      </div>
    ))}
  </AbsoluteFill>
);

// Ubicación: franja libre entre los subtítulos y el aviso legal, a la izquierda, lejos de los botones de TikTok.
export const LogoUbicacion: React.FC = () => (
  <AbsoluteFill style={{background: '#000', fontFamily: FONT}}>
    <Img src={staticFile('ubicacion-muestra.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920}} />
    {/* zonas de la interfaz de TikTok */}
    <div style={{position: 'absolute', right: 0, top: 940, width: 170, height: 700, border: '3px dashed rgba(255,80,80,0.9)', background: 'rgba(255,80,80,0.12)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1640, bottom: 0, border: '3px dashed rgba(255,80,80,0.9)', background: 'rgba(255,80,80,0.12)'}} />
    <div style={{position: 'absolute', left: 14, top: 1650, color: '#FF8080', fontWeight: 700, fontSize: 30}}>zona de TikTok (usuario y descripción)</div>
    <div style={{position: 'absolute', right: 8, top: 900, color: '#FF8080', fontWeight: 700, fontSize: 26, textAlign: 'right'}}>botones</div>
    {/* franja de la marca */}
    <div style={{position: 'absolute', left: 70, top: 1448, width: 640, height: 78, display: 'flex', alignItems: 'center', border: '3px solid #3DE8A0', borderRadius: 14, background: 'rgba(10,19,48,0.55)', paddingLeft: 14}}>
      <Lockup Logo={Logo2} s={56} size={34} />
    </div>
    <div style={{position: 'absolute', left: 70, top: 1400, color: '#3DE8A0', fontWeight: 700, fontSize: 28}}>franja libre de la marca</div>
  </AbsoluteFill>
);
