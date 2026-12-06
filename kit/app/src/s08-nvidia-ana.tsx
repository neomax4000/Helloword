// S08 · Semana de pruebas 2 · dom 6 dic 2026 · 19:00 · CON noticia (Nvidia retrasa su 10-Q)
// Estructura: caso con personaje (Ana, hipotética) · noticia R EE.UU. con puente a su Afore/fondos · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s08-nvidia-ana/words.json';
import {Backdrop, Brand, CANAL, Captions, Card, FONT, FPS, Frame, Grain, P, Pop, Rise, Scene, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S08_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['NVIDIA', 'OCHO', 'VIERNES', 'REGULADOR', 'INFORME', 'ANA', 'AFORE', 'AFORES', 'CUENTA', 'FONDOS', 'PRONÓSTICO', 'SUBIR', 'BAJAR'];
const MOOD_AT = [
  {at: 0, mood: 'ember'},
  {at: T(24) - 0.1, mood: 'plum'},
  {at: T(44) - 0.1, mood: 'steel'},
  {at: T(60) - 0.1, mood: 'navy'},
];
const X0 = 70;
const WD = 830;

/* ---------- escena 1: la noticia ---------- */
const Chart: React.FC<{t0: number}> = ({t0}) => {
  const t = useCurrentFrame() / FPS;
  const p = easeOut(prog(t, t0, t0 + 0.9));
  const pts = [[0, 40], [90, 34], [170, 44], [250, 38], [330, 52], [410, 150], [490, 190], [560, 214]];
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ');
  return (
    <svg width={600} height={250} viewBox="0 0 600 250" style={{overflow: 'visible'}}>
      <path d={d} fill="none" stroke={P.coral} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <circle cx={560} cy={214} r={13} fill={P.coral} opacity={p > 0.98 ? 1 : 0} />
    </svg>
  );
};

const News: React.FC = () => (
  <Scene a={0} b={T(24) - 0.1} kind="none" out="up">
    {() => (
      <>
        <Card style={{position: 'absolute', left: X0, width: WD, top: 340, height: 480, padding: '34px 40px'}}>
          <div style={{fontWeight: 700, fontSize: 28, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)'}}>NVIDIA · VIERNES 4 DIC</div>
          <div style={{fontWeight: 800, fontSize: 190, lineHeight: 1.0, letterSpacing: '-0.03em', color: '#D63A40', marginTop: 4}}>−8%</div>
          <div style={{marginTop: 10, marginLeft: 100}}><Chart t0={0.1} /></div>
        </Card>
        <Rise at={T(8) - 0.15} dy={90} style={{position: 'absolute', left: X0, width: WD, top: 850}}>
          <div style={{borderRadius: 34, background: 'rgba(8,12,30,0.82)', border: '3px solid rgba(255,255,255,0.28)', padding: '26px 34px', fontFamily: FONT, color: P.white}}>
            <div style={{fontWeight: 700, fontSize: 28, letterSpacing: '0.14em', color: P.amber}}>AVISO A LA SEC</div>
            <div style={{fontWeight: 800, fontSize: 50, lineHeight: 1.1, marginTop: 6}}>Informe trimestral (10-Q): no llega a tiempo</div>
          </div>
        </Rise>
      </>
    )}
  </Scene>
);

/* ---------- escena 2: Ana ---------- */
const Avatar: React.FC = () => (
  <svg width={190} height={190} viewBox="0 0 190 190">
    <circle cx={95} cy={95} r={92} fill="#FFC247" />
    <path d="M30,178 C34,138 62,124 95,124 C128,124 156,138 160,178 C140,192 50,192 30,178 Z" fill="#35E0A1" />
    <circle cx={95} cy={84} r={36} fill="#F2C9A5" />
    <path d="M56,82 C54,48 78,40 98,42 C124,42 138,58 134,84 C124,70 108,64 92,66 C76,66 62,72 56,82 Z" fill="#3A2218" />
    <circle cx={82} cy={88} r={4.5} fill="#222" />
    <circle cx={108} cy={88} r={4.5} fill="#222" />
    <path d="M84,104 C92,111 102,111 110,104" stroke="#9A4B3C" strokeWidth={4} fill="none" strokeLinecap="round" />
  </svg>
);

const Bubble: React.FC<{at: number; text: string; me?: boolean}> = ({at, text, me}) => {
  const f = useCurrentFrame();
  const k = spr(f, at, 12, 210, 0.6);
  return (
    <div style={{opacity: cl(k * 2.2), transform: `translateY(${(1 - k) * 40}px) scale(${lerp(0.9, 1, k)})`, transformOrigin: me ? '0% 100%' : '100% 100%'}}>
      <div style={{display: 'inline-block', maxWidth: 700, fontFamily: FONT, fontWeight: 700, fontSize: 44, lineHeight: 1.15, padding: '24px 34px', borderRadius: 34, background: me ? P.paper : P.mint, color: P.ink, boxShadow: '0 16px 30px rgba(0,0,0,0.35)'}}>{text}</div>
    </div>
  );
};

const AnaScene: React.FC = () => (
  <Scene a={T(24) - 0.1} b={T(44) - 0.1} kind="left" out="left">
    {() => (
      <>
        <Pop at={T(24) - 0.05} from={0.5} style={{position: 'absolute', left: X0, top: 340}}>
          <Avatar />
        </Pop>
        <Rise at={T(24) + 0.15} dx={-60} dy={0} style={{position: 'absolute', left: X0 + 220, top: 372}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 84, color: P.white, lineHeight: 1}}>ANA</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: P.mute, marginTop: 8, letterSpacing: '0.04em'}}>34 años · tiene una Afore</div>
        </Rise>
        <Rise at={T(26)} dy={40} style={{position: 'absolute', left: X0, top: 575}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, letterSpacing: '0.14em', color: P.ink, background: P.amber, borderRadius: 999, padding: '7px 24px', display: 'inline-block'}}>PERSONAJE HIPOTÉTICO</div>
        </Rise>
        <div style={{position: 'absolute', left: X0, top: 690, width: WD}}>
          <Bubble at={T(33)} text="Leí que Nvidia cayó casi 8 %" me />
        </div>
        <div style={{position: 'absolute', left: X0, top: 840, width: WD, display: 'flex', justifyContent: 'flex-end'}}>
          <Bubble at={T(38)} text="No sé si tengo Nvidia en mi Afore" />
        </div>
      </>
    )}
  </Scene>
);

