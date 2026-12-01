// NOTICIA N7 · LO QUE SÍ SABEMOS Y LO QUE NO — semana de pruebas (2026-12-01)
// P (previa de la semana): empleo EE.UU. vie 4 dic 8:30 ET (BLS) + Fed 8-9 dic (FOMC).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/expediente-empleo/words.json';
import {Captions, Chip, FONT, FPS, Frame, Grain, P, Pop, Rise, Scene, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const EXPEDIENTE_TOTAL = blocks[blocks.length - 1].e + 0.28;
const T = (i: number) => words[i].s;
const A = blocks.map((b, i) => (i === 0 ? 0 : b.s - 0.1));
const groups = buildGroups(words, blocks);
const KEYS = ['VIERNES', 'EMPLEO', 'SABEMOS', 'NO', 'OCHO', 'NUEVA', 'OCTUBRE', 'FED', 'ADIVINA', 'DÓLAR', 'CONFIRMADAS', 'RESPUESTA'];

const BG = '#06222B';
const INK = '#0B2A33';
const MANILA = '#E8C98A';
const GREEN = '#2BD48A';
const RED = '#FF5A4F';
const abs = (x: number, y: number, w?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w});
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 800, color: string = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});
const card: React.CSSProperties = {position: 'absolute', left: 90, width: 900, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)'};

const Stamp: React.FC<{at: number; ok?: boolean; label?: string; style?: React.CSSProperties; size?: number}> = ({at, ok = true, label, style, size = 46}) => (
  <Pop at={at} from={1.8} style={{position: 'absolute', ...style}}>
    <div style={{border: `8px solid ${ok ? '#0E8F5A' : '#C2272D'}`, color: ok ? '#0E8F5A' : '#C2272D', borderRadius: 16, padding: '8px 26px', transform: 'rotate(-7deg)', background: 'rgba(255,255,255,0.55)', ...txt(size, 800, ok ? '#0E8F5A' : '#C2272D', 0.04)}}>
      {label || (ok ? '✔ VERIFICADO' : '? SIN RESPUESTA')}
    </div>
  </Pop>
);

