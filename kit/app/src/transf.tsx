// TUTORIAL · APP ACTINVER — «Transfiere a otro banco» en 7 pasos.
// Pantallas recreadas en vector (datos ficticios) dentro de un celular completo; el dedo y el recuadro ocre marcan dónde picar.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {ACTINVER, Backdrop, Brand, Captions, Chip, FONT, FPS, Frame, Grain, P, Wd, buildGroups, easeOut, useBrand} from './pro';
import {Dedo, PH, PW, PhoneShell, R, ScrContacto, ScrExito, ScrHome, ScrLimite, ScrMenu, ScrModalTexto, ScrMonto, ScrNumero, ScrPin, ScrQuien, ScrResumen} from './appscreens';
import data from '../public/transferencias/words.json';

const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 800, color = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});

/* Marca personal discreta, abajo a un lado */
const Firma: React.FC = () => (
  <div style={{position: 'absolute', left: 70, bottom: 150, display: 'flex', alignItems: 'center', gap: 10, opacity: 0.72}}>
    <div style={{width: 10, height: 10, borderRadius: 5, background: '#C9B97A'}} />
    <div style={{...txt(26, 600, P.white, 0.04)}}>Bran Finanzas</div>
  </div>
);

const words = data.words as Wd[];
const groups = buildGroups(words, data.blocks);
export const TRANSF_TOTAL = Math.round((data.total + 0.5) * FPS) / FPS;
const KEYS = ['TRANSFERIR', 'BANCOS', 'NUEVO', 'CONTACTO', 'CLABE', 'ALIAS', 'LÍMITE', 'PIN', 'TOKEN', 'MONTO', 'CONCEPTO', 'REFERENCIA', 'CONFIRMAR', 'COMPROBANTE', 'DATOS'];

// teclas del teclado numérico (coordenadas lógicas) para el dedo
const key = (k: string): R => {
  const rows = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['.', '0', 'd']];
  for (let i = 0; i < 4; i++) {
    const j = rows[i].indexOf(k);
    if (j >= 0) return {x: 6 + j * 127, y: 568 + i * 52, w: 124, h: 46, r: 8};
  }
  return {x: 0, y: 0, w: 0, h: 0};
};
const typed = (s: string, t: number, a: number, b: number) => s.slice(0, Math.max(0, Math.min(s.length, Math.round(((t - a) / (b - a)) * s.length))));
const CLABE = '012180012345678901';

type Sc = {a: number; b: number; title: [string, string]; render: (t: number) => React.ReactNode};

const D: React.FC<{t: number; r: R; at: number}> = ({t, r, at}) => <Dedo t={t} rect={r} at={at} />;

