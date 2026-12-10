// VAC · TODO EN UN VIDEO (10 dic 2026) — 12 capítulos autónomos + 10 minis de glosario.
// Cada pieza se renderiza en vertical (9:16, TikTok) o en horizontal (16:9, el video largo de YouTube).
// Línea institucional Actinver, sin marca personal (decisión de Brandon). Sin escudos ni gráficas que suben.
// Datos: repo (vac.tsx, vac2.tsx, vacad.tsx), Notion (VAC por validar) y mínimo de $100,000 que dio Brandon.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import SPECS from './vac-todo-specs.json';
import {WORDS} from './vac-todo-words';
import {FONT, FPS, Grain, Wd, buildGroups, cl, easeIO, lerp, spr} from './pro';

const NAVY = '#041E42';
const CREAM = '#F5F3EE';
const OCRE = '#C9B97A';
const OCRE_D = '#B3A369';
const MUTE = 'rgba(245,243,238,0.62)';

export const LEGAL =
  'VAC, Vida Ahorro Creciente, es un seguro de vida con ahorro vinculado a fondos de inversión, emitido por Zurich en alianza con Actinver. Contenido informativo; no constituye recomendación ni oferta. Coberturas, exclusiones, requisitos, comisiones y costos sujetos a las condiciones generales y a tu póliza. El ahorro invertido en fondos está sujeto a riesgo de mercado y puede subir o bajar; no es garantía. El tratamiento fiscal depende de los requisitos de la Ley del ISR vigente. Consulta términos y condiciones de los productos en actinver.com.';
const NOTA_CORTA = 'Seguro de vida con ahorro de Actinver en alianza con Zurich. El ahorro en fondos puede subir o bajar; no es garantía. Sujeto a condiciones de la póliza. Consulta términos y condiciones en actinver.com.';

type Esc = any;
type Spec = {tipo: 'cap' | 'glo'; n: number; titulo: string; pregunta: string; esc?: (Esc | null)[]; def?: string; nota?: string};
const S = SPECS as Record<string, Spec>;
export const VAC_IDS = Object.keys(S);
const END = 3.6; // tarjeta final de cada corte vertical (pregunta escrita + contacto)
const TAIL = 0.45;

/* ---------- disposición según orientación ---------- */
type L = {o: 'v' | 'h'; W: number; H: number; x: number; w: number; y: number; h: number; k: number; capY: number; capW: number; capX: number; capSize: number};
const LV: L = {o: 'v', W: 1080, H: 1920, x: 0, w: 690, y: 0, h: 760, k: 1, capY: 1290, capX: 70, capW: 830, capSize: 70};
const LH: L = {o: 'h', W: 1920, H: 1080, x: 130, w: 1660, y: 170, h: 600, k: 0.86, capY: 812, capX: 160, capW: 1600, capSize: 58};
const LCtx = createContext<L>(LV);
const useL = () => useContext(LCtx);

