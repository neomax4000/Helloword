// PPR cierre de año — producto Actinver, Estándar Pro, voz ElevenLabs (José) — 2026-12-10
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/ppr-cierre/words.json';
import {ACTINVER, Backdrop, Brand, Captions, Card, Chip, FONT, FPS, Frame, Grain, Mask, P, Pop, Rise, Scene, Wd, buildGroups, cl, easeIO, easeOut, lerp, money, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const PPR_VOZ = blocks[blocks.length - 1].e + 0.35;
const LEGAL_S = 8;
export const PPR_TOTAL = PPR_VOZ + LEGAL_S;
const T = (i: number) => words[i].s;
const A = blocks.map((b, i) => (i === 0 ? 0 : b.s - 0.12));
const groups = buildGroups(words, blocks);
const KEYS = ['ISR', 'PLAN', 'RETIRO', 'DEDUCIR', 'DIEZ', 'TREINTA', 'VEINTICINCO', 'ACTINVER', 'FONDOS', 'SESENTA', 'CINCO', 'LIBRE', 'IMPORTANTE', 'DICIEMBRE', 'ESCRÍBEME'];
const OC = '#C9B97A';

const abs = (x: number, y: number, w?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w});
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 800, color = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});

/* ---------------- piezas ---------------- */
const Coin: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={110 * s} height={110 * s} viewBox="-55 -55 110 110" style={{filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.45))'}}>
    <circle r={50} fill="#E8C468" />
    <circle r={40} fill="none" stroke="#8A6D1E" strokeWidth={4} opacity={0.6} />
    <text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={48} fill="#6B5414">$</text>
  </svg>
);
const Tick: React.FC<{size?: number}> = ({size = 120}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120" style={{filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.4))'}}>
    <circle r={56} fill={P.mint} />
    <path d="M-26 2 L-8 22 L28 -18" stroke={P.ink} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Cross: React.FC<{size?: number}> = ({size = 120}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120" style={{filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.4))'}}>
    <circle r={56} fill={P.coral} />
    <path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke={P.white} strokeWidth={14} strokeLinecap="round" />
  </svg>
);
const Lock: React.FC<{open?: number; s?: number}> = ({open = 0, s = 1}) => (
  <svg width={120 * s} height={140 * s} viewBox="-60 -80 120 140">
    <path d={`M-30 -10 V-40 A30 30 0 0 1 30 -40 V${-10 - open * 26}`} stroke={OC} strokeWidth={12} fill="none" strokeLinecap="round" transform={`translate(0 ${-open * 18})`} />
    <rect x={-46} y={-14} width={92} height={74} rx={16} fill={OC} />
    <circle cx={0} cy={18} r={10} fill={P.ink} />
  </svg>
);

/* ---------------- S1: gancho ---------------- */
const S1: React.FC = () => (
  <Scene a={A[0]} b={A[1]} kind="none" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const stamp = spr(f, T(3) + 0.05, 9, 260, 0.7);
      const back = prog(t, T(6), T(9) + 0.3);
      const arc = spr(f, T(5), 14, 160, 0.7);
      return (
        <AbsoluteFill style={{transform: `scale(${lerp(1.06, 1, easeOut(lt / 0.6))})`}}>
          <div style={{...center(330), ...txt(64, 600, P.mute, 0.26)}}>ESTE AÑO PAGASTE</div>
          <div style={{...center(400), ...txt(360, 800, P.white, -0.05)}}>ISR</div>
          <div style={{...center(790), opacity: cl(stamp * 3), transform: `scale(${lerp(2.6, 1, stamp)}) rotate(-7deg)`}}>
            <div style={{...txt(70, 800, P.coral, 0.12), border: `8px solid ${P.coral}`, borderRadius: 20, padding: '8px 40px'}}>PAGADO 2026</div>
          </div>
          {/* monedas que regresan */}
          {[0, 1, 2, 3, 4].map((k) => {
            const p = cl(back * 1.4 - k * 0.12);
            const x = lerp(820, 140 + k * 70, easeIO(p));
            const y = lerp(560, 1010 - Math.sin(p * Math.PI) * 140, easeIO(p));
            return (
              <div key={k} style={{position: 'absolute', left: x, top: y, opacity: cl(p * 4) * cl(arc * 2), transform: `rotate(${p * 360}deg)`}}>
                <Coin s={0.85} />
              </div>
            );
          })}
          <Rise at={T(7) - 0.05} dy={60} style={{...abs(540, 1030), right: 70}}>
            <div style={{...txt(52, 800, P.mint, 0), textAlign: 'right'}}>↩ UNA PARTE</div>
            <div style={{...txt(52, 800, P.white, 0), textAlign: 'right', marginTop: 8}}>PUEDE VOLVER</div>
          </Rise>
        </AbsoluteFill>
      );
    }}
  </Scene>
);

