// NOTICIA N6 · MAÑANA A LAS 9:00 — semana de pruebas (2026-11-30)
// P (previa de 24 h): ISM Manufacturing PMI de noviembre, mar 1 dic 10:00 ET = 9:00 CDMX.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/manana-fabricas/words.json';
import {Captions, Chip, FONT, FPS, Frame, Grain, P, Pop, Rise, Scene, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const MANANA_TOTAL = blocks[blocks.length - 1].e + 0.28;
const T = (i: number) => words[i].s;
const A = blocks.map((b, i) => (i === 0 ? 0 : b.s - 0.1));
const groups = buildGroups(words, blocks);
const KEYS = ['MAÑANA', 'NUEVE', 'FÁBRICAS', 'CINCUENTA', 'CRECEN', 'FRENAN', 'MÉXICO', 'DÓLAR', 'PUNTO'];

const EMBER = '#1A0B0B';
const INK = '#2A1210';
const GREEN = '#2BD48A';
const RED = '#FF5A4F';
const abs = (x: number, y: number, w?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w});
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 800, color: string = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});

/** reloj de pared; hora fija en h:00 */
const Clock: React.FC<{size: number; hour: number; sweep?: number; accent?: string}> = ({size, hour, sweep = 1, accent = P.amber}) => {
  const r = size / 2;
  const hAng = ((hour % 12) / 12) * 360;
  const mAng = (1 - sweep) * 360; // minutero gira hasta llegar a las :00
  return (
    <div style={{width: size, height: size, borderRadius: r, background: P.paper, border: `${size * 0.045}px solid ${accent}`, position: 'relative', boxShadow: '0 40px 80px rgba(0,0,0,0.55)'}}>
      {Array.from({length: 12}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: r - 4, top: 8, width: 8, height: i % 3 === 0 ? size * 0.09 : size * 0.05, background: INK, borderRadius: 4, transformOrigin: `4px ${r - 8}px`, transform: `rotate(${i * 30}deg)`}} />
      ))}
      <div style={{position: 'absolute', left: r - size * 0.018, top: r - size * 0.27, width: size * 0.036, height: size * 0.27, background: INK, borderRadius: 8, transformOrigin: `50% 100%`, transform: `rotate(${hAng}deg)`}} />
      <div style={{position: 'absolute', left: r - size * 0.012, top: r - size * 0.38, width: size * 0.024, height: size * 0.38, background: accent, borderRadius: 8, transformOrigin: `50% 100%`, transform: `rotate(${mAng}deg)`}} />
      <div style={{position: 'absolute', left: r - size * 0.03, top: r - size * 0.03, width: size * 0.06, height: size * 0.06, borderRadius: size, background: INK}} />
    </div>
  );
};