const T = (size: number, weight = 700, color = CREAM, ls = 0): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.08});
const card: React.CSSProperties = {background: 'rgba(4,30,66,0.82)', border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 16, boxSizing: 'border-box'};
const abs = (x: number, y: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', left: x, top: y, ...extra});

/* ---------- fondo ---------- */
const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  const l = useL();
  const dx = Math.sin(f / 140) * 40;
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, #06204A 0%, ${NAVY} 38%, #020A1A 100%)`}}>
      <AbsoluteFill style={{background: `radial-gradient(${l.o === 'v' ? '900px 900px' : '1100px 800px'} at ${l.o === 'v' ? 85 : 82}% ${l.o === 'v' ? 18 : 10}%, rgba(179,163,105,0.16), transparent 70%)`, transform: `translateX(${dx}px)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(1200px 1000px at 10% 95%, rgba(44,90,168,0.22), transparent 70%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 62%, rgba(0,0,0,0.45) 100%)'}} />
    </AbsoluteFill>
  );
};

/* ---------- marco: serie, logo, progreso, nota ---------- */
const Marco: React.FC<{serie: string; total: number; nota: string}> = ({serie, total, nota}) => {
  const f = useCurrentFrame();
  const l = useL();
  const t = f / FPS;
  const v = l.o === 'v';
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, height: v ? 10 : 6, width: `${cl(t / total) * 100}%`, background: `linear-gradient(90deg, ${OCRE_D}, ${OCRE})`}} />
      <div style={abs(v ? 70 : l.x, v ? 250 : 56, {right: v ? 180 : l.x, display: 'flex', justifyContent: 'space-between', alignItems: 'center'})}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, ...T(v ? 28 : 24, 700, MUTE, 0.2)}}>
          <span style={{width: 2, height: v ? 34 : 28, background: 'rgba(255,255,255,0.6)'}} />
          {serie}
        </div>
        <Img src={staticFile('logo_blanco.png')} style={{height: v ? 44 : 40}} />
      </div>
      <div style={abs(v ? 70 : l.x, v ? 1532 : 1004, {right: v ? 200 : l.x, ...T(v ? 22 : 17, 400, 'rgba(255,255,255,0.5)'), lineHeight: 1.3})}>{nota}</div>
    </>
  );
};

/* ---------- subtítulos (palabra activa en ocre) ---------- */
const KEYS = ['VAC', 'AHORRO', 'PROTECCIÓN', 'BENEFICIARIOS', 'RESCATE', 'DESCANSO', 'SESENTA', 'ZURICH', 'ACTINVER', 'FAMILIA', 'MERCADO', 'PÓLIZA', 'PLAN'];
const Subs: React.FC<{words: Wd[]; blocks: {s: number; e: number}[]}> = ({words, blocks}) => {
  const f = useCurrentFrame();
  const l = useL();
  const t = f / FPS;
  const groups = React.useMemo(() => buildGroups(words, blocks, l.o === 'v' ? 15 : 26, l.o === 'v' ? 3 : 5), [words, blocks, l.o]);
  const g = groups.find((x) => t >= x.a && t < x.b);
  if (!g) return null;
  const pin = spr(f, g.a, 14, 240, 0.5);
  const clean = (s: string) => s.replace(/[.,:;]/g, '').toUpperCase();
  return (
    <div style={{position: 'absolute', left: l.capX, width: l.capW, top: l.capY, display: 'flex', justifyContent: l.o === 'v' ? 'flex-start' : 'center', flexWrap: 'wrap', gap: '0 22px', opacity: cl(pin * 2), transform: `translateY(${(1 - pin) * 18}px)`}}>
      {g.ws.map((w, wi) => {
        const on = t >= w.s - 0.04;
        const nx = g.ws[wi + 1];
        const act = on && t < (nx ? nx.s - 0.04 : w.e + 0.3);
        const key = KEYS.includes(clean(w.w));
        return (
          <span key={w.i} style={{fontFamily: FONT, fontWeight: 700, fontSize: l.capSize, lineHeight: 1.14, color: act || (on && key) ? OCRE : CREAM, opacity: on ? 1 : 0.35, textShadow: '0 4px 18px rgba(0,0,0,0.65)', WebkitTextStroke: '2px rgba(2,10,26,0.85)', paintOrder: 'stroke fill'}}>
            {clean(w.w)}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- movimiento ---------- */
const Up: React.FC<{at: number; dy?: number; dx?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, dy = 40, dx = 0, style, children}) => {
  const f = useCurrentFrame();
  const p = spr(f, at, 16, 150, 0.7);
  return <div style={{...style, opacity: cl(p * 1.6), transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)`}}>{children}</div>;
};
const Win: React.FC<{a: number; b: number; children: (lt: number) => React.ReactNode}> = ({a, b, children}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < a - 0.001 || t >= b + 0.25) return null;
  const pin = easeIO((t - a) / 0.35);
  const pout = easeIO((t - b) / 0.25);
  return <AbsoluteFill style={{opacity: Math.min(pin, 1 - pout), transform: `translateY(${(1 - pin) * 24 - pout * 30}px)`}}>{children(t - a)}</AbsoluteFill>;
};
const Kicker: React.FC<{t: string; at: number}> = ({t, at}) => {
  const l = useL();
  return (
    <Up at={at} dy={14} style={abs(l.x, l.y, {display: 'flex', alignItems: 'center', gap: 18})}>
      <span style={{width: 2, height: 64 * l.k, background: 'rgba(255,255,255,0.55)'}} />
      <span style={T(32 * l.k, 600, OCRE, 0.18)}>{t}</span>
    </Up>
  );
};

