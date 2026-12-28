// TUTORIAL · APP ACTINVER — «Comprar o vender fondos en tres toques», REMASTER (28 dic 2026).
// Mismo guion y misma voz que tuto-fondos.tsx, pero sin capturas: las pantallas son ficticias, dibujadas en código
// (datos inventados y ocultos), con toques animados, dedo, transiciones de pantalla y hoja que sube.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/tuto-fondos/words.json';
import {ACTINVER, Backdrop, Brand, Captions, Card, Chip, FONT, FPS, Frame, Grain, Mask, P, Pop, Rise, Scene, Wd, buildGroups, cl, easeIO, easeOut, lerp, spr, useBrand} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const TF2_TOTAL = blocks[blocks.length - 1].e + 0.28;
const T = (i: number) => words[i].s;
const A = blocks.map((b, i) => (i === 0 ? 0 : b.s - 0.1));
const groups = buildGroups(words, blocks);
const KEYS = ['TRES', 'TOQUES', 'COMPRAR', 'VENDER', 'FONDOS', 'INVERSIONES', 'CONTRATO', 'HORARIO', 'HÁBIL', 'PLAZO', 'RIESGO', 'ESCRÍBEME'];
const LEGAL = 'El contenido es únicamente informativo, no constituye recomendación, consejo o sugerencia personalizada de algún producto y/o servicio que le sugieran la toma de decisiones de inversión, para lo que se necesita previamente verificar la congruencia entre el perfil del cliente y el perfil del producto financiero. Rendimientos pasados no garantizan rendimientos futuros. El valor de las acciones de Fondos de Inversión conlleva un riesgo de mercado incluyendo una posible minusvalía del capital invertido. Los fondos de inversión no están garantizados por Grupo Financiero Actinver S.A. de C.V, o por alguna entidad integrante del Grupo Financiero Actinver, ni por ninguna entidad gubernamental, ni por el IPAB y pueden tener minusvalías del capital invertido. Todos los Fondos de Actinver cuentan con Prospecto de Información al Público Inversionista y Documentos con Información Clave, los cuales se encuentran a su disposición en www.actinver.com/fondos.';

const abs = (x: number, y: number, w?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w});
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 800, color = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});

/* ================= PANTALLAS FICTICIAS (coordenadas lógicas 390 × 844) ================= */
const NAVY = '#0B2A5B';
const BLUE = '#2F6BED';
const SOFT = '#EAF1FE';
const INK = '#14213D';
const GREY = '#6B7280';
const u = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});
const f = (size: number, weight = 500, color = INK): React.CSSProperties => ({fontFamily: FONT, fontSize: size, fontWeight: weight, color, lineHeight: 1.2});