/* ---------------- S2: el nombre ---------------- */
const S2: React.FC = () => (
  <Scene a={A[1]} b={A[2]} kind="up" out="left">
    {(lt, f) => {
      const ring = spr(f, T(16), 12, 180, 0.7);
      return (
        <>
          <Mask at={T(10)} size={50} color={P.mute} ls={0.16} style={abs(80, 330)}>LA CUENTA SE HACE CON UN</Mask>
          <Mask at={T(16) - 0.08} size={170} style={abs(80, 420)}>PLAN</Mask>
          <Mask at={T(17) - 0.08} size={170} style={abs(80, 600)}>PERSONAL</Mask>
          <Mask at={T(18) - 0.06} size={110} color={OC} style={abs(80, 790)}>PARA EL RETIRO</Mask>
          <div style={{position: 'absolute', left: 80, top: 1000, display: 'flex', gap: 24, alignItems: 'center', opacity: cl(ring * 2), transform: `scale(${lerp(0.6, 1, ring)})`, transformOrigin: 'left center'}}>
            <div style={{...txt(84, 800, P.ink, 0.04), background: OC, borderRadius: 28, padding: '10px 40px'}}>PPR</div>
            <Chip size={30}>ART. 151 · LISR</Chip>
          </div>
        </>
      );
    }}
  </Scene>
);

/* ---------------- S3–S5: la cuenta en vivo ---------------- */
const Row: React.FC<{at: number; op: string; label: string; val: number; vAt: number; vEnd: number; hl?: boolean}> = ({at, op, label, val, vAt, vEnd, hl}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = spr(f, at, 12, 200, 0.6);
  const n = easeOut(prog(t, vAt, vEnd));
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 0', borderBottom: '3px dashed rgba(10,15,31,0.16)', opacity: cl(p * 2), transform: `translateX(${(1 - p) * 60}px)`}}>
      <div>
        <div style={{...txt(30, 700, 'rgba(10,15,31,0.5)', 0.12)}}>{label}</div>
        <div style={{...txt(62, 800, P.ink, -0.01), marginTop: 6}}>{op}</div>
      </div>
      <div style={{...txt(70, 800, hl ? '#0E8F5E' : P.ink, -0.02), opacity: cl(n * 4)}}>{money(val * n)}</div>
    </div>
  );
};
const Cuenta: React.FC = () => (
  <Scene a={A[2]} b={A[5]} kind="zoom" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const big = spr(f, T(51) - 0.1, 10, 210, 0.6);
      const n = easeOut(prog(t, T(51), T(54)));
      const tope = spr(f, T(37), 12, 200, 0.6);
      const glow = 0.5 + 0.5 * Math.sin(f / 5);
      return (
        <>
          <Mask at={A[2] + 0.05} size={58} color={P.mute} ls={0.24} style={abs(80, 320)}>LA CUENTA, EN VIVO</Mask>
          <Card style={{...abs(80, 410, 920), padding: '10px 48px 14px'}}>
            <Row at={T(21)} op="$70,000 × 12" label="INGRESO AL AÑO" val={840000} vAt={T(26)} vEnd={T(30)} />
            {t > T(31) - 0.2 && <Row at={T(32)} op="× 10 %" label="LO QUE DEDUCES" val={84000} vAt={T(38)} vEnd={T(42)} />}
            {t > T(43) - 0.2 && <Row at={T(45)} op="× 30 % (tu tasa)" label="ISR QUE YA NO PAGAS" val={25200} vAt={T(51)} vEnd={T(54)} hl />}
          </Card>
          {t > T(37) && t < T(50) && (
            <div style={{...abs(80, 1000), opacity: cl(tope * 2), transform: `scale(${lerp(0.7, 1, tope)})`, transformOrigin: 'left center'}}>
              <Chip size={28}>TOPE 2026: 5 UMA = $213,973</Chip>
            </div>
          )}
          {t > T(51) - 0.2 && (
            <div style={{...center(1010), opacity: cl(big * 2), transform: `scale(${lerp(0.5, 1, big)})`}}>
              <div style={{...txt(150, 800, P.mint, -0.04), textShadow: `0 0 ${30 + glow * 30}px rgba(53,224,161,0.45)`}}>−{money(25200 * n)}</div>
            </div>
          )}
          {t > T(55) && (
            <Rise at={T(55)} dy={30} style={{...abs(80, 1185)}}>
              <Chip size={24}>EJEMPLO HIPOTÉTICO · TARIFA ISR 2026 (SAT)</Chip>
            </Rise>
          )}
        </>
      );
    }}
  </Scene>
);