/* ---------- escenas ---------- */
type SP = {e: Esc; a: number; bs: number[]}; // a = inicio, bs = inicios de los bloques que cubre
const Hook: React.FC<SP> = ({e, a}) => {
  const l = useL();
  const v = l.o === 'v';
  const size = v ? (e.big.length > 11 ? 112 : e.big.length > 7 ? 138 : 190) : e.big.length > 11 ? 160 : e.big.length > 7 ? 190 : 260;
  return (
    <>
      <Kicker t={e.k} at={a} />
      <div style={abs(l.x, l.y + (v ? 120 : 120), {width: l.w})}>
        <Up at={a + 0.08} dy={36}>
          <div style={{...T(size, 700, CREAM, -0.03), lineHeight: 0.98}}>{e.big}</div>
        </Up>
        {e.sub && (
          <Up at={a + 0.4} dy={24} style={{marginTop: 26}}>
            <div style={T(v ? 60 : 64 * l.k, 300, OCRE)}>{e.sub}</div>
          </Up>
        )}
      </div>
    </>
  );
};
const Title: React.FC<SP> = ({e, a}) => {
  const l = useL();
  const s = l.o === 'v' ? 104 : 110;
  return (
    <>
      <Kicker t={e.k} at={a} />
      <Up at={a + 0.1} style={abs(l.x, l.y + (l.o === 'v' ? 180 : 140), {width: l.w})}>
        <div style={T(s, 300, CREAM, -0.02)}>{e.light}</div>
        <div style={{...T(s, 700, OCRE, -0.02), marginTop: 8}}>{e.bold}</div>
      </Up>
    </>
  );
};
const Big: React.FC<SP> = ({e, a}) => {
  const l = useL();
  const v = l.o === 'v';
  const n = String(e.n);
  const size = n.length > 6 ? (v ? 150 : 230) : n.length > 3 ? (v ? 190 : 260) : v ? 280 : 320;
  return (
    <>
      <Kicker t={e.k} at={a} />
      <div style={abs(l.x - 6, l.y + (v ? 110 : 90), {width: v ? l.w : l.w * 0.8})}>
      <Up at={a + 0.08} dy={30}>
        <div style={{...T(size, 300, CREAM, -0.04), lineHeight: 1}}>{n}</div>
      </Up>
      <Up at={a + 0.35} dy={20} style={{marginTop: 30, marginLeft: 6}}>
        <div style={{width: 120, height: 3, background: OCRE, marginBottom: 22}} />
        <div style={T(v ? 44 : 50 * l.k, 400, CREAM)}>{e.label}</div>
      </Up>
      </div>
    </>
  );
};
const List: React.FC<SP> = ({e, a, bs}) => {
  const l = useL();
  const v = l.o === 'v';
  const items: [string, string][] = e.items;
  const at = (i: number) => (bs.length >= items.length ? bs[i] : a + 0.25 + i * 0.45);
  const gap = 26;
  const iw = v ? l.w : (l.w - gap * (items.length - 1)) / items.length;
  const ih = v ? (items.some((x) => x[1]) ? 170 : 120) : 370;
  return (
    <>
      <Kicker t={e.k} at={a} />
      {items.map(([t, s], i) => {
        const hi = e.hi === i;
        const x = v ? l.x : l.x + i * (iw + gap);
        const y = v ? l.y + 110 + i * (ih + gap) : l.y + 140;
        return (
          <Up key={i} at={at(i)} dy={v ? 0 : 30} dx={v ? 60 : 0} style={abs(x, y, {width: iw, height: ih, ...card, padding: v ? '26px 34px' : '36px 34px', display: 'flex', flexDirection: v ? 'row' : 'column', gap: v ? 30 : 18, alignItems: v ? 'center' : 'flex-start', borderColor: hi ? OCRE : 'rgba(255,255,255,0.2)', background: hi ? 'rgba(201,185,122,0.16)' : card.background})}>
            {e.num && <div style={{...T(v ? 84 : 90, 300, OCRE), minWidth: v ? 70 : 0}}>{i + 1}</div>}
            <div>
              <div style={T(v ? 40 : 44, 700, CREAM, 0.02)}>{t}</div>
              {s && <div style={{...T(v ? 30 : 30, 400, MUTE), marginTop: 10}}>{s}</div>}
            </div>
          </Up>
        );
      })}
    </>
  );
};
const Split: React.FC<SP> = ({e, a, bs}) => {
  const l = useL();
  const v = l.o === 'v';
  const at2 = bs.length > 1 ? bs[1] : a + 0.6;
  const cw = v ? l.w : (l.w - 40) / 2;
  const ch = v ? 270 : 380;
  const box = (d: [string, string], i: number) => {
    const dim = e.neg && i === 1;
    return (
      <Up key={i} at={i === 0 ? a + 0.2 : at2} dy={30} style={abs(v ? l.x : l.x + i * (cw + 40), v ? l.y + 110 + i * (ch + 30) : l.y + 140, {width: cw, height: ch, ...card, padding: '40px 44px', borderColor: i === 0 && !e.neg ? 'rgba(255,255,255,0.2)' : dim ? 'rgba(255,255,255,0.12)' : OCRE, opacity: dim ? 0.75 : 1})}>
        <div style={{width: 70, height: 3, background: dim ? MUTE : OCRE, marginBottom: 26}} />
        <div style={T(v ? 62 : 60, 700, dim ? MUTE : CREAM, 0.01)}>{d[0]}</div>
        <div style={{...T(v ? 42 : 42, 400, MUTE), marginTop: 16}}>{d[1]}</div>
      </Up>
    );
  };
  return (
    <>
      <Kicker t={e.k} at={a} />
      {box(e.a, 0)}
      {box(e.b, 1)}
    </>
  );
};
const Note: React.FC<SP> = ({e, a}) => {
  const l = useL();
  return (
    <>
      <Kicker t={e.k} at={a} />
      <Up at={a + 0.15} style={abs(l.x, l.y + 150, {width: l.o === 'v' ? l.w : l.w * 0.82, ...card, borderLeft: `8px solid ${OCRE}`, padding: '48px 52px'})}>
        <div style={T(l.o === 'v' ? 58 : 60, 500, CREAM)}>{e.t}</div>
      </Up>
    </>
  );
};
const Def: React.FC<SP> = ({e, a}) => {
  const l = useL();
  const v = l.o === 'v';
  return (
    <>
      <Kicker t={e.kk ?? 'GLOSARIO'} at={a} />
      <div style={abs(l.x, l.y + 120, {width: v ? l.w : l.w * 0.85})}>
        <Up at={a + 0.1}>
          <div style={T(e.term.length > 18 ? (v ? 58 : 82) : v ? 76 : 100, 700, OCRE, -0.01)}>{e.term}</div>
        </Up>
        <Up at={a + 0.45} style={{marginTop: 34, ...card, padding: '36px 40px'}}>
          <div style={T(v ? 42 : 50, 400, CREAM)}>{e.d}</div>
        </Up>
      </div>
    </>
  );
};
const Flow: React.FC<SP> = ({e, a, bs}) => {
  const l = useL();
  const f = useCurrentFrame();
  const v = l.o === 'v';
  const t = f / FPS;
  const b1 = bs[0];
  const b2 = bs[1] ?? a + 1.2;
  const top = {x: v ? l.x + l.w / 2 : l.x + l.w / 2, y: l.y + (v ? 150 : 110)};
  const bw = v ? 330 : 620;
  const by = l.y + (v ? 470 : 380);
  const lx = v ? l.x : l.x + 120;
  const rx = v ? l.x + l.w - bw : l.x + l.w - 120 - bw;
  const draw = (at: number) => easeIO((t - at - 0.1) / 0.5);
  const box = (x: number, at: number, t1: string, t2: string) => (
    <Up at={at + 0.4} dy={24} style={abs(x, by, {width: bw, ...card, padding: v ? '30px 30px' : '34px 40px', borderColor: OCRE})}>
      <div style={T(v ? 44 : 50, 700, CREAM)}>{t1}</div>
      <div style={{...T(v ? 32 : 36, 400, MUTE), marginTop: 10}}>{t2}</div>
    </Up>
  );
  return (
    <>
      <Kicker t={e.k} at={a} />
      <Up at={a + 0.1} style={abs(top.x - 260, top.y, {width: 520, ...card, padding: '26px 0', textAlign: 'center', background: OCRE, borderColor: OCRE})}>
        <div style={T(v ? 48 : 52, 700, NAVY, 0.08)}>TU APORTACIÓN</div>
      </Up>
      <svg width={l.W} height={l.H} style={{position: 'absolute', left: 0, top: 0}}>
        {[{x: lx + bw / 2, at: b1}, {x: rx + bw / 2, at: b2}].map((p, i) => {
          const y0 = top.y + 120;
          const d = `M ${top.x} ${y0} C ${top.x} ${y0 + 120}, ${p.x} ${by - 160}, ${p.x} ${by - 12}`;
          return <path key={i} d={d} stroke={OCRE} strokeWidth={4} fill="none" strokeDasharray="900" strokeDashoffset={900 * (1 - draw(p.at))} />;
        })}
      </svg>
      {box(lx, b1, 'PROTECCIÓN', 'suma asegurada para tu familia')}
      {box(rx, b2, 'AHORRO', 'se invierte en fondos de Actinver')}
    </>
  );
};
const Sum: React.FC<SP> = ({e, a, bs}) => {
  const l = useL();
  const v = l.o === 'v';
  const b2 = bs[1] ?? a + 1;
  const w = v ? l.w : 480;
  const row = (y: number, x: number, at: number, t1: string, t2: string, hi = false) => (
    <Up at={at} dy={26} style={abs(x, y, {width: w, ...card, padding: '30px 40px', borderColor: hi ? OCRE : 'rgba(255,255,255,0.2)', background: hi ? 'rgba(201,185,122,0.16)' : card.background})}>
      <div style={T(v ? 52 : 50, 700, hi ? OCRE : CREAM)}>{t1}</div>
      <div style={{...T(v ? 34 : 34, 400, MUTE), marginTop: 8}}>{t2}</div>
    </Up>
  );
  const op = (x: number, y: number, at: number, s: string) => (
    <Up at={at} dy={10} style={abs(x, y, T(l.o === 'v' ? 70 : 90, 300, OCRE))}>{s}</Up>
  );
  return v ? (
    <>
      <Kicker t={e.k} at={a} />
      {row(l.y + 130, l.x, a + 0.2, 'SUMA ASEGURADA', 'no depende del mercado')}
      {op(l.x + l.w / 2 - 24, l.y + 244, b2, '+')}
      {row(l.y + 330, l.x, b2 + 0.1, 'SALDO DEL AHORRO', 'puede variar')}
      {op(l.x + l.w / 2 - 24, l.y + 464, b2 + 0.7, '=')}
      {row(l.y + 550, l.x, b2 + 0.85, 'PARA TUS BENEFICIARIOS', 'las personas que tú elegiste', true)}
    </>
  ) : (
    <>
      <Kicker t={e.k} at={a} />
      {row(l.y + 170, l.x, a + 0.2, 'SUMA ASEGURADA', 'no depende del mercado')}
      {op(l.x + w + 28, l.y + 180, b2, '+')}
      {row(l.y + 170, l.x + w + 110, b2 + 0.1, 'SALDO DEL AHORRO', 'puede variar')}
      {op(l.x + 2 * w + 138, l.y + 180, b2 + 0.7, '=')}
      {row(l.y + 170, l.x + 2 * w + 220, b2 + 0.85, 'BENEFICIARIOS', 'las personas que elegiste', true)}
    </>
  );
};
const Time: React.FC<SP> = ({e, a, bs}) => {
  const l = useL();
  const f = useCurrentFrame();
  const t = f / FPS;
  const v = l.o === 'v';
  const marks: [string, string][] = e.marks;
  const at = (i: number) => (i === 0 ? a + 0.2 : i === 1 ? a + 0.7 : bs[1] ?? a + 1.6);
  const len = v ? 470 : l.w - 200;
  const p = easeIO((t - a - 0.1) / ((bs[1] ?? a + 1.6) - a));
  return (
    <>
      <Kicker t={e.k} at={a} />
      {v ? (
        <div style={abs(l.x + 30, l.y + 160, {width: 4, height: len * p, background: OCRE})} />
      ) : (
        <div style={abs(l.x + 60, l.y + 230, {height: 4, width: len * p, background: OCRE})} />
      )}
      {marks.map(([t1, t2], i) => {
        const pos = (i / (marks.length - 1)) * len;
        return (
          <Up key={i} at={at(i)} dy={20} style={abs(v ? l.x + 12 : l.x + 42 + pos - (i === marks.length - 1 ? 300 : 0), v ? l.y + 142 + pos : l.y + 212, {width: v ? l.w : 380})}>
            <div style={{display: 'flex', flexDirection: v ? 'row' : 'column', gap: v ? 40 : 30, alignItems: v ? 'center' : i === marks.length - 1 ? 'flex-end' : 'flex-start'}}>
              <div style={{width: 40, height: 40, borderRadius: 40, background: i === marks.length - 1 ? OCRE : NAVY, border: `4px solid ${OCRE}`, boxSizing: 'border-box'}} />
              <div style={{textAlign: !v && i === marks.length - 1 ? 'right' : 'left'}}>
                <div style={T(v ? 50 : 48, 700, i === marks.length - 1 ? OCRE : CREAM, 0.04)}>{t1}</div>
                <div style={{...T(v ? 36 : 36, 400, MUTE), marginTop: 8}}>{t2}</div>
              </div>
            </div>
          </Up>
        );
      })}
    </>
  );
};
const Pie: React.FC<SP> = ({e, a, bs}) => {
  const l = useL();
  const f = useCurrentFrame();
  const t = f / FPS;
  const v = l.o === 'v';
  const b2 = bs[1] ?? a + 1.2;
  const parts = [{n: 'Persona 1', p: 50, c: OCRE}, {n: 'Persona 2', p: 30, c: '#8FA6C8'}, {n: 'Persona 3', p: 20, c: CREAM}];
  const R = v ? 190 : 210;
  const cx = v ? l.x + l.w / 2 : l.x + 300;
  const cy = v ? l.y + 330 : l.y + 330;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <>
      <Kicker t={e.k} at={a} />
      <svg width={l.W} height={l.H} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={R} stroke="rgba(255,255,255,0.08)" strokeWidth={70} fill="none" />
        {parts.map((pt, i) => {
          const at = a + 0.3 + i * 0.5;
          const g = easeIO((t - at) / 0.5);
          const seg = (C * pt.p) / 100;
          const el = <circle key={i} cx={cx} cy={cy} r={R} stroke={pt.c} strokeWidth={70} fill="none" strokeDasharray={`${seg * g} ${C}`} strokeDashoffset={-acc} transform={`rotate(-90 ${cx} ${cy})`} />;
          acc += seg;
          return el;
        })}
      </svg>
      <Up at={b2} dy={10} style={abs(cx - 160, cy - 62, {width: 320, textAlign: 'center'})}>
        <div style={T(110, 700, CREAM, -0.02)}>100 %</div>
      </Up>
      {parts.map((pt, i) => (
        <Up key={i} at={a + 0.3 + i * 0.5} dx={30} dy={0} style={abs(v ? l.x + 160 : l.x + 700, v ? cy + R + 70 + i * 60 : l.y + 160 + i * 120, {display: 'flex', alignItems: 'center', gap: 18})}>
          <div style={{width: 30, height: 30, borderRadius: 30, background: pt.c}} />
          <div style={T(v ? 36 : 46, 600, CREAM)}>
            {pt.n} · {pt.p} %
          </div>
        </Up>
      ))}
    </>
  );
};
const Chat: React.FC<SP> = ({e, a}) => {
  const l = useL();
  const f = useCurrentFrame();
  const t = f / FPS;
  const v = l.o === 'v';
  const full: string = e.t;
  const n = Math.floor(cl((t - a - 0.4) / 2.2) * full.length);
  return (
    <>
      <Kicker t="PLATÍCALO" at={a} />
      <Up at={a + 0.1} style={abs(v ? l.x : l.x + 260, l.y + 130, {width: v ? l.w : 1000, ...card, borderRadius: 30, padding: '30px 34px', background: 'rgba(245,243,238,0.06)'})}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 26}}>
          <div style={{width: 64, height: 64, borderRadius: 64, background: '#8FA6C8'}} />
          <div style={T(36, 600, CREAM)}>Mi familia</div>
        </div>
        <div style={{marginLeft: 'auto', width: '86%', background: CREAM, borderRadius: '30px 30px 6px 30px', padding: '28px 32px', minHeight: 120}}>
          <div style={T(v ? 42 : 44, 500, NAVY)}>
            {full.slice(0, n)}
            {n < full.length && <span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span>}
          </div>
        </div>
      </Up>
    </>
  );
};
const Recap: React.FC<SP> = ({e, a}) => {
  const l = useL();
  const v = l.o === 'v';
  return (
    <>
      <Kicker t="EN RESUMEN" at={a} />
      <div style={abs(l.x, l.y + 120, {display: 'flex', flexDirection: v ? 'column' : 'row', gap: v ? 24 : 34, alignItems: 'flex-start'})}>
        {(e.items as string[]).map((s, i) => (
          <Up key={i} at={a + 0.15 + i * 0.35} dx={v ? 50 : 0} dy={v ? 0 : 30} style={{...card, padding: '24px 40px', borderColor: OCRE}}>
            <div style={T(v ? 58 : 64, 700, CREAM, 0.06)}>{s}</div>
          </Up>
        ))}
      </div>
      <Up at={a + 1.4} style={abs(l.x, v ? l.y + 560 : l.y + 360, {width: l.w})}>
        <div style={T(v ? 54 : 64, 300, CREAM)}>VAC · Vida Ahorro <b style={{fontWeight: 700, color: OCRE}}>Creciente</b></div>
        <div style={{...T(v ? 32 : 34, 400, MUTE), marginTop: 12}}>Actinver, en alianza con Zurich</div>
      </Up>
    </>
  );
};
const MAP: Record<string, React.FC<SP>> = {hook: Hook, title: Title, big: Big, list: List, split: Split, note: Note, def: Def, flow: Flow, sum: Sum, time: Time, pie: Pie, chat: Chat, recap: Recap};