type IconName = 'cart' | 'doc' | 'down' | 'file' | 'info' | 'coins' | 'bank' | 'chart' | 'grid';
const Icon: React.FC<{n: IconName; s?: number; c?: string}> = ({n, s = 26, c = BLUE}) => {
  const p = {fill: 'none', stroke: c, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={s} height={s} viewBox="0 0 24 24">
      {n === 'cart' && (<><path {...p} d="M3 4h2l2.2 10.5h10.6L20 7H6.2" /><circle cx={9} cy={19} r={1.4} fill={c} /><circle cx={17} cy={19} r={1.4} fill={c} /></>)}
      {n === 'doc' && (<><rect {...p} x={6} y={3} width={12} height={16} rx={2} /><path {...p} d="M9 8h6M9 12h6" /><rect {...p} x={3} y={13} width={7} height={6} rx={1.5} /></>)}
      {n === 'down' && (<><path {...p} d="M12 3v12M7 10l5 5 5-5M5 20h14" /></>)}
      {n === 'file' && (<><rect {...p} x={5} y={3} width={14} height={18} rx={2} /><path {...p} d="M9 8h6M9 12h6M9 16h3" /></>)}
      {n === 'info' && (<><circle {...p} cx={12} cy={12} r={9} /><path {...p} d="M12 11v6" /><circle cx={12} cy={7.6} r={1.2} fill={c} /></>)}
      {n === 'coins' && (<><ellipse {...p} cx={12} cy={6} rx={7} ry={3} /><path {...p} d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></>)}
      {n === 'bank' && (<><path {...p} d="M3 9l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></>)}
      {n === 'chart' && (<><path {...p} d="M3 20h18M5 16l5-5 4 3 6-7" /></>)}
      {n === 'grid' && (<><rect {...p} x={4} y={4} width={6.5} height={6.5} rx={1.5} /><rect {...p} x={13.5} y={4} width={6.5} height={6.5} rx={1.5} /><rect {...p} x={4} y={13.5} width={6.5} height={6.5} rx={1.5} /><rect {...p} x={13.5} y={13.5} width={6.5} height={6.5} rx={1.5} /></>)}
    </svg>
  );
};
const Action: React.FC<{x: number; y: number; n: IconName; l: string; pressed?: number}> = ({x, y, n, l, pressed = 0}) => (
  <div style={{...u(x, y, 80), textAlign: 'center'}}>
    <div style={{width: 62, height: 62, margin: '0 auto', borderRadius: 31, background: SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.1 * pressed})`, boxShadow: pressed ? `0 0 0 ${4 * pressed}px rgba(47,107,237,0.25)` : 'none'}}>
      <Icon n={n} />
    </div>
    <div style={{...f(12.5, 500, '#374151'), marginTop: 7, whiteSpace: 'pre-line'}}>{l}</div>
  </div>
);
const StatusBar: React.FC<{dark?: boolean}> = ({dark}) => (
  <div style={{...u(0, 0, 390, 46), display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 30px 0', boxSizing: 'border-box'}}>
    <span style={f(15, 700, dark ? '#fff' : INK)}>9:41</span>
    <span style={{display: 'flex', gap: 6, alignItems: 'center'}}>
      {[5, 8, 11, 14].map((h, i) => <span key={i} style={{width: 3, height: h, borderRadius: 1, background: dark ? '#fff' : INK}} />)}
      <span style={{width: 24, height: 12, borderRadius: 3, border: `1.5px solid ${dark ? '#fff' : INK}`, marginLeft: 6, position: 'relative'}}>
        <span style={{position: 'absolute', left: 1.5, top: 1.5, width: 16, height: 6, borderRadius: 1, background: dark ? '#fff' : INK}} />
      </span>
    </span>
  </div>
);
const NavBar: React.FC<{inv: number}> = ({inv}) => {
  const items: [IconName, string][] = [['bank', 'Banco'], ['chart', 'Inversiones'], ['grid', 'Productos']];
  return (
    <div style={{...u(24, 758, 342, 62), borderRadius: 31, background: '#fff', boxShadow: '0 8px 26px rgba(15,23,42,0.16)'}}>
      <div style={{position: 'absolute', left: lerp(6, 117, inv), top: 6, width: 108, height: 50, borderRadius: 25, background: BLUE}} />
      {items.map(([n, l], i) => {
        const on = i === 0 ? 1 - inv : i === 1 ? inv : 0;
        const col = on > 0.5 ? '#fff' : '#4B5563';
        return (
          <div key={l} style={{position: 'absolute', left: 6 + i * 111, top: 6, width: 108, height: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1}}>
            <Icon n={n} s={20} c={col} />
            <span style={f(11.5, on > 0.5 ? 700 : 500, col)}>{l}</span>
          </div>
        );
      })}
    </div>
  );
};

/* 1 · Inicio de Inversiones (datos ficticios y ocultos) */
const ScreenInv: React.FC<{inv: number; press?: {comprar?: number; vertodo?: number}}> = ({inv, press = {}}) => (
  <div style={{...u(0, 0, 390, 844), background: '#F6F8FC'}}>
    <StatusBar />
    <div style={{...u(22, 56), ...f(14, 500, GREY)}}>Hola,</div>
    <div style={{...u(22, 74), ...f(22, 800)}}>Ana</div>
    <div style={{...u(326, 60, 42, 42), borderRadius: 21, background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', ...f(17, 700, '#fff')}}>A</div>
    <div style={{...u(16, 116, 358, 92), borderRadius: 20, background: `linear-gradient(120deg, ${NAVY}, #1E4FA8)`, padding: '16px 20px', boxSizing: 'border-box'}}>
      <div style={f(12.5, 500, 'rgba(255,255,255,0.75)')}>Tus inversiones</div>
      <div style={{...f(26, 800, '#fff'), letterSpacing: '0.06em', marginTop: 4}}>$ ••• •••.••</div>
      <div style={{...f(11.5, 500, 'rgba(255,255,255,0.6)'), marginTop: 2}}>Contrato ••••4821</div>
    </div>
    <div style={{...u(22, 228), ...f(17, 700)}}>¿Qué quieres hacer hoy?</div>
    <div style={{...u(292, 229), ...f(15, 700, BLUE), transform: `scale(${1 - 0.08 * (press.vertodo ?? 0)})`}}>Ver todo ›</div>
    <Action x={10} y={262} n="cart" l={'Comprar\nfondos'} pressed={press.comprar} />
    <Action x={100} y={262} n="doc" l={'Comprar\npagarés'} />
    <Action x={190} y={262} n="down" l="Transferir" />
    <Action x={280} y={262} n="file" l={'Estados\nde cuenta'} />
    <div style={{...u(16, 380, 358, 104), borderRadius: 18, background: `linear-gradient(120deg, #123A86, ${BLUE})`, padding: '16px 18px', boxSizing: 'border-box'}}>
      <div style={f(16, 800, '#fff')}>Invierte desde tu celular</div>
      <div style={{...f(12, 500, 'rgba(255,255,255,0.85)'), marginTop: 6, width: 230}}>Fondos, pagarés y más, cuando tú quieras.</div>
      <div style={{...f(13, 700, '#BFD3FF'), marginTop: 10}}>Conoce más ›</div>
      <svg width={84} height={70} viewBox="0 0 84 70" style={{position: 'absolute', right: 16, top: 18}}>
        {[18, 32, 48, 62].map((h, i) => <rect key={i} x={6 + i * 19} y={64 - h} width={13} height={h} rx={3} fill="rgba(255,255,255,0.35)" />)}
      </svg>
    </div>
    <div style={{...u(22, 506), ...f(16, 700)}}>Resumen de posiciones</div>
    {['Fondo de deuda', 'Fondo de renta variable', 'Pagaré'].map((n, i) => (
      <div key={n} style={{...u(16, 538 + i * 66, 358, 56), borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 14px', boxSizing: 'border-box', gap: 12}}>
        <div style={{width: 34, height: 34, borderRadius: 10, background: SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon n={i === 2 ? 'doc' : 'coins'} s={18} />
        </div>
        <div style={{flex: 1, ...f(13.5, 600)}}>{n}</div>
        <div style={f(13.5, 700, '#9CA3AF')}>$ ••••</div>
      </div>
    ))}
    <NavBar inv={inv} />
  </div>
);

/* 2 · Hoja «Ver todo» que sube sobre la pantalla anterior */
const SheetTodo: React.FC<{up: number; pressVender?: number}> = ({up, pressVender = 0}) => {
  const y = lerp(844, 214, up);
  return (
    <>
      <div style={{...u(0, 0, 390, 844), background: `rgba(15,23,42,${0.45 * up})`}} />
      <div style={{...u(0, y, 390, 640), background: '#fff', borderRadius: '26px 26px 0 0', boxShadow: '0 -10px 30px rgba(0,0,0,0.15)'}}>
        <div style={{...u(175, 8, 40, 5), borderRadius: 3, background: '#D1D5DB'}} />
        <div style={{...u(334, 18, 38, 38), borderRadius: 19, background: SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center', ...f(20, 500, BLUE)}}>×</div>
        <div style={{...u(163, 34, 64, 64), borderRadius: 32, background: SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon n="info" s={32} />
        </div>
        <div style={{...u(0, 112, 390), textAlign: 'center', ...f(19, 800)}}>¿Qué quieres hacer hoy?</div>
        <Action x={10} y={160} n="cart" l={'Comprar\nfondos'} />
        <Action x={100} y={160} n="doc" l={'Comprar\npagarés'} />
        <Action x={190} y={160} n="down" l="Transferir" />
        <Action x={280} y={160} n="file" l={'Estados\nde cuenta'} />
        <Action x={10} y={278} n="info" l={'Información\nde cuenta'} />
        <Action x={100} y={278} n="coins" l={'Vender\nfondos'} pressed={pressVender} />
      </div>
    </>
  );
};
export const SHEET_Y = 214;

/* 3 · Elegir contrato (datos ficticios) */
const ScreenContrato: React.FC<{sel: number; press?: number}> = ({sel, press = 0}) => (
  <div style={{...u(0, 0, 390, 844), background: '#F6F8FC'}}>
    <StatusBar />
    <div style={{...u(18, 56), ...f(26, 400, BLUE)}}>‹</div>
    <div style={{...u(0, 60, 390), textAlign: 'center', ...f(17, 700)}}>Comprar fondos</div>
    <div style={{...u(16, 104, 358, 112), borderRadius: 18, background: SOFT, padding: '16px 18px', boxSizing: 'border-box', textAlign: 'center'}}>
      <div style={f(15, 700)}>Tu solicitud será atendida de lunes a viernes, de 8:00 a 13:00 hrs.</div>
      <div style={{...f(12, 500, GREY), marginTop: 6}}>(hora de Ciudad de México, solo días hábiles)</div>
    </div>
    <div style={{...u(22, 236), ...f(16, 700)}}>Elige tu contrato</div>
    {[
      ['Mi ahorro', 'Contrato ••••4821'],
      ['Sin alias', 'Contrato Banco ••••1937'],
    ].map(([a, b], i) => {
      const on = i === 0 ? sel : 0;
      return (
        <div key={a} style={{...u(16, 266 + i * 104, 358, 92), borderRadius: 16, background: '#fff', boxShadow: '0 4px 14px rgba(15,23,42,0.08)', border: `2px solid ${on > 0.5 ? BLUE : 'transparent'}`, padding: '18px 20px 0 26px', boxSizing: 'border-box', overflow: 'hidden', transform: i === 0 ? `scale(${1 - 0.03 * press})` : 'none'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 7, background: NAVY}} />
          <div style={f(17, 800)}>{a}</div>
          <div style={{...f(14, 500, GREY), marginTop: 4}}>{b}</div>
          <div style={{position: 'absolute', right: 18, top: 32, width: 24, height: 24, borderRadius: 12, border: `2px solid ${on > 0.5 ? BLUE : '#CBD5E1'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 12, height: 12, borderRadius: 6, background: BLUE, transform: `scale(${on})`}} />
          </div>
        </div>
      );
    })}
    <div style={{...u(0, 488, 390), textAlign: 'center', ...f(22, 700, '#CBD5E1')}}>• • •</div>
    <div style={{...u(16, 520, 358, 80), borderRadius: 16, background: '#FFF7E6', padding: '14px 18px', boxSizing: 'border-box', ...f(13.5, 500, '#7C5A10'), textAlign: 'center'}}>
      Estás programando una solicitud de compra que será atendida en el siguiente horario hábil.
    </div>
    <div style={{...u(16, 748, 358, 54), borderRadius: 27, background: sel > 0.5 ? BLUE : '#C7D2FE', display: 'flex', alignItems: 'center', justifyContent: 'center', ...f(16, 700, '#fff')}}>Continuar</div>
  </div>
);

/* ================= Teléfono con resaltado, dedo y toque ================= */
type R = {x: number; y: number; w: number; h: number; r?: number};
const PH_W = 420;
const K = PH_W / 390;
const PH_H = Math.round(844 * K);
const PH_X = (1080 - PH_W) / 2;
const PH_Y = 345;
const Phone: React.FC<{spot?: R; a?: number; tapAt?: number; children: React.ReactNode; cam?: number}> = ({spot, a = 0, tapAt, children, cam = 0}) => {
  const fr = useCurrentFrame();
  const br = useBrand();
  const t = fr / FPS;
  const pulse = 0.5 + 0.5 * Math.sin(fr / 6);
  const tp = tapAt === undefined ? -1 : (t - tapAt) / 0.55;
  // dedo: llega 0.5 s antes del toque, baja en el toque y se va
  const fa = tapAt === undefined ? 0 : cl((t - (tapAt - 0.55)) / 0.4) * (1 - cl((t - tapAt - 0.5) / 0.3));
  const press = tapAt === undefined ? 0 : Math.max(0, 1 - Math.abs(t - tapAt) / 0.12);
  // cámara: acerca un poco hacia el punto resaltado
  const cx = spot ? (spot.x + spot.w / 2) * K : PH_W / 2;
  const cy = spot ? (spot.y + spot.h / 2) * K : PH_H / 2;
  const z = 1 + 0.06 * cam;
  return (
    <div style={{position: 'absolute', left: PH_X, top: PH_Y, width: PH_W, height: PH_H, transformOrigin: `${cx}px ${cy}px`, transform: `scale(${z})`}}>
      <div style={{position: 'absolute', left: -14, top: -14, width: PH_W + 28, height: PH_H + 28, borderRadius: 74, background: 'linear-gradient(150deg, #2A2F3A, #0C0F15)', boxShadow: '0 50px 90px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.12)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: PH_W, height: PH_H, borderRadius: 60, overflow: 'hidden', background: '#fff'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 390, height: 844, transform: `scale(${K})`, transformOrigin: '0 0'}}>{children}</div>
        <div style={{position: 'absolute', left: PH_W / 2 - 62, top: 12, width: 124, height: 34, borderRadius: 17, background: '#000'}} />
        {spot && a > 0 && (
          <>
            <div style={{position: 'absolute', left: spot.x * K, top: spot.y * K, width: spot.w * K, height: spot.h * K, borderRadius: (spot.r ?? 18) * K, boxShadow: `0 0 0 3000px rgba(4,30,66,${0.5 * a})`}} />
            <div style={{position: 'absolute', left: spot.x * K - 6, top: spot.y * K - 6, width: spot.w * K + 12, height: spot.h * K + 12, borderRadius: (spot.r ?? 18) * K + 6, border: `5px solid ${br.accent}`, opacity: a * (0.7 + 0.3 * pulse), boxShadow: `0 0 ${16 + 14 * pulse}px ${br.accent}`}} />
          </>
        )}
        {spot && tp > 0 && tp < 1 && (
          <div style={{position: 'absolute', left: cx - 55, top: cy - 55, width: 110, height: 110, borderRadius: 55, border: '7px solid #fff', transform: `scale(${0.3 + tp * 1.3})`, opacity: 1 - tp}} />
        )}
      </div>
      {spot && fa > 0 && (
        <svg width={120} height={140} viewBox="0 0 60 70" style={{position: 'absolute', left: cx - 34 + (1 - fa) * 90, top: cy - 6 + (1 - fa) * 90 + press * 6, opacity: fa, filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.45))'}}>
          <path d="M22 4c3 0 5 2 5 5v20l3-1c3-1 6 0 7 3l1 1 2-1c3-1 5 0 6 3l1 1c3-1 6 1 6 4v12c0 9-6 16-15 16h-6c-6 0-10-3-13-8L8 41c-2-3-1-6 2-7 2-1 5 0 6 2l1 2V9c0-3 2-5 5-5z" fill="#fff" stroke="#111827" strokeWidth={2.2} strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
};

/* ---- rects en coordenadas lógicas ---- */
const INV_TAB: R = {x: 129, y: 762, w: 116, h: 54, r: 27};
const INV_COMPRAR: R = {x: 12, y: 256, w: 84, h: 112, r: 18};
const INV_VERTODO: R = {x: 284, y: 222, w: 92, h: 32, r: 12};
const TODO_VENDER: R = {x: 102, y: SHEET_Y + 272, w: 84, h: 112, r: 18};
const CT_CARD: R = {x: 12, y: 262, w: 366, h: 100, r: 18};
const CT_HORARIO: R = {x: 12, y: 100, w: 366, h: 120, r: 20};
const CT_PIE: R = {x: 12, y: 516, w: 366, h: 88, r: 18};

const Tag: React.FC<{at: number; bg: string; color: string; children: React.ReactNode; x?: number; y?: number; rot?: number}> = ({at, bg, color, children, x = 70, y = 1140, rot = -4}) => (
  <Pop at={at} rot={rot} style={abs(x, y)}>
    <div style={{...txt(54, 800, color, 0.02), background: bg, padding: '8px 28px', borderRadius: 20, boxShadow: '0 14px 30px rgba(0,0,0,0.35)'}}>{children}</div>
  </Pop>
);

const S1: React.FC = () => (
  <Scene a={A[0]} b={A[1]} kind="none" out="up">
    {(lt, fr) => {
      const k = spr(fr, 0.1, 10, 220, 0.6);
      return (
        <AbsoluteFill style={{transform: `scale(${lerp(1.06, 1, easeOut(lt / 0.5))})`}}>
          <div style={{...center(315), ...txt(64, 600, P.mute, 0.2)}}>EN TU APP ACTINVER</div>
          <div style={{...center(395), ...txt(200, 800, P.white, -0.05), opacity: cl(k * 3), transform: `scale(${lerp(1.3, 1, k)})`}}>3 TOQUES</div>
          <Pop at={T(0)} rot={-4} style={abs(90, 650)}>
            <div style={{...txt(70, 800, P.ink, 0.02), background: '#3EE0A1', padding: '10px 32px', borderRadius: 24}}>COMPRAR</div>
          </Pop>
          <Pop at={T(2)} rot={4} style={abs(580, 650)}>
            <div style={{...txt(70, 800, P.white, 0.02), background: '#FF5A5F', padding: '10px 32px', borderRadius: 24}}>VENDER</div>
          </Pop>
          <Rise at={0.5} dy={160} style={{position: 'absolute', left: 0, right: 0, top: 830, height: 470, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: -PH_Y + 24, width: 1080}}>
              <Phone>
                <ScreenInv inv={1} />
              </Phone>
            </div>
          </Rise>
        </AbsoluteFill>
      );
    }}
  </Scene>
);

const S2: React.FC = () => (
  <Scene a={A[1]} b={A[2]} kind="up" out="none">
    {(lt, fr) => {
      const t = fr / FPS;
      const a = cl((t - (T(10) - 0.1)) / 0.3);
      const inv = easeIO((t - T(11)) / 0.3);
      return (
        <>
          <Phone spot={INV_TAB} a={a * (1 - cl((t - T(11) - 0.5) / 0.3))} tapAt={T(11)} cam={a * 0.6}>
            <ScreenInv inv={inv} />
          </Phone>
          <Tag at={T(7)} bg={P.white} color={P.ink}>1 · INVERSIONES</Tag>
        </>
      );
    }}
  </Scene>
);

const S3: React.FC = () => (
  <Scene a={A[2]} b={A[3]} kind="none" out="none">
    {(lt, fr) => {
      const t = fr / FPS;
      const a = cl((t - (T(15) - 0.1)) / 0.3);
      const pr = Math.max(0, 1 - Math.abs(t - T(16)) / 0.15);
      return (
        <>
          <Phone spot={INV_COMPRAR} a={a} tapAt={T(16)} cam={a * 0.7}>
            <ScreenInv inv={1} press={{comprar: pr}} />
          </Phone>
          <Tag at={T(14)} bg="#3EE0A1" color={P.ink}>2 · COMPRAR</Tag>
        </>
      );
    }}
  </Scene>
);

const S4: React.FC = () => (
  <Scene a={A[3]} b={A[4]} kind="none" out="up">
    {(lt, fr) => {
      const t = fr / FPS;
      const up = easeOut((t - (T(21) + 0.3)) / 0.45);
      const a1 = cl((t - (T(20) - 0.1)) / 0.3) * (1 - cl((t - T(21) - 0.2) / 0.2));
      const a2 = cl((t - (T(25) - 0.2)) / 0.3);
      const prT = Math.max(0, 1 - Math.abs(t - (T(21) + 0.15)) / 0.15);
      const prV = Math.max(0, 1 - Math.abs(t - (T(25) + 0.2)) / 0.15);
      const sheetSpot = t > T(21) + 0.5;
      return (
        <>
          <Phone spot={sheetSpot ? TODO_VENDER : INV_VERTODO} a={sheetSpot ? a2 : a1} tapAt={sheetSpot ? T(25) + 0.2 : T(21) + 0.15} cam={sheetSpot ? a2 * 0.7 : a1 * 0.6}>
            <ScreenInv inv={1} press={{vertodo: prT}} />
            <SheetTodo up={up} pressVender={prV} />
          </Phone>
          <Tag at={T(19)} bg="#FF5A5F" color={P.white} rot={4}>2 · VENDER</Tag>
        </>
      );
    }}
  </Scene>
);

const S5: React.FC = () => (
  <Scene a={A[4]} b={A[7]} kind="up" out="up">
    {(lt, fr) => {
      const t = fr / FPS;
      const sel = easeIO((t - (T(30) - 0.2)) / 0.25);
      const pr = Math.max(0, 1 - Math.abs(t - (T(30) - 0.2)) / 0.15);
      const sp = t < T(31) - 0.2 ? {r: CT_CARD, a: cl((t - (T(28) - 0.1)) / 0.3), tap: T(30) - 0.2} : t < T(48) - 0.2 ? {r: CT_HORARIO, a: cl((t - (T(31) - 0.2)) / 0.3), tap: undefined} : {r: CT_PIE, a: cl((t - (T(48) - 0.2)) / 0.3), tap: undefined};
      return (
        <>
          <Phone spot={sp.r} a={sp.a} tapAt={sp.tap} cam={sp.a * 0.5}>
            <ScreenContrato sel={sel} press={pr} />
          </Phone>
          <Tag at={T(27)} bg={P.white} color={P.ink}>3 · ELIGE TU CONTRATO</Tag>
          <Rise at={T(43)} dy={50} style={abs(90, 430, 900)}>
            <Card style={{padding: '18px 36px', boxShadow: '0 20px 40px rgba(0,0,0,0.35)'}}>
              <div style={{...txt(30, 600, 'rgba(10,15,31,0.55)', 0.08)}}>HORARIO · CIUDAD DE MÉXICO</div>
              <div style={{...txt(60, 800, P.ink, -0.02)}}>Lun a vie · 8:00 a 13:00</div>
            </Card>
          </Rise>
          <Rise at={T(58)} dy={50} style={abs(90, 880, 900)}>
            <Card style={{padding: '18px 36px', background: '#FFF3D6', boxShadow: '0 20px 40px rgba(0,0,0,0.35)'}}>
              <div style={{...txt(30, 600, 'rgba(10,15,31,0.55)', 0.08)}}>FUERA DE HORARIO</div>
              <div style={{...txt(50, 800, P.ink, -0.02)}}>Se atiende el siguiente día hábil</div>
            </Card>
          </Rise>
        </>
      );
    }}
  </Scene>
);

const S6: React.FC = () => {
  const its = [
    {l: 'PLAZO', s: 'Cuánto tiempo conviene dejarlo', at: 66},
    {l: 'RIESGO', s: 'El valor puede subir o bajar', at: 69},
  ];
  return (
    <Scene a={A[7]} b={A[8]} kind="left" out="up">
      {(lt, fr) => (
        <>
          <Mask at={A[7] + 0.05} size={130} color={useBrand().accent} style={center(320)}>ANTES</Mask>
          <Mask at={A[7] + 0.2} size={130} style={center(470)}>DE DECIDIR</Mask>
          {its.map((it, k) => {
            const p = spr(fr, T(it.at) - 0.1, 11, 200, 0.6);
            return (
              <div key={k} style={{...abs(90, 700 + k * 270, 820), height: 240, borderRadius: 40, background: 'rgba(255,255,255,0.1)', border: '3px solid rgba(255,255,255,0.3)', padding: '36px 50px', boxSizing: 'border-box', transform: `scale(${p})`, opacity: cl(p * 2)}}>
                <div style={{...txt(96, 800, P.white, -0.02)}}>{it.l}</div>
                <div style={{...txt(40, 500, P.mute, 0), marginTop: 10}}>{it.s}</div>
              </div>
            );
          })}
        </>
      )}
    </Scene>
  );
};

const S7: React.FC = () => (
  <Scene a={A[8]} b={TF2_TOTAL + 1} kind="up" out="none">
    {() => (
      <>
        <Mask at={A[8] + 0.05} size={170} color={useBrand().accent} style={center(310)}>ESCRÍBEME</Mask>
        <Rise at={T(75)} dy={40} style={center(540)}>
          <Chip bg={P.white} color={P.ink} size={32}>＋ SÍGUEME</Chip>
        </Rise>
        <Rise at={T(76)} dy={60} style={abs(70, 660, 830)}>
          <div style={{borderRadius: 30, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.25)', padding: '26px 32px'}}>
            <div style={{...txt(22, 400, 'rgba(255,255,255,0.78)', 0), whiteSpace: 'normal', lineHeight: 1.3}}>{LEGAL}</div>
          </div>
        </Rise>
      </>
    )}
  </Scene>
);

const MOOD_AT = [
  {at: 0, mood: 'actinver'},
  {at: A[4], mood: 'steel'},
  {at: A[7], mood: 'actinver'},
];
const PASOS = [
  {at: A[1], label: 'PASO 1 DE 3'},
  {at: A[2], label: 'PASO 2 DE 3'},
  {at: A[4], label: 'PASO 3 DE 3'},
  {at: A[7], label: ''},
];

export const TutoFondos2Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <S1 />
      <S2 />
      <S3 />
      <S4 />
      <S5 />
      <S6 />
      <S7 />
      <Grain />
      <Frame serie="TUTORIAL · APP ACTINVER" total={TF2_TOTAL} pasos={PASOS} marca={false} nota="Pantallas ilustrativas con datos ficticios; la app real puede verse distinta. Horario sujeto a cambios: confírmalo en tu app. Contenido educativo, no es recomendación de inversión." />
      <Captions groups={groups} keys={KEYS} y={1330} />
      {audio && <Audio src={staticFile('tuto-fondos/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const TutoFondos2Cover: React.FC = () => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <div style={{...center(310), ...txt(60, 600, P.mute, 0.2)}}>EN TU APP ACTINVER</div>
      <div style={{...center(385), ...txt(240, 800, P.white, -0.05)}}>3 TOQUES</div>
      <div style={{...abs(90, 680), ...txt(76, 800, P.ink, 0.02), background: '#3EE0A1', padding: '10px 36px', borderRadius: 24, transform: 'rotate(-4deg)'}}>COMPRAR</div>
      <div style={{...abs(580, 680), ...txt(76, 800, P.white, 0.02), background: '#FF5A5F', padding: '10px 36px', borderRadius: 24, transform: 'rotate(4deg)'}}>VENDER</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 870, height: 560, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -PH_Y + 20, width: 1080}}>
          <Phone>
            <ScreenInv inv={1} />
          </Phone>
        </div>
      </div>
      <Grain />
    </AbsoluteFill>
  </Brand>
);