const Hook: React.FC<{scale?: number; sweep?: number}> = ({scale = 1, sweep = 1}) => (
  <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`, transformOrigin: '50% 40%'}}>
    <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>MAÑANA · MARTES 1 DIC</div>
    <div style={center(310)}><Clock size={620} hour={9} sweep={sweep} /></div>
    <div style={{...center(960), ...txt(190, 800, P.white, -0.04)}}>9:00 AM</div>
    <div style={{...center(1160), ...txt(64, 800, P.amber, 0)}}>FÁBRICAS DE EE.UU.</div>
  </div>
);

const S1: React.FC = () => (
  <Scene a={A[0]} b={A[1]} kind="none" out="up">
    {(lt, f) => {
      const sw = easeOut(prog(f / FPS, 0, 1.4));
      return (
        <AbsoluteFill style={{transform: `scale(${lerp(1.06, 1, easeOut(lt / 0.5))})`}}>
          <Hook sweep={sw} />
        </AbsoluteFill>
      );
    }}
  </Scene>
);

/** semáforo: arriba de 50 = verde, abajo de 50 = rojo */
const S2: React.FC = () => (
  <Scene a={A[1]} b={A[2]} kind="left" out="left">
    {(lt, f) => {
      const t = f / FPS;
      const g = easeOut(prog(t, T(20) - 0.1, T(20) + 0.4));
      const r = easeOut(prog(t, T(24) - 0.1, T(24) + 0.4));
      const base = easeOut(prog(t, T(8), T(10)));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>ÍNDICE ISM · FÁBRICAS</div>
          <div style={{position: 'absolute', left: 90, top: 300, width: 900, height: 900, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)', opacity: base}}>
            <div style={{position: 'absolute', left: 60, top: 70, width: 260, height: 760, borderRadius: 60, background: INK, padding: '50px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 50}}>
              <div style={{width: 180, height: 180, borderRadius: 90, background: GREEN, opacity: 0.18 + g * 0.82, boxShadow: g > 0.5 ? `0 0 70px ${GREEN}` : 'none'}} />
              <div style={{width: 180, height: 180, borderRadius: 90, background: '#5A5A5A', opacity: 0.5}} />
              <div style={{width: 180, height: 180, borderRadius: 90, background: RED, opacity: 0.18 + r * 0.82, boxShadow: r > 0.5 ? `0 0 70px ${RED}` : 'none'}} />
            </div>
            <div style={{position: 'absolute', left: 370, top: 90, width: 500, opacity: g, transform: `translateX(${(1 - g) * 40}px)`}}>
              <div style={txt(150, 800, '#0E8F5A', -0.04)}>&gt; 50</div>
              <div style={{...txt(64, 800, INK, -0.02), marginTop: 6}}>CRECEN</div>
            </div>
            <div style={{position: 'absolute', left: 370, top: 560, width: 500, opacity: r, transform: `translateX(${(1 - r) * 40}px)`}}>
              <div style={txt(150, 800, '#C2272D', -0.04)}>&lt; 50</div>
              <div style={{...txt(64, 800, INK, -0.02), marginTop: 6}}>SE FRENAN</div>
            </div>
          </div>
          <Rise at={T(11)} style={center(1215)}>
            <Chip size={26}>ISM · MANUFACTURING PMI</Chip>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/** mes pasado: 55.5 por encima de la línea de 50 */
const S3: React.FC = () => (
  <Scene a={A[2]} b={A[3]} kind="up" out="left">
    {(lt, f) => {
      const t = f / FPS;
      const c = easeOut(prog(t, T(34), T(38) + 0.1));
      const val = (55.5 * c).toFixed(1);
      const exp = easeOut(prog(t, T(39) - 0.05, T(44) + 0.2));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>OCTUBRE 2026</div>
          <div style={{position: 'absolute', left: 90, top: 300, width: 900, height: 900, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)', transform: 'rotate(-0.8deg)'}}>
            <div style={{textAlign: 'center', ...txt(300, 800, INK, -0.05), marginTop: 50}}>{val}</div>
            <div style={{position: 'absolute', left: 70, top: 470, width: 760, height: 36, borderRadius: 18, background: 'rgba(42,18,16,0.15)'}}>
              <div style={{width: `${(55.5 / 70) * 100 * c}%`, height: 36, borderRadius: 18, background: GREEN}} />
              <div style={{position: 'absolute', left: `${(50 / 70) * 100}%`, top: -26, width: 6, height: 88, background: INK}} />
              <div style={{position: 'absolute', left: `calc(${(50 / 70) * 100}% - 40px)`, top: 70, ...txt(40, 800, INK, 0)}}>50</div>
            </div>
            <Pop at={T(39) - 0.05} from={0.7} style={abs(70, 640, 760)}>
              <div style={{background: '#0E8F5A', borderRadius: 22, padding: '24px 32px', ...txt(50, 800, P.white, -0.01), whiteSpace: 'normal', opacity: exp}}>Superó lo que esperaba el mercado</div>
            </Pop>
            <div style={{...abs(70, 790, 760), ...txt(30, 600, 'rgba(42,18,16,0.62)', 0), whiteSpace: 'normal'}}>Salió el 2 nov 2026. Esperado: ~54.5.</div>
          </div>
          <Rise at={T(31)} style={center(1215)}>
            <Chip size={26}>ISM · REPORTE OCTUBRE 2026 · INVESTINGLIVE</Chip>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/** México exporta a EE.UU. */
const S4: React.FC = () => (
  <Scene a={A[3]} b={A[4]} kind="zoom" out="left">
    {(lt, f) => {
      const t = f / FPS;
      const mv = prog(t, T(57), T(62) + 0.3);
      const a1 = easeOut(prog(t, T(47), T(47) + 0.4));
      const a2 = easeOut(prog(t, T(52), T(52) + 0.4));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>POR QUÉ NOS TOCA</div>
          <div style={{position: 'absolute', left: 90, top: 330, width: 900, height: 780, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)'}}>
            <Pop at={T(47)} from={0.7} style={abs(50, 70, 330)}>
              <div style={{background: '#0E8F5A', borderRadius: 26, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(70, 800, P.white, -0.02)}}>MÉXICO</div>
            </Pop>
            <Pop at={T(52)} from={0.7} style={abs(520, 70, 330)}>
              <div style={{background: '#1F3F8F', borderRadius: 26, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(70, 800, P.white, -0.02)}}>EE.UU.</div>
            </Pop>
            <div style={{position: 'absolute', left: 60, top: 440, width: 780, height: 8, background: 'rgba(42,18,16,0.2)', borderRadius: 4}} />
            {[0, 1, 2].map((i) => {
              const p = cl(mv * 1.3 - i * 0.2);
              return <div key={i} style={{position: 'absolute', left: lerp(60, 700, p), top: 380, width: 110, height: 90, borderRadius: 14, background: P.amberDeep, opacity: p > 0 && p < 1 ? 1 : p >= 1 ? 0.35 : 0.0, boxShadow: '0 12px 20px rgba(0,0,0,0.3)'}} />;
            })}
            <div style={{...abs(50, 540, 800), opacity: easeOut(prog(t, T(57), T(58) + 0.3))}}>
              <div style={{...txt(66, 800, INK, -0.02), whiteSpace: 'normal', lineHeight: 1.08}}>La mayor parte de lo que México vende afuera va a EE.UU.</div>
            </div>
          </div>
          <Rise at={T(52) + 0.2} style={center(1215)}>
            <Chip size={26}>RELACIÓN GENERAL · INEGI, COMERCIO EXTERIOR</Chip>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/** ticket del dólar */
const S5: React.FC = () => (
  <Scene a={A[4]} b={A[5]} kind="zoom" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const k = easeOut(prog(t, T(79), T(82) + 0.1));
      const d = easeOut(prog(t, T(83) - 0.05, T(85) + 0.2));
      const k0 = easeOut(prog(t, T(71) - 0.05, T(78) + 0.1));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>EJEMPLO HIPOTÉTICO</div>
          <div style={{position: 'absolute', left: 120, top: 310, width: 840, background: P.paper, borderRadius: 24, padding: '50px 54px', boxShadow: '0 50px 90px rgba(0,0,0,0.6)', transform: 'rotate(1deg)'}}>
            <div style={txt(34, 700, 'rgba(42,18,16,0.55)', 0.1)}>TICKET · COMPRA DE 500 DÓLARES</div>
            <div style={{height: 4, background: 'rgba(42,18,16,0.2)', margin: '22px 0'}} />
            <div style={{display: 'flex', justifyContent: 'space-between', opacity: k0, ...txt(52, 700, INK, -0.01)}}><span>Dólar a $18.00</span><span>$9,000</span></div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26, opacity: k, ...txt(52, 700, INK, -0.01)}}><span>Dólar a $18.10</span><span>$9,050</span></div>
            <div style={{height: 4, background: 'rgba(42,18,16,0.2)', margin: '30px 0'}} />
            <div style={{display: 'flex', justifyContent: 'space-between', opacity: d, transform: `scale(${lerp(0.85, 1, d)})`, transformOrigin: '0 50%', ...txt(64, 800, '#C2272D', -0.02)}}><span>Diferencia</span><span>+ $50</span></div>
            <div style={{marginTop: 36, ...txt(30, 600, 'rgba(42,18,16,0.6)', 0), whiteSpace: 'normal'}}>500 dólares × 10 centavos = $50 pesos. Cifras de ejemplo; no es pronóstico.</div>
          </div>
        </>
      );
    }}
  </Scene>
);

/** dos relojes y el 50 */
const S6: React.FC = () => (
  <Scene a={A[5]} b={A[6]} kind="up" out="zoom">
    {(lt, f) => {
      const t = f / FPS;
      const n = easeOut(prog(t, T(92), T(95) + 0.1));
      const c1 = easeOut(prog(t, T(96) - 0.1, T(96) + 0.4));
      const c2 = easeOut(prog(t, T(101) - 0.1, T(101) + 0.4));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>EL NÚMERO</div>
          <div style={{...center(290), opacity: n, transform: `scale(${lerp(0.7, 1, n)})`}}>
            <div style={{background: P.amber, borderRadius: 40, padding: '10px 80px', ...txt(380, 800, INK, -0.05), lineHeight: 1}}>50</div>
          </div>
          <div style={{position: 'absolute', left: 90, top: 780, width: 900, display: 'flex', justifyContent: 'space-between'}}>
            <div style={{opacity: c1, transform: `translateY(${(1 - c1) * 40}px)`, textAlign: 'center'}}>
              <Clock size={300} hour={9} />
              <div style={{marginTop: 20, ...txt(54, 800, P.white, -0.02)}}>9:00 AM</div>
              <div style={txt(34, 700, P.mute, 0.1)}>CIUDAD DE MÉXICO</div>
            </div>
            <div style={{opacity: c2, transform: `translateY(${(1 - c2) * 40}px)`, textAlign: 'center'}}>
              <Clock size={300} hour={10} accent={P.sky} />
              <div style={{marginTop: 20, ...txt(54, 800, P.white, -0.02)}}>10:00 AM</div>
              <div style={txt(34, 700, P.mute, 0.1)}>NUEVA YORK</div>
            </div>
          </div>
        </>
      );
    }}
  </Scene>
);

const S7: React.FC = () => (
  <Scene a={A[6]} b={MANANA_TOTAL} kind="zoom" out="none">
    {(lt) => <Hook scale={lerp(0.9, 1, easeOut(lt / 0.5))} />}
  </Scene>
);

const PASOS = [
  {at: 0, label: 'MAÑANA'},
  {at: A[1], label: 'EL ÍNDICE'},
  {at: A[2], label: 'EL ANTERIOR'},
  {at: A[3], label: 'MÉXICO'},
  {at: A[4], label: 'EL DÓLAR'},
  {at: A[5], label: 'EL 50'},
  {at: A[6], label: 'MAÑANA'},
];

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = spr(f, A[5] + 0.3, 12, 200, 0.6);
  if (t < A[5] + 0.3 || t > A[6]) return null;
  return (
    <div style={{position: 'absolute', right: 70, top: 160, transform: `translateX(${(1 - p) * 200}px)`, opacity: cl(p * 2)}}>
      <Chip bg={P.white} color={P.ink} size={26}>＋ SÍGUEME</Chip>
    </div>
  );
};

const Q: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const q = easeOut(prog(t, T(104) - 0.2, T(104) + 0.4));
  if (t < T(104) - 0.2 || t > A[6]) return null;
  return (
    <div style={{...center(1180), opacity: q, transform: `translateY(${(1 - q) * 30}px)`}}>
      <div style={{...txt(48, 800, INK, 0), background: P.amber, padding: '16px 36px', borderRadius: 22}}>¿Qué crees que pase con el dólar?</div>
    </div>
  );
};

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 90) * 50;
  return (
    <AbsoluteFill style={{background: `radial-gradient(90% 60% at ${50 + sw / 10}% 0%, #5E1D16 0%, ${EMBER} 72%)`}}>
      <div style={{position: 'absolute', left: -120 + sw, top: 900, width: 700, height: 700, borderRadius: 350, background: 'rgba(255,194,71,0.10)', filter: 'blur(60px)'}} />
    </AbsoluteFill>
  );
};

export const MananaFabricasMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: EMBER}}>
    <Bg />
    <S1 /><S2 /><S3 /><S4 /><S5 /><S6 /><S7 />
    <Grain />
    <Frame serie="PREVIA · 30 NOV" total={MANANA_TOTAL} pasos={PASOS} nota="Contenido educativo, no es recomendación de inversión. Fuentes: ISM, Manufacturing PMI (oct 2026: 55.5, publicado 2 nov; nov 2026: 1 dic, 10:00 ET) vía InvestingLive y FinanceCalendar; INEGI, comercio exterior. Ejemplo del dólar hipotético; no es pronóstico." />
    <Cta />
    <Q />
    <Captions groups={groups} keys={KEYS} />
    {audio && <Audio src={staticFile('manana-fabricas/voz_mix.wav')} />}
  </AbsoluteFill>
);

export const MananaFabricasCover: React.FC = () => (
  <AbsoluteFill style={{background: EMBER}}>
    <Bg />
    <Hook />
    <div style={{...center(1280), ...txt(60, 800, P.white, -0.01)}}>qué sale y a qué hora</div>
    <div style={center(1400)}><Chip size={30}>PREVIA · 1 DIC · ISM</Chip></div>
    <Grain />
  </AbsoluteFill>
);