/* ---------- tarjeta final del corte vertical: pregunta escrita + contacto ---------- */
const Cierre: React.FC<{a: number; pregunta: string}> = ({a, pregunta}) => {
  const l = useL();
  return (
    <Win a={a} b={1e9}>
      {() => (
        <>
          <Kicker t="TU TURNO" at={a} />
          <Up at={a + 0.1} style={abs(l.x, l.y + 120, {width: l.w})}>
            <div style={T(76, 700, CREAM, -0.01)}>{pregunta}</div>
          </Up>
          <Up at={a + 0.6} style={abs(l.x, l.y + 560, {...card, padding: '26px 36px', borderColor: OCRE, background: 'rgba(201,185,122,0.14)'})}>
            <div style={T(36, 600, CREAM)}>
              Escribe <b style={{color: OCRE}}>VAC</b> para recibir más información
            </div>
          </Up>
        </>
      )}
    </Win>
  );
};

/* ---------- una pieza (capítulo o glosario) ---------- */
const dur = (id: string) => {
  const b = WORDS[id].blocks;
  return b[b.length - 1].e + TAIL;
};
export const vacDur = (id: string, o: 'v' | 'h') => dur(id) + (o === 'v' ? END + (S[id].tipo === 'glo' ? 1.2 : 0) : 0);