const SC: Sc[] = [
  {a: 0, b: 5.65, title: ['TRANSFIERE A', 'OTRO BANCO'], render: (t) => (<><ScrHome /><D t={t} r={{x: 22, y: 452, w: 84, h: 100, r: 14}} at={5.05} /></>)},
  {a: 5.65, b: 7.5, title: ['ELIGE', 'A OTROS BANCOS'], render: (t) => (<><ScrMenu /><D t={t} r={{x: 16, y: 170, w: 358, h: 94, r: 14}} at={6.85} /></>)},
  {a: 7.5, b: 10.5, title: ['TOCA', 'NUEVO CONTACTO'], render: (t) => (<><ScrQuien /><D t={t} r={{x: 18, y: 280, w: 220, h: 44, r: 12}} at={9.9} /></>)},
  {a: 10.5, b: 14.0, title: ['INGRESA SU', 'CLABE O TARJETA'], render: (t) => (<><ScrNumero v={typed(CLABE, t, 11.0, 13.6)} /><D t={t} r={{x: 16, y: 198, w: 302, h: 48, r: 10}} at={10.8} /><D t={t} r={{x: 16, y: 496, w: 358, h: 46, r: 23}} at={13.75} /></>)},
  {a: 14.0, b: 19.95, title: ['NOMBRE, GUARDAR', 'Y ALIAS'], render: (t) => {
    const chk = t > 17.5;
    return (
      <>
        <ScrContacto name={typed('María López', t, 15.1, 17.0)} chk={chk} alias={typed('Renta', t, 18.65, 19.3)} aliasOn={t > 18.5} />
        <D t={t} r={{x: 16, y: 232, w: 358, h: 48, r: 10}} at={14.9} />
        <D t={t} r={{x: 16, y: 316, w: 358, h: 64, r: 12}} at={17.4} />
        <D t={t} r={{x: 16, y: 420, w: 358, h: 48, r: 10}} at={18.4} />
        <D t={t} r={{x: 16, y: 470, w: 358, h: 46, r: 23}} at={19.6} />
      </>
    );
  }},
  {a: 19.95, b: 25.0, title: ['FIJA EL', 'LÍMITE'], render: (t) => (<><ScrLimite v={typed('50,000.00', t, 21.7, 23.5)} /><D t={t} r={{x: 16, y: 436, w: 358, h: 48, r: 10}} at={21.4} /><D t={t} r={{x: 16, y: 500, w: 358, h: 46, r: 23}} at={24.4} /></>)},
  {a: 25.0, b: 29.7, title: ['VALIDA CON', 'TU PIN'], render: (t) => {
    const n = t > 28.8 ? 4 : t > 28.3 ? 3 : t > 27.8 ? 2 : t > 27.3 ? 1 : 0;
    return (
      <>
        <ScrPin n={n} />
        <D t={t} r={key('1')} at={27.3} /><D t={t} r={key('2')} at={27.8} /><D t={t} r={key('3')} at={28.3} /><D t={t} r={key('4')} at={28.8} />
        <D t={t} r={{x: 195, y: 512, w: 195, h: 48, r: 4}} at={29.35} />
      </>
    );
  }},
  {a: 29.7, b: 32.2, title: ['ESCRIBE', 'EL MONTO'], render: (t) => {
    const v = t > 31.65 ? '500' : t > 31.25 ? '50' : t > 30.85 ? '5' : '0';
    return (<><ScrMonto v={v} /><D t={t} r={key('5')} at={30.85} /><D t={t} r={key('0')} at={31.25} /><D t={t} r={key('0')} at={31.65} /><D t={t} r={{x: 16, y: 496, w: 358, h: 46, r: 23}} at={32.0} /></>);
  }},
  {a: 32.2, b: 34.2, title: ['CONCEPTO Y', 'REFERENCIA'], render: (t) => (
    <>
      <ScrResumen concepto={t > 33.0 ? 'Pago de renta' : 'Transferencia Interbancaria'} ref={t > 33.8 ? '0112226' : '0000001'} />
      <D t={t} r={{x: 16, y: 326, w: 358, h: 50, r: 10}} at={32.95} /><D t={t} r={{x: 16, y: 400, w: 358, h: 50, r: 10}} at={33.75} />
    </>
  )},
  {a: 34.2, b: 37.2, title: ['CONFIRMA TU', 'TRANSFERENCIA'], render: (t) => (<><ScrResumen concepto="Pago de renta" ref="0112226" /><D t={t} r={{x: 16, y: 766, w: 358, h: 46, r: 23}} at={36.4} /></>)},
  {a: 37.2, b: 38.75, title: ['VALIDA CON', 'TU TOKEN'], render: (t) => (<><ScrPin n={4} /><D t={t} r={{x: 195, y: 512, w: 195, h: 48, r: 4}} at={38.1} /></>)},
  {a: 38.75, b: 41.55, title: ['¡LISTO!', 'COMPARTE TU COMPROBANTE'], render: (t) => (<><ScrExito /><D t={t} r={{x: 16, y: 766, w: 170, h: 46, r: 23}} at={41.0} /></>)},
];

const TitleBlock: React.FC<{s: Sc; t: number}> = ({s, t}) => {
  const br = useBrand();
  const fin = easeOut(Math.min(1, (t - s.a) / 0.4));
  const fout = 1 - easeOut(Math.min(1, Math.max(0, (t - s.b) / 0.3)));
  const long = (s.title[1].length > 20 || s.title[0].length > 20) ? 52 : 66;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 228, textAlign: 'center', opacity: Math.min(fin, fout), transform: `translateY(${(1 - fin) * 18}px)`}}>
      <span style={{...txt(long, 800, P.white, -0.02)}}>{s.title[0]} </span>
      <span style={{...txt(long, 800, br.accent, -0.02)}}>{s.title[1]}</span>
    </div>
  );
};

const PhoneScene: React.FC<{s: Sc; t: number}> = ({s, t}) => {
  const fin = easeOut(Math.min(1, (t - s.a) / 0.4));
  if (t < s.a - 0.02 || t > s.b + 0.45) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: fin, transform: `translateX(${(1 - fin) * 26}px)`}}>
      {s.render(t)}
    </div>
  );
};