/* ---------------- S6: Actinver ---------------- */
const S6: React.FC = () => (
  <Scene a={A[5]} b={A[6]} kind="left" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const needle = easeIO(prog(t, T(72), T(73) + 0.4));
      const amt = 500 + Math.round((0.5 + 0.5 * Math.sin((t - T(76)) * 3)) * 9500 / 500) * 500;
      const sl = spr(f, T(75), 12, 200, 0.6);
      const ang = lerp(-80, 20, needle) + Math.sin(f / 9) * 4;
      return (
        <>
          <Mask at={A[5] + 0.05} size={92} style={abs(80, 320)}>NO SE QUEDA</Mask>
          <Mask at={T(64) - 0.08} size={92} color={OC} style={abs(80, 418)}>QUIETO</Mask>
          <Rise at={T(68)} dy={100} style={abs(80, 560, 440)}>
            <div style={{height: 400, borderRadius: 44, background: 'rgba(255,255,255,0.09)', border: '3px solid rgba(255,255,255,0.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
              <svg width={300} height={180} viewBox="-150 -150 300 180">
                <path d="M-120 0 A120 120 0 0 1 120 0" stroke="rgba(255,255,255,0.18)" strokeWidth={26} fill="none" strokeLinecap="round" />
                <path d="M-120 0 A120 120 0 0 1 -60 -104" stroke={P.mint} strokeWidth={26} fill="none" strokeLinecap="round" />
                <path d="M-60 -104 A120 120 0 0 1 60 -104" stroke={OC} strokeWidth={26} fill="none" />
                <path d="M60 -104 A120 120 0 0 1 120 0" stroke={P.coral} strokeWidth={26} fill="none" strokeLinecap="round" />
                <g transform={`rotate(${ang})`}><path d="M-8 0 L0 -100 L8 0Z" fill={P.white} /></g>
                <circle r={14} fill={P.white} />
              </svg>
              <div style={{...txt(38, 800, P.white, 0.06)}}>FONDOS</div>
              <div style={{...txt(34, 700, OC, 0.06)}}>SEGÚN TU PERFIL</div>
            </div>
          </Rise>
          <div style={{...abs(560, 560, 440), opacity: cl(sl * 2), transform: `translateY(${(1 - sl) * 100}px)`}}>
            <div style={{height: 400, borderRadius: 44, background: 'rgba(255,255,255,0.09)', border: '3px solid rgba(255,255,255,0.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
              <div style={{...txt(34, 700, P.mute, 0.12)}}>TÚ DECIDES</div>
              <div style={{...txt(84, 800, P.white, -0.02)}}>{money(t > T(76) ? amt : 5000)}</div>
              <div style={{width: 320, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.18)', position: 'relative'}}>
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${((t > T(76) ? amt : 5000) / 10000) * 100}%`, borderRadius: 8, background: OC}} />
              </div>
              <div style={{...txt(30, 700, OC, 0.08)}}>CUÁNTO APORTAS</div>
            </div>
          </div>
          <Rise at={T(66)} dy={30} style={abs(80, 1010)}>
            <Chip size={30}>CON ACTINVER</Chip>
          </Rise>
          <Rise at={T(78)} dy={30} style={abs(80, 1100)}>
            <Chip size={24}>EL VALOR PUEDE SUBIR O BAJAR · NO ES GARANTÍA</Chip>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/* ---------------- S7: hasta los 65 ---------------- */
const S7: React.FC = () => (
  <Scene a={A[6]} b={A[7]} kind="up" out="left">
    {(lt, f) => {
      const t = f / FPS;
      const run = easeIO(prog(t, T(81), T(86) + 0.2));
      const open = easeIO(prog(t, T(88), T(90)));
      const ok = spr(f, T(90), 10, 220, 0.6);
      const bad = spr(f, T(99), 10, 220, 0.6);
      const X0 = 110;
      const X1 = 950;
      const lx = lerp(X0, X1 - 70, run);
      return (
        <>
          <Mask at={A[6] + 0.05} size={50} color={P.mute} ls={0.16} style={abs(80, 330)}>DÉJALO CRECER HASTA LOS</Mask>
          <Mask at={T(84) - 0.08} size={230} color={OC} ls={-0.04} style={abs(80, 390)}>65</Mask>
          {/* línea de tiempo */}
          <div style={{position: 'absolute', left: X0, width: X1 - X0, top: 720, height: 22, borderRadius: 11, background: 'rgba(255,255,255,0.18)'}} />
          <div style={{position: 'absolute', left: X0, width: (lx - X0) + 30, top: 720, height: 22, borderRadius: 11, background: bad > 0.05 ? `linear-gradient(90deg, ${P.coral}, ${P.coral})` : `linear-gradient(90deg, #B3A369, ${OC})`}} />
          <div style={{...abs(X0 - 10, 770), ...txt(36, 700, P.mute, 0.1)}}>HOY</div>
          <div style={{...abs(X1 - 170, 770), ...txt(36, 700, P.white, 0.1)}}>65 AÑOS</div>
          <div style={{position: 'absolute', left: lx - 30, top: 580}}>
            <Lock open={open} s={1} />
          </div>
          {/* después de los 65 */}
          <div style={{...abs(80, 880, 920), display: 'flex', alignItems: 'center', gap: 28, opacity: cl(ok * 2), transform: `translateX(${(1 - ok) * 80}px)`}}>
            <Tick size={110} />
            <div>
              <div style={{...txt(58, 800, P.mint, 0)}}>LIBRE DE ISR</div>
              <div style={{...txt(28, 600, P.mute, 0.04), marginTop: 6}}>PAGO ÚNICO HASTA 90 UMA ≈ $3.85 MILLONES</div>
            </div>
          </div>
          {/* antes */}
          <div style={{...abs(80, 1060, 920), display: 'flex', alignItems: 'center', gap: 28, opacity: cl(bad * 2), transform: `translateX(${(1 - bad) * 80}px)`}}>
            <Cross size={110} />
            <div>
              <div style={{...txt(58, 800, P.coral, 0)}}>ANTES: SÍ PAGA</div>
              <div style={{...txt(28, 600, P.mute, 0.04), marginTop: 6}}>SE SUMA A TUS INGRESOS DEL AÑO</div>
            </div>
          </div>
        </>
      );
    }}
  </Scene>
);

/* ---------------- S8: la fecha ---------------- */
const S8: React.FC = () => (
  <Scene a={A[7]} b={A[8]} kind="zoom" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const fill = prog(t, T(112), T(118));
      const ring = spr(f, T(118), 9, 220, 0.6);
      const stamp = spr(f, T(122) + 0.1, 9, 260, 0.7);
      const pulse = 1 + 0.05 * Math.sin(f / 4);
      const off = 1; // 1 dic 2026 es martes (semana empieza en lunes)
      return (
        <>
          <Mask at={A[7] + 0.05} size={88} color={OC} style={abs(80, 320)}>LO MÁS IMPORTANTE</Mask>
          <Card style={{...abs(80, 450, 920), padding: '30px 34px 34px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <div style={{...txt(60, 800, P.ink, 0)}}>DICIEMBRE</div>
              <div style={{...txt(40, 700, 'rgba(10,15,31,0.45)', 0)}}>2026</div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10, marginTop: 18}}>
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, k) => <div key={'h' + k} style={{...txt(28, 700, 'rgba(10,15,31,0.4)', 0), textAlign: 'center'}}>{d}</div>)}
              {Array.from({length: off}, (_, k) => <div key={'e' + k} />)}
              {Array.from({length: 31}, (_, k) => {
                const d = k + 1;
                const last = d === 31;
                const gone = d <= Math.round(fill * 30);
                return (
                  <div key={d} style={{height: 84, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', background: last ? (ring > 0.05 ? '#B3A369' : 'rgba(10,15,31,0.06)') : gone ? 'rgba(10,15,31,0.1)' : 'rgba(10,15,31,0.04)', transform: last ? `scale(${lerp(1, 1.18, ring) * (ring > 0.5 ? pulse : 1)})` : 'none'}}>
                    <span style={{...txt(38, 800, last ? (ring > 0.05 ? P.ink : P.ink) : gone ? 'rgba(10,15,31,0.3)' : P.ink, 0)}}>{d}</span>
                    {gone && !last && <div style={{position: 'absolute', left: 14, right: 14, top: '50%', height: 4, background: 'rgba(10,15,31,0.3)', transform: 'rotate(-30deg)'}} />}
                  </div>
                );
              })}
            </div>
          </Card>
          <div style={{...center(1100), opacity: cl(stamp * 3), transform: `scale(${lerp(2.4, 1, stamp)}) rotate(-5deg)`}}>
            <div style={{...txt(54, 800, P.white, 0.04), background: P.coral, padding: '12px 36px', borderRadius: 22, boxShadow: '0 24px 50px rgba(0,0,0,0.5)'}}>ÚLTIMO DÍA PARA APORTAR</div>
          </div>
        </>
      );
    }}
  </Scene>
);

/* ---------------- S9: cierre + QR del simulador ---------------- */
const SIM = 'rococo-raindrop-9e44d2.netlify.app';
const QrCard: React.FC<{size: number; label?: boolean}> = ({size, label = true}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
    <div style={{background: P.paper, borderRadius: 30, padding: 14, boxShadow: '0 24px 50px rgba(0,0,0,0.45)'}}>
      <Img src={staticFile('ppr-cierre/qr-simulador.png')} style={{width: size, height: size, display: 'block'}} />
    </div>
    {label && (
      <div>
        <div style={{...txt(30, 700, P.mute, 0.14)}}>ESCANÉALO Y</div>
        <div style={{...txt(64, 800, P.white, -0.01), marginTop: 6}}>SIMULA</div>
        <div style={{...txt(64, 800, OC, -0.01)}}>TU PPR</div>
        <div style={{...txt(24, 600, P.mute, 0.02), marginTop: 12}}>{SIM}</div>
      </div>
    )}
  </div>
);
const S9: React.FC = () => (
  <Scene a={A[8]} b={PPR_VOZ + 0.2} kind="up" out="none">
    {(lt, f) => {
      const qr = spr(f, T(125) - 0.1, 11, 200, 0.6);
      const q = spr(f, T(127), 10, 200, 0.6);
      return (
        <>
          <Rise at={A[8] + 0.05} dy={140} style={abs(80, 345, 920)}>
            <Card style={{padding: '36px 50px', borderRadius: 50}}>
              <div style={{...txt(30, 700, 'rgba(10,15,31,0.5)', 0.14)}}>MENSAJE A TU BANQUERO</div>
              <div style={{...txt(92, 800, P.ink, -0.02), marginTop: 14}}>Escríbeme</div>
              <div style={{...txt(50, 500, 'rgba(10,15,31,0.66)', 0), marginTop: 8}}>y hacemos tu cuenta</div>
            </Card>
          </Rise>
          <div style={{...abs(80, 700), opacity: cl(qr * 2), transform: `scale(${lerp(0.7, 1, qr)})`, transformOrigin: 'left center'}}>
            <QrCard size={300} />
          </div>
          <div style={{...abs(80, 1100), opacity: cl(q * 2), transform: `translateY(${(1 - q) * 40}px)`}}>
            <div style={{...txt(44, 800, P.white, 0), background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.25)', borderRadius: 30, padding: '18px 34px'}}>¿Cuánto aportarías antes del 31? 👇</div>
          </div>
        </>
      );
    }}
  </Scene>
);

const LEGAL =
  'El contenido es únicamente informativo, no constituye recomendación, consejo o sugerencia personalizada de algún producto y/o servicio que le sugieran la toma de decisiones de inversión, para lo que se necesita previamente verificar la congruencia entre el perfil del cliente y el perfil del producto financiero. Rendimientos pasados no garantizan rendimientos futuros. El valor de las acciones de Fondos de Inversión conlleva un riesgo de mercado incluyendo una posible minusvalía del capital invertido. Los fondos de inversión no están garantizados por Grupo Financiero Actinver S.A. de C.V, o por alguna entidad integrante del Grupo Financiero Actinver, ni por ninguna entidad gubernamental, ni por el IPAB y pueden tener minusvalías del capital invertido. Todos los Fondos de Actinver cuentan con Prospecto de Información al Público Inversionista y Documentos con Información Clave, los cuales se encuentran a su disposición en www.actinver.com/fondos.';
const FISCAL =
  'Simulador ilustrativo: los rendimientos que muestra son supuestos, no están garantizados y pueden variar. Beneficio fiscal sujeto a los requisitos y límites de la Ley del ISR (arts. 151, fracción V, y 93). Ejemplo hipotético: ingreso anual gravable de $840,000 sin otras deducciones, tarifa anual ISR 2026 (SAT, Anexo 8 RMF 2026); UMA 2026 de INEGI. Retirar antes de los 65 años (salvo invalidez o incapacidad) causa ISR. Consulta tu situación con tu asesor fiscal.';
const End: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const a = PPR_VOZ + 0.05;
  if (t < a) return null;
  const p = easeIO((t - a) / 0.35);
  return (
    <AbsoluteFill style={{opacity: p, background: 'linear-gradient(170deg,#041E42,#020A1A)'}}>
      <div style={{position: 'absolute', left: 80, top: 250}}>
        <Img src={staticFile('logo_blanco.png')} style={{height: 70}} />
      </div>
      <div style={{...abs(80, 360)}}>
        <QrCard size={250} />
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 680, ...txt(36, 600, OC, 0), whiteSpace: 'normal', lineHeight: 1.25}}>
        Consulta términos y condiciones de los productos en actinver.com
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 800, fontFamily: FONT, fontWeight: 600, fontSize: 25, lineHeight: 1.34, color: P.white, textAlign: 'justify'}}>{FISCAL}</div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1075, fontFamily: FONT, fontWeight: 400, fontSize: 24, lineHeight: 1.34, color: 'rgba(255,255,255,0.84)', textAlign: 'justify'}}>{LEGAL}</div>
    </AbsoluteFill>
  );
};

