// CETES EN MANGA — E4 del EXPERIMENTO CETES (7 dic 2026). Tres páginas de manga a color (Canva), 3 voces:
// narrador (voz 3), Hana (voz 5) y Ren (em_santa). Globos escritos, vuelta de página sola, cámara que entra a cada viñeta.
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/cetes-manga/words.json';
import guion from '../../scripts/pro/guiones/cetes-manga.json';
import {FONT, FPS, Frame, easeIO, lerp, cl, spr} from './pro';

const B = (data as any).blocks as {s: number; e: number}[];
const TXT = (guion as any).bloques as {t: string; voz: string}[];
export const CMAN_TOTAL = (data as any).total + 1.4;
const INK = '#14110A';
const PW = 1024;
const PH = 1536;
const WIN = {x: 70, y: 300, w: 830, h: 990};
const PANEL_ZOOM = 0.83;
const FULL_ZOOM = 0.64;

// viñetas: [página, y0, y1, bloque donde empieza]
const PANELS = [
  {pg: 0, y0: 10, y1: 487, b: 0},
  {pg: 0, y0: 510, y1: 988, b: 2},
  {pg: 0, y0: 1010, y1: 1525, b: 4},
  {pg: 1, y0: 10, y1: 487, b: 7},
  {pg: 1, y0: 510, y1: 988, b: 9},
  {pg: 1, y0: 1010, y1: 1525, b: 11},
  {pg: 2, y0: 10, y1: 487, b: 13},
  {pg: 2, y0: 510, y1: 988, b: 15},
  {pg: 2, y0: 1010, y1: 1525, b: 17},
];
const PAGE_START = [0, 3, 6]; // índice de viñeta que abre cada página

// globos: página, bloque que lo dice, centro, ancho de texto (caracteres por línea), tamaño de letra
const BUBBLES: {pg: number; b: number; cx: number; cy: number; maxc: number; fs: number; text?: string}[] = [
  {pg: 0, b: 1, cx: 530, cy: 140, maxc: 11, fs: 27},
  {pg: 0, b: 3, cx: 830, cy: 672, maxc: 12, fs: 28},
  {pg: 0, b: 4, cx: 535, cy: 1135, maxc: 11, fs: 27},
  {pg: 0, b: 5, cx: 432, cy: 1272, maxc: 6, fs: 22},
  {pg: 1, b: 8, cx: 530, cy: 135, maxc: 11, fs: 27},
  {pg: 1, b: 10, cx: 830, cy: 668, maxc: 12, fs: 28},
  {pg: 1, b: 12, cx: 525, cy: 1135, maxc: 12, fs: 25},
  {pg: 2, b: 14, cx: 530, cy: 140, maxc: 11, fs: 27},
  {pg: 2, b: 16, cx: 828, cy: 675, maxc: 12, fs: 30},
  {pg: 2, b: 17, cx: 437, cy: 1275, maxc: 6, fs: 20},
  {pg: 2, b: 18, cx: 535, cy: 1135, maxc: 11, fs: 26, text: '¿Tú ya conocías los Cetes?'},
];

const wrap = (t: string, maxc: number) => {
  const out: string[] = [];
  let cur = '';
  t.split(' ').forEach((w) => {
    if ((cur + ' ' + w).trim().length > maxc && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + ' ' + w).trim();
  });
  if (cur) out.push(cur);
  return out;
};

// cámara: lista de cuadros clave (tiempo, centro en la página, zoom)
const pc = (k: number) => ({cx: PW / 2, cy: Math.min(PH - WIN.h / 2 / PANEL_ZOOM - 20, Math.max(WIN.h / 2 / PANEL_ZOOM + 20, (PANELS[k].y0 + PANELS[k].y1) / 2))});
const startOf = (k: number) => Math.max(0, B[PANELS[k].b].s - 0.15);
const buildKeys = () => {
  const ks: {t: number; cx: number; cy: number; s: number}[] = [];
  ks.push({t: 0, ...pc(0), s: PANEL_ZOOM});
  for (let k = 1; k < PANELS.length; k++) {
    const T = startOf(k);
    if (PAGE_START.includes(k)) {
      ks.push({t: T - 1.25, ...pc(k - 1), s: PANEL_ZOOM});
      ks.push({t: T - 0.75, cx: PW / 2, cy: PH / 2, s: FULL_ZOOM});
      ks.push({t: T - 0.2, cx: PW / 2, cy: PH / 2, s: FULL_ZOOM});
      ks.push({t: T + 0.45, ...pc(k), s: PANEL_ZOOM});
    } else {
      ks.push({t: T - 0.15, ...pc(k - 1), s: PANEL_ZOOM});
      ks.push({t: T + 0.4, ...pc(k), s: PANEL_ZOOM});
    }
  }
  return ks;
};
const KEYS = buildKeys();
const cam = (t: number) => {
  if (t <= KEYS[0].t) return KEYS[0];
  for (let i = 1; i < KEYS.length; i++) {
    if (t <= KEYS[i].t) {
      const a = KEYS[i - 1];
      const b = KEYS[i];
      const m = easeIO(cl((t - a.t) / Math.max(0.01, b.t - a.t)));
      return {t, cx: lerp(a.cx, b.cx, m), cy: lerp(a.cy, b.cy, m), s: lerp(a.s, b.s, m)};
    }
  }
  return KEYS[KEYS.length - 1];
};

