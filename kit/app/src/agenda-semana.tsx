// NOTICIA N5 · LA AGENDA DE LA SEMANA — semana de pruebas (2026-11-29)
// P (previa de la semana): INEGI (mar 1, mié 2, vie 4 dic, 06:00) y empleo EE.UU. (BLS, vie 4 dic 08:30 ET).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/agenda-semana/words.json';
import {Captions, Chip, FONT, FPS, Frame, Grain, P, Pop, Rise, Scene, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const AGENDA_TOTAL = blocks[blocks.length - 1].e + 0.28;
const T = (i: number) => words[i].s;
const A = blocks.map((b, i) => (i === 0 ? 0 : b.s - 0.1));
const groups = buildGroups(words, blocks);
const KEYS = ['CUATRO', 'DATOS', 'EMPRESAS', 'AUTOS', 'CRÉDITO', 'HOGARES', 'EMPLEO', 'DÓLAR', 'VIERNES', 'TRES', 'APÚNTALO', 'SEMANA'];

const FOREST = '#04191A';
const INK = '#10231F';
const NOTE = '#FFE08A';
const abs = (x: number, y: number, w?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w});
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 800, color: string = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});

const DIAS = [
  {l: 'LUN', n: '30', dato: false},
  {l: 'MAR', n: '1', dato: true},
  {l: 'MIÉ', n: '2', dato: true},
  {l: 'JUE', n: '3', dato: false},
  {l: 'VIE', n: '4', dato: true},
];