const Cuerpo: React.FC<{id: string}> = ({id}) => {
  const sp = S[id];
  const blocks = WORDS[id].blocks;
  const A = blocks.map((b, i) => (i === 0 ? 0 : b.s - 0.12));
  const D = dur(id);
  if (sp.tipo === 'glo') {
    const term = sp.titulo;
    return (
      <>
        <Win a={0} b={A[1]}>{() => <Hook e={{k: 'EN UNA PALABRA', big: term.toUpperCase(), sub: ''}} a={0} bs={[0]} />}</Win>
        <Win a={A[1]} b={D}>
          {() => (
            <>
              <Def e={{term: term.toUpperCase(), d: sp.def, kk: 'QUÉ SIGNIFICA'}} a={A[1]} bs={[A[1]]} />
              <GloNota a={A[2]} t={sp.nota!} />
            </>
          )}
        </Win>
      </>
    );
  }
  const esc = sp.esc!;
  const scenes: {e: Esc; a: number; b: number; bs: number[]}[] = [];
  esc.forEach((e, i) => {
    if (!e) return;
    let j = i + 1;
    while (j < esc.length && esc[j] === null) j++;
    scenes.push({e, a: A[i], b: j < esc.length ? A[j] : D, bs: A.slice(i, j)});
  });
  return (
    <>
      {scenes.map((s, k) => {
        const C = MAP[s.e.s];
        return (
          <Win key={k} a={s.a} b={s.b}>
            {() => <C e={s.e} a={s.a} bs={s.bs} />}
          </Win>
        );
      })}
    </>
  );
};
const GloNota: React.FC<{a: number; t: string}> = ({a, t}) => {
  const l = useL();
  return (
    <Up at={a} style={abs(l.x, l.y + (l.o === 'v' ? 560 : 560), {...card, padding: '20px 30px', borderColor: OCRE, background: 'rgba(201,185,122,0.14)'})}>
      <div style={T(l.o === 'v' ? 38 : 36, 600, CREAM)}>{t}</div>
    </Up>
  );
};