const Burst: React.FC<{b: (typeof BUBBLES)[number]; t: number; f: number}> = ({b, t, f}) => {
  const s0 = B[b.b].s;
  if (t < s0) return null;
  const a = spr(f, s0, 10, 220, 0.5);
  const lines = wrap(b.text ?? TXT[b.b].t, b.maxc);
  const lh = b.fs * 1.18;
  const top = b.cy - (lines.length * lh) / 2;
  return (
    <g transform={`translate(${b.cx} ${b.cy}) scale(${lerp(0.6, 1, a)}) translate(${-b.cx} ${-b.cy})`} opacity={cl(a * 2)}>
      {lines.map((l, i) => (
        <text key={i} x={b.cx} y={top + lh * (i + 0.8)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={b.fs} fill={INK}>{l}</text>
      ))}
    </g>
  );
};

const Page: React.FC<{k: number; f: number; t: number}> = ({k, f, t}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, background: '#fff'}}>
    <Img src={staticFile(`cetes-manga/p${k + 1}.png`)} style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH}} />
    <svg width={PW} height={PH} viewBox={`0 0 ${PW} ${PH}`} style={{position: 'absolute', left: 0, top: 0}}>
      {BUBBLES.filter((b) => b.pg === k).map((b) => (
        <Burst key={b.b} b={b} t={t} f={f} />
      ))}
    </svg>
    {PANELS.map((p, i) => {
      if (p.pg !== k) return null;
      const T = startOf(i);
      const m = i === 0 ? 1 : easeIO(cl((t - T) / 0.28));
      if (m >= 1) return null;
      return <div key={i} style={{position: 'absolute', left: 6, top: p.y0 - 4, width: PW - 12, height: p.y1 - p.y0 + 8, background: '#0B1026', opacity: 0.62 * (1 - m)}} />;
    })}
  </div>
);