/** tira de la semana: día activo resaltado, días con dato marcados */
const Strip: React.FC<{active: number; y?: number}> = ({active, y = 215}) => (
  <div style={{position: 'absolute', left: 91, top: y, width: 898, display: 'flex', gap: 12}}>
    {DIAS.map((d, i) => {
      const on = i === active;
      return (
        <div key={d.l} style={{width: 170, height: 150, borderRadius: 26, background: on ? P.amber : 'rgba(247,242,232,0.10)', border: `4px solid ${on ? P.amberDeep : 'rgba(247,242,232,0.22)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
          <div style={txt(30, 700, on ? INK : P.mute, 0.14)}>{d.l}</div>
          <div style={txt(70, 800, on ? INK : P.white, -0.02)}>{d.n}</div>
          {d.dato && !on && <div style={{position: 'absolute', top: 12, right: 14, width: 18, height: 18, borderRadius: 9, background: P.mint}} />}
        </div>
      );
    })}
  </div>
);

/** nota adhesiva */
const Note: React.FC<{y: number; h: number; tilt?: number; children: React.ReactNode}> = ({y, h, tilt = -1.2, children}) => (
  <div style={{position: 'absolute', left: 90, top: y, width: 900, height: h, background: NOTE, borderRadius: 14, transform: `rotate(${tilt}deg)`, boxShadow: '0 40px 70px rgba(0,0,0,0.55)', padding: '34px 44px'}}>
    <div style={{position: 'absolute', top: -16, left: 410, width: 80, height: 30, background: 'rgba(255,255,255,0.45)', borderRadius: 6}} />
    {children}
  </div>
);

const Hook: React.FC<{scale?: number}> = ({scale = 1}) => (
  <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`, transformOrigin: '50% 40%'}}>
    <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>LA AGENDA DE LA SEMANA</div>
    <div style={{position: 'absolute', left: 90, top: 310, width: 900, height: 800, background: P.paper, borderRadius: 34, boxShadow: '0 50px 90px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
      <div style={{height: 130, background: '#0C4B43', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(52, 800, P.white, 0.08)}}>30 NOV – 4 DIC</div>
      <div style={{textAlign: 'center', ...txt(460, 800, INK, -0.04), lineHeight: 1, marginTop: 20}}>4</div>
      <div style={{textAlign: 'center', ...txt(74, 800, '#0C4B43', 0.02), marginTop: -10}}>DATOS OFICIALES</div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 22, marginTop: 40}}>
        {DIAS.map((d) => (
          <div key={d.l} style={{width: 112, height: 82, borderRadius: 18, border: '4px solid #0C4B43', background: d.dato ? P.amber : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 800, INK, 0.04)}}>{d.l}</div>
        ))}
      </div>
    </div>
  </div>
);

const S1: React.FC = () => (
  <Scene a={A[0]} b={A[1]} kind="none" out="up">
    {(lt) => (
      <AbsoluteFill style={{transform: `scale(${lerp(1.06, 1, easeOut(lt / 0.5))})`}}>
        <Hook />
        <Rise at={T(3)} style={center(1170)}>
          <Chip size={30}>PREVIA · LUN 30 NOV A VIE 4 DIC</Chip>
        </Rise>
      </AbsoluteFill>
    )}
  </Scene>
);

const DiaNote: React.FC<{dia: string; hora: string; titulo: string; sub: string; puente: string; fuente: string; ts: number[]}> = ({dia, hora, titulo, sub, puente, fuente, ts}) => (
  <>
    <Note y={430} h={740}>
      <div style={txt(104, 800, INK, -0.03)}>{dia}</div>
      <Rise at={ts[0]} style={abs(44, 160, 800)}>
        <div style={{display: 'inline-block', background: INK, borderRadius: 18, padding: '10px 26px', ...txt(40, 800, NOTE, 0.04)}}>{hora}</div>
      </Rise>
      <Rise at={ts[1]} style={abs(44, 260, 820)}>
        <div style={{...txt(78, 800, INK, -0.03), whiteSpace: 'normal', lineHeight: 1.06}}>{titulo}</div>
      </Rise>
      <Rise at={ts[2]} style={abs(44, 480, 820)}>
        <div style={{...txt(46, 600, 'rgba(16,35,31,0.78)', -0.01), whiteSpace: 'normal', lineHeight: 1.15}}>{sub}</div>
      </Rise>
      <Pop at={ts[3]} from={0.7} style={abs(44, 620, 812)}>
        <div style={{background: '#0C4B43', borderRadius: 20, padding: '18px 28px', ...txt(44, 800, P.white, -0.01), whiteSpace: 'normal'}}>{puente}</div>
      </Pop>
    </Note>
    <Rise at={ts[4]} style={center(1215)}>
      <Chip size={26}>{fuente}</Chip>
    </Rise>
  </>
);

const S2: React.FC = () => (
  <Scene a={A[1]} b={A[2]} kind="left" out="left">
    {() => (
      <>
        <Strip active={1} />
        <DiaNote dia="MAR 1 DIC" hora="6:00 AM · CDMX" titulo="Opinión empresarial" sub="Qué tan confiadas están las empresas (noviembre)" puente="Si confían, suelen contratar" fuente="INEGI · CALENDARIO 2026 · ENC. OPINIÓN EMPRESARIAL" ts={[T(8) - 0.05, T(14) - 0.05, T(15), T(23) - 0.1, T(13)]} />
      </>
    )}
  </Scene>
);

const S3: React.FC = () => (
  <Scene a={A[2]} b={A[3]} kind="left" out="left">
    {() => (
      <>
        <Strip active={2} />
        <DiaNote dia="MIÉ 2 DIC" hora="6:00 AM · CDMX" titulo="Autos ligeros vendidos" sub="Cuántos se vendieron en noviembre" puente="Compra grande, a menudo a crédito" fuente="INEGI · CALENDARIO 2026 · REG. VEHÍCULOS LIGEROS" ts={[T(27) - 0.05, T(32) - 0.05, T(33), T(39) - 0.1, T(31)]} />
      </>
    )}
  </Scene>
);

const S4: React.FC = () => (
  <Scene a={A[3]} b={A[4]} kind="left" out="left">
    {() => (
      <>
        <Strip active={4} />
        <Note y={430} h={740}>
          <div style={txt(104, 800, INK, -0.03)}>VIE 4 DIC</div>
          <Rise at={T(47) - 0.05} style={abs(44, 160, 800)}>
            <div style={{display: 'inline-block', background: INK, borderRadius: 18, padding: '10px 26px', ...txt(40, 800, NOTE, 0.04)}}>6:00 AM · CDMX</div>
          </Rise>
          <Pop at={T(52) - 0.05} from={0.7} style={abs(44, 270, 812)}>
            <div style={{background: P.paper, borderRadius: 22, padding: '22px 30px', border: '4px solid #0C4B43'}}>
              <div style={txt(34, 700, '#0C4B43', 0.1)}>CONSUMO PRIVADO · SEPTIEMBRE</div>
              <div style={{...txt(56, 800, INK, -0.02), marginTop: 6}}>Cuánto gastan los hogares</div>
            </div>
          </Pop>
          <Pop at={T(57) - 0.05} from={0.7} style={abs(44, 510, 812)}>
            <div style={{background: P.paper, borderRadius: 22, padding: '22px 30px', border: '4px solid #0C4B43'}}>
              <div style={txt(34, 700, '#0C4B43', 0.1)}>INVERSIÓN FIJA · SEPTIEMBRE</div>
              <div style={{...txt(56, 800, INK, -0.02), marginTop: 6}}>Cuánto invierten las empresas</div>
            </div>
          </Pop>
        </Note>
        <Rise at={T(51)} style={center(1215)}>
          <Chip size={26}>INEGI · CALENDARIO 2026 · IMCP E IMFBCF</Chip>
        </Rise>
      </>
    )}
  </Scene>
);

const S5: React.FC = () => (
  <Scene a={A[4]} b={A[5]} kind="up" out="left">
    {(lt, f) => {
      const p = spr(f, T(74), 9, 220, 0.6);
      return (
        <>
          <Strip active={4} />
          <Note y={430} h={740} tilt={1.3}>
            <div style={txt(104, 800, INK, -0.03)}>VIE 4 DIC</div>
            <Rise at={T(66) - 0.05} style={abs(44, 160, 800)}>
              <div style={{display: 'inline-block', background: INK, borderRadius: 18, padding: '10px 26px', ...txt(40, 800, NOTE, 0.04)}}>7:30 AM · CDMX</div>
            </Rise>
            <div style={{...abs(44, 255, 820), opacity: cl(p * 2), transform: `translateY(${(1 - p) * 30}px)`}}>
              <div style={{...txt(78, 800, INK, -0.03), whiteSpace: 'normal', lineHeight: 1.06}}>Empleo de Estados Unidos</div>
            </div>
            <Rise at={T(76)} style={abs(44, 480, 820)}>
              <div style={{...txt(46, 600, 'rgba(16,35,31,0.78)', -0.01), whiteSpace: 'normal', lineHeight: 1.15}}>8:30 AM de Nueva York · noviembre</div>
            </Rise>
            <Pop at={T(83) - 0.1} from={0.7} style={abs(44, 620, 812)}>
              <div style={{background: '#0C4B43', borderRadius: 20, padding: '18px 28px', ...txt(44, 800, P.white, -0.01), whiteSpace: 'normal'}}>Suele mover tu dólar</div>
            </Pop>
          </Note>
          <Rise at={T(77)} style={center(1215)}>
            <Chip size={26}>BLS · EMPLOYMENT SITUATION · 4 DIC 08:30</Chip>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/** ejemplo hipotético dólar */
const S6: React.FC = () => (
  <Scene a={A[5]} b={A[6]} kind="zoom" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const k = easeOut(prog(t, T(93), T(98) + 0.2));
      const d = easeOut(prog(t, T(99) - 0.05, T(101) + 0.3));
      return (
        <>
          <div style={{...center(215), ...txt(44, 700, P.mute, 0.3)}}>EJEMPLO HIPOTÉTICO</div>
          <div style={{position: 'absolute', left: 120, top: 310, width: 840, background: P.paper, borderRadius: 24, padding: '50px 54px', boxShadow: '0 50px 90px rgba(0,0,0,0.6)', transform: 'rotate(-1deg)'}}>
            <div style={txt(34, 700, 'rgba(16,35,31,0.55)', 0.1)}>TICKET · COMPRA DE 100 DÓLARES</div>
            <div style={{height: 4, background: 'rgba(16,35,31,0.2)', margin: '22px 0'}} />
            <div style={{display: 'flex', justifyContent: 'space-between', ...txt(52, 700, INK, -0.01)}}><span>Dólar a $18.00</span><span>$1,800</span></div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26, opacity: k, ...txt(52, 700, INK, -0.01)}}><span>Dólar a $18.10</span><span>$1,810</span></div>
            <div style={{height: 4, background: 'rgba(16,35,31,0.2)', margin: '30px 0'}} />
            <div style={{display: 'flex', justifyContent: 'space-between', opacity: d, transform: `scale(${lerp(0.85, 1, d)})`, transformOrigin: '0 50%', ...txt(64, 800, '#C2272D', -0.02)}}><span>Diferencia</span><span>+ $10</span></div>
            <div style={{marginTop: 36, ...txt(30, 600, 'rgba(16,35,31,0.6)', 0), whiteSpace: 'normal'}}>100 dólares × 10 centavos = $10 pesos. Cifras de ejemplo; no es pronóstico.</div>
          </div>
        </>
      );
    }}
  </Scene>
);

/** planner completo con el viernes resaltado */
const S7: React.FC = () => (
  <Scene a={A[6]} b={A[7]} kind="up" out="zoom">
    {(lt, f) => {
      const t = f / FPS;
      const v = easeOut(prog(t, T(108), T(112) + 0.2));
      const q = easeOut(prog(t, T(113), T(113) + 0.5));
      const cols: {n: number; dot: number}[] = [{n: 0, dot: 0}, {n: 1, dot: 0}, {n: 1, dot: 0}, {n: 0, dot: 0}, {n: 3, dot: 0}];
      return (
        <>
          <div style={{...abs(90, 215), ...txt(44, 700, P.mute, 0.3)}}>SEMANA COMPLETA</div>
          <div style={{position: 'absolute', left: 80, top: 310, width: 920, background: P.paper, borderRadius: 30, padding: '28px 24px', boxShadow: '0 50px 90px rgba(0,0,0,0.6)'}}>
            <div style={{display: 'flex', gap: 10}}>
              {DIAS.map((d, i) => {
                const vie = i === 4;
                return (
                  <div key={d.l} style={{width: 168, height: 800, borderRadius: 20, border: `4px solid ${vie ? P.amberDeep : 'rgba(16,35,31,0.2)'}`, background: vie ? `rgba(255,194,71,${0.12 + v * 0.3})` : 'transparent', padding: '14px 10px', textAlign: 'center', transform: vie ? `scale(${1 + v * 0.03})` : undefined}}>
                    <div style={txt(28, 700, '#0C4B43', 0.14)}>{d.l}</div>
                    <div style={txt(56, 800, INK, -0.02)}>{d.n}</div>
                    <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center'}}>
                      {Array.from({length: cols[i].n}).map((_, j) => {
                        const show = i === 4 ? cl(v * 3 - j) : 1;
                        return <div key={j} style={{width: 130, height: 130, borderRadius: 12, background: NOTE, boxShadow: '0 10px 20px rgba(0,0,0,0.25)', opacity: show, transform: `rotate(${(j % 2 ? 2 : -2)}deg) scale(${lerp(0.6, 1, show)})`}} />;
                      })}
                    </div>
                    {i === 4 && <div style={{marginTop: 30, ...txt(96, 800, '#C2272D', -0.03), opacity: v}}>3</div>}
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{...center(1180), opacity: q, transform: `translateY(${(1 - q) * 30}px)`}}>
            <div style={{...txt(48, 800, INK, 0), background: P.amber, padding: '16px 36px', borderRadius: 22}}>¿Cuál vas a vigilar tú?</div>
          </div>
        </>
      );
    }}
  </Scene>
);

const S8: React.FC = () => (
  <Scene a={A[7]} b={AGENDA_TOTAL} kind="zoom" out="none">
    {(lt) => <Hook scale={lerp(0.9, 1, easeOut(lt / 0.5))} />}
  </Scene>
);

const PASOS = [
  {at: 0, label: 'LA SEMANA'},
  {at: A[1], label: 'MARTES'},
  {at: A[2], label: 'MIÉRCOLES'},
  {at: A[3], label: 'VIERNES'},
  {at: A[7], label: 'LA SEMANA'},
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

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 90) * 50;
  return (
    <AbsoluteFill style={{background: `radial-gradient(90% 60% at ${50 + sw / 10}% 0%, #0F6B5E 0%, ${FOREST} 72%)`}}>
      <div style={{position: 'absolute', left: -120 + sw, top: 900, width: 700, height: 700, borderRadius: 350, background: 'rgba(183,226,74,0.10)', filter: 'blur(60px)'}} />
    </AbsoluteFill>
  );
};

export const AgendaSemanaMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: FOREST}}>
    <Bg />
    <S1 /><S2 /><S3 /><S4 /><S5 /><S6 /><S7 /><S8 />
    <Grain />
    <Frame serie="PREVIA · 29 NOV" total={AGENDA_TOTAL} pasos={PASOS} nota="Contenido educativo, no es recomendación de inversión. Fuentes: INEGI, calendario de difusión 2026 (1, 2 y 4 dic, 06:00); BLS, calendario Employment Situation (nov 2026: 4 dic, 08:30 ET). Ejemplo del dólar hipotético; no es pronóstico." />
    <Cta />
    <Captions groups={groups} keys={KEYS} />
    {audio && <Audio src={staticFile('agenda-semana/voz_mix.wav')} />}
  </AbsoluteFill>
);

export const AgendaSemanaCover: React.FC = () => (
  <AbsoluteFill style={{background: FOREST}}>
    <Bg />
    <Hook />
    <div style={{...center(1180), ...txt(64, 800, P.white, -0.01)}}>qué sale y cuándo</div>
    <div style={center(1310)}><Chip size={30}>PREVIA · SEMANA 30 NOV – 4 DIC</Chip></div>
    <Grain />
  </AbsoluteFill>
);