const Hook: React.FC<{scale?: number; labels?: boolean}> = ({scale = 1, labels = true}) => (
  <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`, transformOrigin: '50% 40%'}}>
    <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>EXPEDIENTE · EMPLEO EE.UU.</div>
    <div style={{position: 'absolute', left: 120, top: 300, width: 300, height: 90, background: MANILA, borderRadius: '26px 26px 0 0'}} />
    <div style={{position: 'absolute', left: 90, top: 370, width: 900, height: 700, background: MANILA, borderRadius: '0 34px 34px 34px', boxShadow: '0 50px 90px rgba(0,0,0,0.6)'}}>
      <div style={{...abs(60, 70), ...txt(60, 800, INK, 0.02)}}>VIERNES</div>
      <div style={{...abs(60, 150), ...txt(260, 800, INK, -0.05)}}>4 DIC</div>
      <div style={{...abs(60, 440), ...txt(120, 800, '#B0541B', -0.03)}}>8:30 AM</div>
      <div style={{...abs(60, 580), ...txt(40, 700, 'rgba(11,42,51,0.65)', 0.08)}}>HORA DE NUEVA YORK</div>
    </div>
    {labels && <div style={{...center(1110), ...txt(54, 800, GREEN, 0)}}>LO QUE SÍ SABEMOS</div>}
    {labels && <div style={{...center(1175), ...txt(54, 800, RED, 0)}}>Y LO QUE NO</div>}
  </div>
);

const S1: React.FC = () => (
  <Scene a={A[0]} b={A[1]} kind="none" out="up">
    {(lt) => (
      <AbsoluteFill style={{transform: `scale(${lerp(1.06, 1, easeOut(lt / 0.5))})`}}>
        <Hook />
      </AbsoluteFill>
    )}
  </Scene>
);

/** 1 · cuándo */
const S2: React.FC = () => (
  <Scene a={A[1]} b={A[2]} kind="left" out="left">
    {(lt, f) => {
      const t = f / FPS;
      const ny = easeOut(prog(t, T(24) - 0.1, T(26) + 0.3));
      const mx = easeOut(prog(t, T(31) - 0.1, T(33) + 0.3));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>LO QUE SÍ SABEMOS · 1</div>
          <div style={{...card, top: 300, height: 900}}>
            <div style={{...abs(60, 60), ...txt(46, 700, 'rgba(11,42,51,0.6)', 0.1)}}>CUÁNDO SALE EL DATO</div>
            <div style={{...abs(60, 140), ...txt(100, 800, INK, -0.03)}}>VIE 4 DIC</div>
            <div style={{...abs(60, 310, 780), opacity: ny, transform: `translateX(${(1 - ny) * 40}px)`, background: '#1F3F8F', borderRadius: 26, padding: '26px 36px'}}>
              <div style={txt(34, 700, 'rgba(255,255,255,0.75)', 0.1)}>NUEVA YORK</div>
              <div style={txt(130, 800, P.white, -0.03)}>8:30 AM</div>
            </div>
            <div style={{...abs(60, 580, 780), opacity: mx, transform: `translateX(${(1 - mx) * 40}px)`, background: '#0E8F5A', borderRadius: 26, padding: '26px 36px'}}>
              <div style={txt(34, 700, 'rgba(255,255,255,0.75)', 0.1)}>CIUDAD DE MÉXICO</div>
              <div style={txt(130, 800, P.white, -0.03)}>7:30 AM</div>
            </div>
            <Stamp at={T(30) + 0.1} style={{right: 40, top: 100}} />
          </div>
          <Rise at={T(20)} style={center(1235)}>
            <Chip size={26}>BLS · CALENDARIO DE PUBLICACIONES</Chip>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/** 2 · dato anterior */
const S3: React.FC = () => (
  <Scene a={A[2]} b={A[3]} kind="up" out="left">
    {(lt, f) => {
      const t = f / FPS;
      const c = easeOut(prog(t, T(44), T(48) + 0.1));
      const d = easeOut(prog(t, T(54), T(56) + 0.2));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>LO QUE SÍ SABEMOS · 2</div>
          <div style={{...card, top: 300, height: 920, transform: 'rotate(-0.6deg)'}}>
            <div style={{...abs(60, 60), ...txt(46, 700, 'rgba(11,42,51,0.6)', 0.1)}}>OCTUBRE 2026</div>
            <div style={{...abs(60, 140), ...txt(40, 700, 'rgba(11,42,51,0.6)', 0.08)}}>EMPLEOS NUEVOS EN NÓMINAS</div>
            <div style={{...abs(60, 200), ...txt(190, 800, INK, -0.05)}}>+{Math.round(165000 * c).toLocaleString('en-US')}</div>
            <div style={{...abs(60, 450), ...txt(40, 700, '#B0541B', 0.08)}}>CIFRA PRELIMINAR</div>
            <div style={{height: 4, background: 'rgba(11,42,51,0.2)', ...abs(60, 540, 780)}} />
            <div style={{...abs(60, 580), ...txt(40, 700, 'rgba(11,42,51,0.6)', 0.08)}}>TASA DE DESEMPLEO</div>
            <div style={{...abs(60, 650), ...txt(190, 800, INK, -0.05), opacity: d}}>{(4.1 * d).toFixed(1)} %</div>
            <Stamp at={T(51) + 0.2} style={{right: 40, top: 800}} size={40} />
          </div>
          <Rise at={T(42)} style={center(1240)}>
            <Chip size={26}>BLS · REPORTE DE OCTUBRE 2026</Chip>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/** 3 · Fed */
const S4: React.FC = () => (
  <Scene a={A[3]} b={A[4]} kind="zoom" out="left">
    {(lt, f) => {
      const t = f / FPS;
      const line = easeOut(prog(t, T(59), T(67)));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>LO QUE SÍ SABEMOS · 3</div>
          <div style={{...card, top: 300, height: 900}}>
            <div style={{...abs(60, 60), ...txt(46, 700, 'rgba(11,42,51,0.6)', 0.1)}}>DICIEMBRE 2026</div>
            <div style={{position: 'absolute', left: 140, top: 270, width: 4, height: 520, background: 'rgba(11,42,51,0.2)'}} />
            <div style={{position: 'absolute', left: 140, top: 270, width: 4, height: 520 * line, background: GREEN}} />
            {[{y: 230, a: 'VIE 4', b: 'Sale el empleo de EE.UU.', at: T(20)}, {y: 460, a: 'MAR 8', b: 'Fed: reunión, día 1', at: T(67)}, {y: 690, a: 'MIÉ 9', b: 'Fed: reunión, día 2', at: T(70)}].map((r, i) => {
              const p = easeOut(prog(t, r.at, r.at + 0.4));
              return (
                <div key={i} style={{position: 'absolute', left: 100, top: r.y, opacity: Math.max(p, i === 0 ? 1 : 0), transform: `translateX(${(1 - p) * (i === 0 ? 0 : 40)}px)`}}>
                  <div style={{position: 'absolute', left: 0, top: 24, width: 84, height: 84, borderRadius: 42, background: GREEN, border: `10px solid ${P.paper}`}} />
                  <div style={{marginLeft: 130}}>
                    <div style={txt(90, 800, INK, -0.03)}>{r.a}</div>
                    <div style={txt(40, 700, 'rgba(11,42,51,0.7)', 0)}>{r.b}</div>
                  </div>
                </div>
              );
            })}
            <Stamp at={T(73)} style={{right: 40, top: 70}} size={40} />
          </div>
          <Rise at={T(61)} style={center(1235)}>
            <Chip size={26}>FED · CALENDARIO FOMC 2026</Chip>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/** lo que no sabemos */
const S5: React.FC = () => (
  <Scene a={A[4]} b={A[5]} kind="left" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const a1 = easeOut(prog(t, T(78) - 0.1, T(79) + 0.4));
      const a2 = easeOut(prog(t, T(83) - 0.1, T(84) + 0.4));
      const ad = easeOut(prog(t, T(91) - 0.1, T(91) + 0.3));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, RED, 0.3)}}>LO QUE NO SABEMOS</div>
          <div style={{...abs(90, 300, 900), height: 380, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)', opacity: a1, transform: `translateY(${(1 - a1) * 40}px)`}}>
            <div style={{...abs(50, 40), ...txt(120, 800, '#C2272D', 0)}}>?</div>
            <div style={{...abs(200, 60, 650), ...txt(64, 800, INK, -0.02), whiteSpace: 'normal', lineHeight: 1.08}}>Cuánto saldrá el viernes</div>
            <div style={{...abs(200, 250), ...txt(36, 700, 'rgba(11,42,51,0.6)', 0.06)}}>EL NÚMERO DE NOVIEMBRE</div>
          </div>
          <div style={{...abs(90, 730, 900), height: 380, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)', opacity: a2, transform: `translateY(${(1 - a2) * 40}px)`}}>
            <div style={{...abs(50, 40), ...txt(120, 800, '#C2272D', 0)}}>?</div>
            <div style={{...abs(200, 60, 650), ...txt(64, 800, INK, -0.02), whiteSpace: 'normal', lineHeight: 1.08}}>Qué hará la Fed</div>
            <div style={{...abs(200, 250), ...txt(36, 700, 'rgba(11,42,51,0.6)', 0.06)}}>LA DECISIÓN DEL 9 DIC</div>
          </div>
          <div style={{...center(1170), opacity: ad, transform: `scale(${lerp(0.8, 1, ad)})`}}>
            <div style={{...txt(58, 800, P.white, 0), background: '#C2272D', padding: '14px 36px', borderRadius: 22}}>Quien lo asegura, adivina</div>
          </div>
        </>
      );
    }}
  </Scene>
);

/** ticket del dólar */
const S6: React.FC = () => (
  <Scene a={A[5]} b={A[6]} kind="zoom" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const k0 = easeOut(prog(t, T(108) - 0.1, T(113)));
      const k = easeOut(prog(t, T(115) - 0.1, T(120)));
      const d = easeOut(prog(t, T(119), T(120) + 0.4));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>EJEMPLO HIPOTÉTICO</div>
          <div style={{position: 'absolute', left: 120, top: 310, width: 840, background: P.paper, borderRadius: 24, padding: '50px 54px', boxShadow: '0 50px 90px rgba(0,0,0,0.6)', transform: 'rotate(1deg)'}}>
            <div style={txt(34, 700, 'rgba(11,42,51,0.55)', 0.1)}>TICKET · COMPRA DE 1,000 DÓLARES</div>
            <div style={{height: 4, background: 'rgba(11,42,51,0.2)', margin: '22px 0'}} />
            <div style={{display: 'flex', justifyContent: 'space-between', opacity: k0, ...txt(52, 700, INK, -0.01)}}><span>Dólar a $18.00</span><span>$18,000</span></div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26, opacity: k, ...txt(52, 700, INK, -0.01)}}><span>Dólar a $18.20</span><span>$18,200</span></div>
            <div style={{height: 4, background: 'rgba(11,42,51,0.2)', margin: '30px 0'}} />
            <div style={{display: 'flex', justifyContent: 'space-between', opacity: d, transform: `scale(${lerp(0.85, 1, d)})`, transformOrigin: '0 50%', ...txt(64, 800, '#C2272D', -0.02)}}><span>Diferencia</span><span>+ $200</span></div>
            <div style={{marginTop: 36, ...txt(30, 600, 'rgba(11,42,51,0.6)', 0), whiteSpace: 'normal'}}>1,000 dólares × 20 centavos = $200 pesos. Cifras de ejemplo; no es pronóstico.</div>
          </div>
        </>
      );
    }}
  </Scene>
);

/** marcador 3 vs 2 */
const S7: React.FC = () => (
  <Scene a={A[6]} b={A[7]} kind="up" out="zoom">
    {(lt, f) => {
      const t = f / FPS;
      const g = easeOut(prog(t, T(127), T(129) + 0.2));
      const r = easeOut(prog(t, T(130) - 0.1, T(132) + 0.2));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>EL EXPEDIENTE</div>
          <div style={{position: 'absolute', left: 90, top: 300, width: 900, display: 'flex', gap: 30}}>
            <div style={{flex: 1, height: 760, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)', textAlign: 'center', opacity: g, transform: `translateY(${(1 - g) * 40}px)`}}>
              <div style={{...txt(40, 800, '#0E8F5A', 0.06), marginTop: 50}}>CONFIRMADAS</div>
              <div style={{...txt(380, 800, '#0E8F5A', -0.05), marginTop: 40}}>{Math.round(3 * g)}</div>
              <div style={{...txt(36, 700, 'rgba(11,42,51,0.6)', 0), whiteSpace: 'normal', padding: '0 24px'}}>hora · dato anterior · Fed</div>
            </div>
            <div style={{flex: 1, height: 760, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)', textAlign: 'center', opacity: r, transform: `translateY(${(1 - r) * 40}px)`}}>
              <div style={{...txt(40, 800, '#C2272D', 0.06), marginTop: 50}}>SIN RESPUESTA</div>
              <div style={{...txt(380, 800, '#C2272D', -0.05), marginTop: 40}}>{Math.round(2 * r)}</div>
              <div style={{...txt(36, 700, 'rgba(11,42,51,0.6)', 0), whiteSpace: 'normal', padding: '0 24px'}}>el número · la Fed</div>
            </div>
          </div>
        </>
      );
    }}
  </Scene>
);

const S8: React.FC = () => (
  <Scene a={A[7]} b={EXPEDIENTE_TOTAL} kind="zoom" out="none">
    {(lt) => <Hook labels={false} scale={lerp(0.9, 1, easeOut(lt / 0.5))} />}
  </Scene>
);

const PASOS = [
  {at: 0, label: 'EL VIERNES'},
  {at: A[1], label: 'CUÁNDO'},
  {at: A[2], label: 'EL ANTERIOR'},
  {at: A[3], label: 'LA FED'},
  {at: A[4], label: 'LO QUE NO'},
  {at: A[5], label: 'TU DINERO'},
  {at: A[6], label: 'EL EXPEDIENTE'},
  {at: A[7], label: 'EL VIERNES'},
];

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = spr(f, A[6] + 0.3, 12, 200, 0.6);
  if (t < A[6] + 0.3 || t > A[7]) return null;
  return (
    <div style={{position: 'absolute', right: 70, top: 160, transform: `translateX(${(1 - p) * 200}px)`, opacity: cl(p * 2)}}>
      <Chip bg={P.white} color={P.ink} size={26}>＋ SÍGUEME</Chip>
    </div>
  );
};

const Q: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const q = easeOut(prog(t, T(139) - 0.2, T(139) + 0.4));
  if (t < T(139) - 0.2 || t > EXPEDIENTE_TOTAL) return null;
  return (
    <div style={{...center(1180), opacity: q, transform: `translateY(${(1 - q) * 30}px)`}}>
      <div style={{...txt(46, 800, INK, 0), background: MANILA, padding: '16px 36px', borderRadius: 22}}>¿Qué dato vigilas tú el viernes?</div>
    </div>
  );
};

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 90) * 50;
  return (
    <AbsoluteFill style={{background: `radial-gradient(90% 60% at ${50 + sw / 10}% 0%, #0F5160 0%, ${BG} 72%)`}}>
      <div style={{position: 'absolute', left: -120 + sw, top: 900, width: 700, height: 700, borderRadius: 350, background: 'rgba(232,201,138,0.09)', filter: 'blur(60px)'}} />
    </AbsoluteFill>
  );
};

export const ExpedienteEmpleoMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: BG}}>
    <Bg />
    <S1 /><S2 /><S3 /><S4 /><S5 /><S6 /><S7 /><S8 />
    <Grain />
    <Frame serie="PREVIA · 1 DIC" total={EXPEDIENTE_TOTAL} pasos={PASOS} nota="Contenido educativo, no es recomendación de inversión. Fuentes: BLS (Employment Situation: calendario, noviembre 2026 el 4 dic 8:30 AM; reporte de octubre 2026: +165,000 preliminar, desempleo 4.1 %); Fed (calendario FOMC 2026: 8-9 dic). Ejemplo del dólar hipotético; no es pronóstico." />
    <Cta />
    <Q />
    <Captions groups={groups} keys={KEYS} />
    {audio && <Audio src={staticFile('expediente-empleo/voz_mix.wav')} />}
  </AbsoluteFill>
);

export const ExpedienteEmpleoCover: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <Bg />
    <Hook />
    <div style={{...center(1340), ...txt(60, 800, P.white, -0.01)}}>qué se sabe y qué no</div>
    <div style={center(1450)}><Chip size={30}>PREVIA · EMPLEO EE.UU.</Chip></div>
    <Grain />
  </AbsoluteFill>
);