export const VacPieza: React.FC<{id: string; o: 'v' | 'h'; audio?: boolean}> = ({id, o, audio = true}) => {
  const l = o === 'v' ? LV : LH;
  const sp = S[id];
  const total = vacDur(id, o);
  const serie = sp.tipo === 'glo' ? 'GLOSARIO VAC' : `VAC · CAPÍTULO ${sp.n} DE 12`;
  const w = WORDS[id];
  return (
    <LCtx.Provider value={l}>
      <AbsoluteFill style={{background: NAVY, overflow: 'hidden'}}>
        <Fondo />
        {o === 'v' ? (
          <div style={{position: 'absolute', left: 70, top: 330, width: 690, height: 800, transform: 'scale(1.2)', transformOrigin: '0 0'}}>
            <Cuerpo id={id} />
          </div>
        ) : (
          <Cuerpo id={id} />
        )}
        <Subs words={w.words as Wd[]} blocks={w.blocks} />
        {o === 'v' && (
          <div style={{position: 'absolute', left: 70, top: 330, width: 690, height: 800, transform: 'scale(1.2)', transformOrigin: '0 0'}}>
            <Cierre a={dur(id)} pregunta={sp.pregunta} />
          </div>
        )}
        <Marco serie={serie} total={total} nota={id === 'vac-todo-09' ? NOTA_CORTA + ' Exención sujeta a los requisitos del art. 93, fracc. XXI de la LISR.' : NOTA_CORTA} />
        <Grain />
        {audio && <Audio src={staticFile(`${id}/voz_mix.wav`)} />}
      </AbsoluteFill>
    </LCtx.Provider>
  );
};