const CIERRE_A = 41.5;
const Cierre: React.FC<{t: number}> = ({t}) => {
  const br = useBrand();
  const fin = easeOut(Math.min(1, (t - CIERRE_A) / 0.5));
  if (t < CIERRE_A - 0.05) return null;
  return (
    <AbsoluteFill style={{opacity: fin}}>
      <div style={{...center(380), ...txt(104, 800, P.white, -0.03)}}>REVISA BIEN</div>
      <div style={{...center(510), ...txt(104, 800, br.accent, -0.03)}}>TUS DATOS</div>
      <div style={{...center(660), ...txt(54, 600, P.mute, 0.1)}}>ANTES DE CONFIRMAR</div>
      <div style={{position: 'absolute', left: 110, right: 110, top: 840, borderRadius: 40, background: 'rgba(255,255,255,0.10)', border: '3px solid rgba(201,185,122,0.6)', padding: '40px 50px', textAlign: 'center', opacity: t > CIERRE_A + 1.5 ? 1 : 0}}>
        <div style={{...txt(34, 600, P.mute, 0.1)}}>DÉJAME EN COMENTARIOS</div>
        <div style={{whiteSpace: 'normal', fontFamily: FONT, fontWeight: 800, fontSize: 62, color: P.white, lineHeight: 1.15, marginTop: 14}}>¿Ya hiciste tu primera transferencia desde la app?</div>
      </div>
    </AbsoluteFill>
  );
};

const NOTA = 'Pantallas recreadas con datos ficticios. Horarios y límites sujetos a cambios: confirma en tu app. Contenido educativo, no es recomendación de inversión.';
const PASOS = [{at: 0, label: ''}, {at: 3.0, label: 'PASO 1 DE 7'}, {at: 7.5, label: 'PASO 2 DE 7'}, {at: 14.0, label: 'PASO 3 DE 7'}, {at: 19.5, label: 'PASO 4 DE 7'}, {at: 25.0, label: 'PASO 5 DE 7'}, {at: 29.7, label: 'PASO 6 DE 7'}, {at: 34.2, label: 'PASO 7 DE 7'}, {at: 38.75, label: ''}];

export const Transferencias: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const phoneOp = 1 - easeOut(Math.min(1, Math.max(0, (t - (CIERRE_A - 0.3)) / 0.4)));
  return (
    <Brand value={ACTINVER}>
      <AbsoluteFill style={{background: P.ink}}>
        <Backdrop moods={[{at: 0, mood: 'actinver'}, {at: 14, mood: 'steel'}, {at: 29.7, mood: 'actinver'}]} />
        {SC.map((s, i) => <TitleBlock key={i} s={s} t={t} />)}
        <div style={{position: 'absolute', left: (1080 - PW - 28) / 2, top: 320, opacity: phoneOp}}>
          <PhoneShell>{SC.map((s, i) => <PhoneScene key={i} s={s} t={t} />)}</PhoneShell>
        </div>
        <Cierre t={t} />
        <Grain />
        <Frame serie="TUTORIAL · APP ACTINVER" total={TRANSF_TOTAL} pasos={PASOS} nota={NOTA} />
        <Firma />
        <Captions groups={groups} keys={KEYS} y={1352} />
        {audio && <Audio src={staticFile('transferencias/voz_mix.wav')} />}
      </AbsoluteFill>
    </Brand>
  );
};

export const TransfCover: React.FC = () => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <div style={{...center(210), ...txt(62, 600, P.mute, 0.2)}}>EN TU APP ACTINVER</div>
      <div style={{...center(290), ...txt(190, 800, P.white, -0.05)}}>TRANSFIERE</div>
      <div style={{position: 'absolute', left: 90, top: 540, ...txt(76, 800, '#041E42', 0.02), background: '#C9B97A', padding: '10px 38px', borderRadius: 24, transform: 'rotate(-4deg)'}}>A OTROS BANCOS</div>
      <div style={{position: 'absolute', left: 560, top: 660, ...txt(58, 800, '#041E42', 0.02), background: P.white, padding: '10px 34px', borderRadius: 24, transform: 'rotate(4deg)'}}>PASO A PASO</div>
      <div style={{position: 'absolute', left: (1080 - PW - 28) / 2, top: 800, width: PW + 28, height: 640, overflow: 'hidden'}}>
        <PhoneShell><ScrMenu /></PhoneShell>
      </div>
      <div style={{...center(1500)}}><Chip size={30}>TUTORIAL · TRANSFERENCIAS</Chip></div>
      <Firma />
      <Grain />
    </AbsoluteFill>
  </Brand>
);