const MOOD_AT = [
  {at: 0, mood: 'actinver'},
  {at: A[2], mood: 'steel'},
  {at: A[5], mood: 'actinver'},
  {at: A[6], mood: 'steel'},
  {at: A[7], mood: 'actinver'},
];

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = spr(f, A[7] + 0.6, 12, 200, 0.6);
  if (t < A[7] + 0.6 || t > PPR_VOZ) return null;
  return (
    <div style={{position: 'absolute', right: 70, top: 166, transform: `translateX(${(1 - p) * 200}px)`, opacity: cl(p * 2)}}>
      <Chip bg={P.white} color={P.ink} size={26}>＋ SÍGUEME</Chip>
    </div>
  );
};

const NOTA = 'Contenido informativo, no es recomendación de inversión. Ejemplo hipotético; beneficio sujeto a la LISR. El valor puede subir o bajar; no es garantía.';

export const PprCierreMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <S1 />
      <S2 />
      <Cuenta />
      <S6 />
      <S7 />
      <S8 />
      <S9 />
      <Grain />
      <Frame serie="DATO ACTINVER" total={PPR_TOTAL} nota={NOTA} />
      <Cta />
      <Captions groups={groups} keys={KEYS} />
      <End />
      {audio && <Audio src={staticFile('ppr-cierre/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const PprCierreCover: React.FC = () => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <div style={{...center(340), ...txt(66, 600, P.mute, 0.24)}}>PAGA MENOS ISR</div>
      <div style={{...center(430), ...txt(210, 800, P.mint, -0.04)}}>$25,200</div>
      <div style={{...center(680), ...txt(62, 700, P.white, 0.02)}}>con tu Plan Personal</div>
      <div style={{...center(760), ...txt(62, 700, P.white, 0.02)}}>para el Retiro</div>
      <div style={{...center(900)}}>
        <div style={{...txt(64, 800, P.white, 0.04), background: P.coral, padding: '14px 44px', borderRadius: 22, transform: 'rotate(-4deg)'}}>ANTES DEL 31 DE DICIEMBRE</div>
      </div>
      <div style={{...center(1080), ...txt(34, 600, P.mute, 0.06)}}>EJEMPLO CON INGRESO DE $70,000 AL MES</div>
      <Frame serie="DATO ACTINVER" total={1} nota="" />
      <Grain />
    </AbsoluteFill>
  </Brand>
);