/* ---------- portada ---------- */
export const VacPortada: React.FC<{id: string; o: 'v' | 'h'}> = ({id, o}) => {
  const l = o === 'v' ? LV : LH;
  const sp = S[id];
  const v = o === 'v';
  return (
    <LCtx.Provider value={l}>
      <AbsoluteFill style={{background: NAVY}}>
        <Fondo />
        <div style={v ? {position: 'absolute', left: 70, top: 330, width: 690, height: 800, transform: 'scale(1.2)', transformOrigin: '0 0'} : {position: 'absolute', inset: 0}}>
        <div style={abs(l.x, l.y, {display: 'flex', alignItems: 'center', gap: 18})}>
          <span style={{width: 2, height: 64, background: 'rgba(255,255,255,0.55)'}} />
          <span style={T(34, 600, OCRE, 0.18)}>{sp.tipo === 'glo' ? 'GLOSARIO VAC' : `VAC · CAPÍTULO ${sp.n}`}</span>
        </div>
        <div style={abs(l.x, l.y + (v ? 170 : 120), {width: v ? l.w : l.w * 0.9})}>
          <div style={{...T(sp.titulo.length > 16 ? (v ? 96 : 130) : v ? 120 : 160, 700, CREAM, -0.03), lineHeight: 1}}>{sp.titulo}</div>
          <div style={{width: 140, height: 4, background: OCRE, margin: '46px 0 30px'}} />
          <div style={T(v ? 50 : 50, 300, CREAM)}>VAC · Vida Ahorro <b style={{fontWeight: 700, color: OCRE}}>Creciente</b></div>
        </div>
        </div>
        <Marco serie={v ? 'VIDA AHORRO CRECIENTE' : 'ACTINVER · EN ALIANZA CON ZURICH'} total={1} nota="" />
        <Grain />
      </AbsoluteFill>
    </LCtx.Provider>
  );
};