/* ---------- escena 3: estado de cuenta ---------- */
const Row: React.FC<{at: number; name: string; chip?: number}> = ({at, name, chip}) => {
  const f = useCurrentFrame();
  const k = spr(f, at, 13, 200, 0.6);
  const c = chip !== undefined ? spr(f, chip, 9, 220, 0.6) : 0;
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 120, borderBottom: '3px solid rgba(10,15,31,0.12)', opacity: cl(k * 2), transform: `translateX(${(1 - k) * 80}px)`}}>
      <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.ink}}>{name}</span>
      {chip !== undefined && (
        <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, letterSpacing: '0.06em', color: P.white, background: '#1B63D6', borderRadius: 999, padding: '10px 22px', opacity: cl(c * 2), transform: `scale(${lerp(0.5, 1, c)})`, whiteSpace: 'nowrap'}}>BOLSA DE EE. UU.</span>
      )}
    </div>
  );
};

const Statement: React.FC = () => (
  <Scene a={T(44) - 0.1} b={T(60) - 0.1} kind="zoom" out="down">
    {() => (
      <Card style={{position: 'absolute', left: X0, width: WD, top: 350, padding: '30px 40px 20px'}}>
        <div style={{fontWeight: 700, fontSize: 28, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)', paddingBottom: 12, borderBottom: '3px solid rgba(10,15,31,0.2)'}}>ESTADO DE CUENTA · EJEMPLO</div>
        <Row at={T(46)} name="Tu Afore" chip={T(56)} />
        <Row at={T(52) - 0.1} name="Tus fondos" chip={T(58) - 0.1} />
        <div style={{height: 24}} />
      </Card>
    )}
  </Scene>
);

/* ---------- escena 4: moraleja ---------- */
const Moral: React.FC = () => (
  <Scene a={T(60) - 0.1} b={S08_TOTAL + 1} kind="up" out="none">
    {(lt, f) => {
      const t = f / FPS;
      const q = spr(f, T(75), 12, 200, 0.6);
      return (
        <>
          <Pop at={T(60)} from={0.6} rot={-3} style={{position: 'absolute', left: X0, width: WD, top: 360}}>
            <Card style={{padding: '36px 30px', textAlign: 'center'}}>
              <div style={{fontWeight: 800, fontSize: 70, lineHeight: 1.05, letterSpacing: '-0.01em'}}>UNA CAÍDA</div>
              <div style={{fontWeight: 800, fontSize: 70, lineHeight: 1.05, color: '#D63A40'}}>NO ES UN</div>
              <div style={{fontWeight: 800, fontSize: 70, lineHeight: 1.05}}>PRONÓSTICO</div>
            </Card>
          </Pop>
          <Rise at={T(69)} dy={50} style={{position: 'absolute', left: X0, width: WD, top: 760, display: 'flex', justifyContent: 'center'}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: P.white, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.28)', borderRadius: 999, padding: '12px 36px', whiteSpace: 'nowrap'}}>el valor puede subir o bajar</div>
          </Rise>
          {t >= T(75) - 0.05 && (
            <div style={{position: 'absolute', left: X0, width: WD, top: 880, opacity: cl(q * 2), transform: `translateY(${(1 - q) * 40}px)`}}>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, lineHeight: 1.12, textAlign: 'center', color: P.white, background: 'rgba(8,12,30,0.78)', border: '3px solid rgba(255,255,255,0.32)', borderRadius: 30, padding: '22px 28px'}}>¿Sabes qué hay dentro de tu Afore?</div>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 18, opacity: cl((t - T(79)) * 3)}}>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: '0.12em', color: P.ink, background: P.amber, borderRadius: 999, padding: '9px 34px'}}>＋ SÍGUEME</div>
              </div>
            </div>
          )}
        </>
      );
    }}
  </Scene>
);

const NOTA = 'Contenido educativo, no es recomendación de inversión. El valor puede subir o bajar. Ana es un personaje hipotético. Nvidia avisó a la SEC que presentará tarde su 10-Q; caída de casi 8 % el vie 4 dic 2026 (Bloomberg Línea; CNBC vía Times Brasil).';

export const S08Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <News />
      <AnaScene />
      <Statement />
      <Moral />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1235} />
      <Frame serie="NOTICIA · 4 DIC · NVIDIA" total={S08_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s08-nvidia-ana/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S08Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'ember'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 90, color: P.white}}>NVIDIA</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 250, color: P.coral, letterSpacing: '-0.03em', lineHeight: 1}}>−8%</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 720, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.amber, lineHeight: 1.1}}>informe trimestral<br />fuera de plazo</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 920, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 44, color: P.mute}}>¿Y tu Afore?</div>
      <Frame serie="NOTICIA · 4 DIC · NVIDIA" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