export const CetesMangaMain: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const c = cam(t);
  // vuelta de página: la página k-1 se voltea cuando abre la página k
  const flip = (k: number) => {
    const T = startOf(PAGE_START[k]);
    return easeIO(cl((t - (T - 0.75)) / 0.55));
  };
  const narr = TXT.map((x, i) => ({x, i})).filter(({x}) => x.voz === '3');
  const cur = narr.find(({i}) => t >= B[i].s - 0.05 && t <= B[i].e + 0.14);
  const tail = t > B[B.length - 1].e - 0.2;
  const pill = spr(f, B[B.length - 1].e - 0.1, 12, 200, 0.55);
  return (
    <AbsoluteFill style={{background: '#0B1026'}}>
      <AbsoluteFill style={{background: 'radial-gradient(1200px 900px at 50% 28%, #3A1E66 0%, rgba(11,16,38,0) 70%)'}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,200,61,0.10) 3px, transparent 3.5px)', backgroundSize: '34px 34px'}} />
      <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, overflow: 'hidden', borderRadius: 22, border: `8px solid ${INK}`, background: '#FFF6DC', boxShadow: '0 30px 90px rgba(0,0,0,0.55)', perspective: 2600}}>
        <div style={{position: 'absolute', left: WIN.w / 2, top: WIN.h / 2, width: 0, height: 0, transform: `scale(${c.s}) translate(${-c.cx}px, ${-c.cy}px)`, transformOrigin: '0 0'}}>
          {[2, 1, 0].map((k) => {
            const T = k === 0 ? -1 : startOf(PAGE_START[k]) - 0.8;
            if (t < T) return null;
            const nxt = k < 2 ? flip(k + 1) : 0;
            if (nxt >= 1) return null;
            return (
              <div key={k} style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, zIndex: 10 - k, transformOrigin: '0% 50%', transform: `perspective(2600px) rotateY(${-92 * nxt}deg)`, filter: `brightness(${1 - 0.5 * nxt})`}}>
                <Page k={k} f={f} t={t} />
              </div>
            );
          })}
        </div>
      </div>

      {/* ---- diseño de carrusel (gancho para deslizar) ---- */}
      {(() => {
        const pg = t >= startOf(PAGE_START[2]) - 0.5 ? 2 : t >= startOf(PAGE_START[1]) - 0.5 ? 1 : 0;
        const nudge = Math.sin(t * 5) * 9;
        const nxt = (pg + 1) % 3;
        return (
          <>
            <div style={{position: 'absolute', left: 902 + nudge * 0.5, top: 420, width: 190, height: 520, overflow: 'hidden', borderRadius: '22px 0 0 22px', border: `7px solid ${INK}`, borderRight: 'none', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>
              <Img src={staticFile(`cetes-manga/p${nxt + 1}.png`)} style={{position: 'absolute', left: -10, top: -20, width: 760, height: 1140}} />
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(11,16,38,0) 40%, rgba(11,16,38,0.55) 100%)'}} />
            </div>
            <div style={{position: 'absolute', left: 868 + nudge, top: 640, width: 76, height: 76, borderRadius: 38, background: '#FFC83D', border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: INK, paddingBottom: 6, boxSizing: 'border-box'}}>›</div>
            <div style={{position: 'absolute', left: WIN.x + 16, top: WIN.y + 16, padding: '6px 20px', background: INK, borderRadius: 30, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: '#FFC83D'}}>{pg + 1}/3</div>
            <div style={{position: 'absolute', left: WIN.x, width: WIN.w, top: WIN.y + WIN.h - 34, display: 'flex', justifyContent: 'center', gap: 14}}>
              {[0, 1, 2].map((d) => (
                <div key={d} style={{width: d === pg ? 34 : 16, height: 16, borderRadius: 8, background: d === pg ? '#FFC83D' : 'rgba(255,255,255,0.75)', border: `3px solid ${INK}`}} />
              ))}
            </div>
          </>
        );
      })()}
      {cur && (
        <div style={{position: 'absolute', left: 70, top: 1304, width: 830, boxSizing: 'border-box', padding: '12px 22px', background: '#FFE27A', border: `6px solid ${INK}`, borderRadius: 10, fontFamily: FONT, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: INK, textAlign: 'center', boxShadow: '8px 8px 0 rgba(0,0,0,0.45)'}}>
          {TXT[cur.i].t}
        </div>
      )}
      {tail && (
        <div style={{position: 'absolute', left: 70, top: 1304, width: 830, textAlign: 'center', opacity: cl(pill * 1.5), transform: `scale(${lerp(0.7, 1, pill)})`}}>
          <span style={{display: 'inline-block', padding: '14px 40px', background: INK, border: '5px solid #FFC83D', borderRadius: 60, fontFamily: FONT, fontWeight: 800, fontSize: 38, color: '#FFC83D'}}>SÍGUEME PARA MÁS</span>
        </div>
      )}
      <Frame serie="GLOSARIO · CETES EN MANGA" total={CMAN_TOTAL} nota="Contenido educativo, no es recomendación de inversión. El valor puede subir o bajar; no es garantía. Fuente: guía «Aprende a Invertir», cetesdirecto (Tesorería de la Federación)." />
      <Audio src={staticFile('cetes-manga/voz_mix.wav')} />
    </AbsoluteFill>
  );
};

export const CetesMangaCover: React.FC = () => (
  <AbsoluteFill style={{background: '#0B1026'}}>
    <AbsoluteFill style={{background: 'radial-gradient(1200px 900px at 50% 28%, #3A1E66 0%, rgba(11,16,38,0) 70%)'}} />
    <div style={{position: 'absolute', left: 90, top: 330, width: 900, height: 640, overflow: 'hidden', borderRadius: 24, border: `8px solid ${INK}`}}>
      <Img src={staticFile('cetes-manga/p3.png')} style={{position: 'absolute', left: -20, top: -490, width: 940 * 1.0, height: 1410}} />
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1040, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 140, lineHeight: 1, color: '#FFC83D', textShadow: '0 8px 0 rgba(0,0,0,0.5)'}}>CETES</div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1210, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: '#fff'}}>en manga</div>
  </AbsoluteFill>
);