/* ---------- piezas del video largo (horizontal) ---------- */
export const VacCard: React.FC<{n: number; titulo: string}> = ({n, titulo}) => {
  const f = useCurrentFrame();
  const p = easeIO(f / 12);
  const q = easeIO((f - 38) / 10);
  return (
    <LCtx.Provider value={LH}>
      <AbsoluteFill style={{background: NAVY}}>
        <Fondo />
        <div style={{position: 'absolute', left: 130, top: 360, opacity: Math.min(p, 1 - q), transform: `translateX(${(1 - p) * 40}px)`}}>
          <div style={T(36, 600, OCRE, 0.22)}>CAPÍTULO {n} DE 12</div>
          <div style={{width: lerp(0, 160, p), height: 4, background: OCRE, margin: '26px 0'}} />
          <div style={T(120, 700, CREAM, -0.02)}>{titulo}</div>
        </div>
        <Grain />
      </AbsoluteFill>
    </LCtx.Provider>
  );
};
export const VacIntro: React.FC = () => {
  const f = useCurrentFrame();
  const caps = VAC_IDS.filter((id) => S[id].tipo === 'cap');
  return (
    <LCtx.Provider value={LH}>
      <AbsoluteFill style={{background: NAVY}}>
        <Fondo />
        <Marco serie="ACTINVER · EN ALIANZA CON ZURICH" total={1} nota="" />
        <Up at={0.1} style={abs(130, 200)}>
          <div style={T(40, 600, OCRE, 0.22)}>TODO SOBRE EL</div>
          <div style={{...T(200, 700, CREAM, -0.03), lineHeight: 1}}>VAC</div>
          <div style={T(56, 300, CREAM)}>Vida Ahorro <b style={{fontWeight: 700, color: OCRE}}>Creciente</b></div>
        </Up>
        <div style={abs(1000, 210, {width: 800})}>
          {caps.map((id, i) => (
            <div key={id} style={{opacity: cl(spr(f, (10 + i * 4) / 30) * 1.5), display: 'flex', gap: 22, padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
              <span style={{...T(28, 600, OCRE), width: 46}}>{String(i + 1).padStart(2, '0')}</span>
              <span style={T(30, 400, CREAM)}>{S[id].titulo}</span>
            </div>
          ))}
        </div>
        <Grain />
      </AbsoluteFill>
    </LCtx.Provider>
  );
};
export const VacFinal: React.FC = () => (
  <LCtx.Provider value={LH}>
    <AbsoluteFill style={{background: NAVY}}>
      <Fondo />
      <Marco serie="VAC · VIDA AHORRO CRECIENTE" total={1} nota="" />
      <Up at={0.1} style={abs(130, 200, {width: 1100})}>
        <div style={T(40, 600, OCRE, 0.22)}>¿QUIERES VER TU CASO?</div>
        <div style={{...T(96, 700, CREAM, -0.02), marginTop: 20}}>
          Escribe <span style={{color: OCRE}}>VAC</span> para recibir más información
        </div>
      </Up>
      <div style={abs(130, 640, {width: 1660, ...T(21, 400, 'rgba(255,255,255,0.6)'), lineHeight: 1.45})}>{LEGAL}</div>
      <Grain />
    </AbsoluteFill>
  </LCtx.Provider>
);
export {Sequence};
