// Portada de carrusel IG/FB (4:5) con la marca "Bran | Finanzas": propuesta de mejora sobre la portada de Muse.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from './pro';

const NAVY = '#0A1330';
const GOLD = '#E8C468';
const CREAM = '#F5F3EE';

export const Seal: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 120 120">
    <circle cx={60} cy={60} r={55} fill="none" stroke={GOLD} strokeWidth={4} />
    <circle cx={60} cy={60} r={47} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={0.6} />
    <text x={60} y={75} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={GOLD} letterSpacing={-2}>BF</text>
    <path d="M38,34 L60,18 L82,34" fill="none" stroke={GOLD} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const BuffettFrasesPortada: React.FC = () => (
  <AbsoluteFill style={{background: NAVY, fontFamily: FONT}}>
    <AbsoluteFill style={{background: 'radial-gradient(900px 800px at 50% 35%, rgba(232,196,104,0.16), transparent 70%)'}} />
    <div style={{position: 'absolute', left: 40, top: -120, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 900, lineHeight: 1, color: GOLD, opacity: 0.10}}>“</div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 110, display: 'flex', alignItems: 'center', gap: 22}}>
      <Seal size={92} />
      <div style={{fontWeight: 700, fontSize: 38, color: GOLD, letterSpacing: '0.02em'}}>Bran | Finanzas</div>
    </div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 340, whiteSpace: 'nowrap', color: CREAM, fontWeight: 800, fontSize: 150, lineHeight: 0.98, letterSpacing: '-0.03em'}}>LAS FRASES</div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 520, whiteSpace: 'nowrap', color: GOLD, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: '-0.02em'}}>DE WARREN BUFFETT</div>
    <div style={{position: 'absolute', left: 90, top: 680, width: 150, height: 8, background: GOLD, borderRadius: 8}} />
    <div style={{position: 'absolute', left: 90, right: 90, top: 740, color: CREAM, fontWeight: 600, fontSize: 54, lineHeight: 1.2}}>Para pensar tu dinero en <span style={{color: GOLD}}>años</span>, no en días.</div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 940, color: 'rgba(245,243,238,0.7)', fontWeight: 500, fontSize: 36}}>El Oráculo de Omaha · 1930 – 2026</div>
    <div style={{position: 'absolute', left: 90, top: 1060, background: GOLD, color: '#1A1200', fontWeight: 800, fontSize: 44, borderRadius: 60, padding: '18px 52px'}}>Desliza →</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', color: 'rgba(245,243,238,0.55)', fontWeight: 500, fontSize: 26}}>Contenido educativo, no es recomendación de inversión.</div>
  </AbsoluteFill>
);
