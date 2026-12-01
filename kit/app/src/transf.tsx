// TUTORIAL · APP ACTINVER — Transferencias (MUESTRA para aprobar diseño; formato «Cómo vender tus fondos» + marca personal Bran Finanzas)
// Las capturas se recortan para NO mostrar saldos, nombres, cuentas ni notificaciones.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {ACTINVER, Backdrop, Brand, Chip, FONT, FPS, Frame, Grain, Mask, P, Pop, Rise, Scene, cl, useBrand} from './pro';

const abs = (x: number, y: number, w?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w});
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 800, color = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});

type R = {x: number; y: number; w: number; h: number; r?: number};
/* Captura de 384 px de ancho; se muestra solo la franja [y0, y0+hh) (px de la captura). spot en px de la captura. */
const Shot: React.FC<{src: string; y0: number; hh: number; dw: number; y: number; spot?: R; a?: number; tapAt?: number; covers?: (R & {t?: string})[]}> = ({src, y0, hh, dw, y, spot, a = 1, tapAt, covers = []}) => {
  const f = useCurrentFrame();
  const br = useBrand();
  const k = dw / 384;
  const h = hh * k;
  const left = (1080 - dw) / 2;
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);
  const tp = tapAt === undefined ? -1 : (f / FPS - tapAt) / 0.55;
  return (
    <div style={{position: 'absolute', left: left - 12, top: y - 12, width: dw + 24, height: h + 24, borderRadius: 54, background: 'rgba(255,255,255,0.92)', boxShadow: '0 40px 80px rgba(0,0,0,0.55)'}}>
      <div style={{position: 'absolute', left: 12, top: 12, width: dw, height: h, borderRadius: 44, overflow: 'hidden', background: '#fff'}}>
        <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: -y0 * k, width: dw, height: 848 * k, display: 'block'}} />
        {covers.map((c, i) => (
          <div key={i} style={{position: 'absolute', left: c.x * k, top: (c.y - y0) * k, width: c.w * k, height: c.h * k, background: '#0A2A57', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, letterSpacing: '0.16em', color: '#C9B97A'}}>{c.t ?? ''}</div>
        ))}
        {spot && (
          <>
            <div style={{position: 'absolute', left: spot.x * k, top: (spot.y - y0) * k, width: spot.w * k, height: spot.h * k, borderRadius: (spot.r ?? 14) * k, boxShadow: `0 0 0 4000px rgba(4,30,66,${0.5 * a})`}} />
            <div style={{position: 'absolute', left: spot.x * k - 6, top: (spot.y - y0) * k - 6, width: spot.w * k + 12, height: spot.h * k + 12, borderRadius: (spot.r ?? 14) * k + 6, border: `6px solid ${br.accent}`, opacity: a * (0.7 + 0.3 * pulse), boxShadow: `0 0 ${18 + 14 * pulse}px ${br.accent}`}} />
            {tp > 0 && tp < 1 && (
              <div style={{position: 'absolute', left: (spot.x + spot.w / 2) * k - 60, top: (spot.y - y0 + spot.h / 2) * k - 60, width: 120, height: 120, borderRadius: 60, border: `8px solid ${P.white}`, transform: `scale(${0.3 + tp * 1.3})`, opacity: 1 - tp}} />
            )}
          </>
        )}
      </div>
    </div>
  );
};

/* Marca personal discreta, abajo a un lado */
const Firma: React.FC = () => (
  <div style={{position: 'absolute', left: 70, bottom: 150, display: 'flex', alignItems: 'center', gap: 10, opacity: 0.72}}>
    <div style={{width: 10, height: 10, borderRadius: 5, background: '#FFC247'}} />
    <div style={{...txt(26, 600, P.white, 0.04)}}>Bran Finanzas</div>
  </div>
);

// capturas (px de la captura de 384×848)
const HOME_Y0 = 520, HOME_H = 328;
const HOME_TRANSFERIR: R = {x: 22, y: 568, w: 92, h: 104, r: 16};
const QUIEN_Y0 = 20, QUIEN_H = 340;
const QUIEN_NUEVO: R = {x: 44, y: 296, w: 184, h: 48, r: 14};


import {Audio, Sequence} from 'remotion';
import data from '../public/transferencias/words.json';
import {Captions, Wd, buildGroups, easeOut} from './pro';

const words = data.words as Wd[];
const groups = buildGroups(words, data.blocks);
export const TRANSF_TOTAL = Math.round((data.total + 0.5) * FPS) / FPS;
const KEYS = ['TRANSFERIR', 'CONTRATO', 'CLAVE', 'NUEVO', 'CONTACTO', 'CLABE', 'ALIAS', 'LÍMITE', 'TOKEN', 'PIN', 'MONTO', 'CONCEPTO', 'REFERENCIA', 'FECHA', 'CONFIRMAR', 'COMPROBANTE', 'DATOS'];

type S = {a: number; b: number; src: string; y0: number; hh: number; title: [string, string]; spot?: R; tap?: number; covers?: (R & {t?: string})[]; call?: {at: number; text: string; x?: number; rot?: number}; chips?: {at: number; text: string}[]};

const SC: S[] = [
  {a: 0, b: 2.95, src: 'transf/f_home.png', y0: 520, hh: 328, title: ['TRANSFIERE A OTRO BANCO', 'EN 4 PASOS']},
  {a: 2.95, b: 5.55, src: 'transf/f_home.png', y0: 520, hh: 328, title: ['ENTRA A', 'TRANSFERIR'], spot: HOME_TRANSFERIR, tap: 1.4},
  {a: 5.55, b: 7.05, src: 'transf/f_menu.png', y0: 100, hh: 420, title: ['ELIGE', 'A OTROS BANCOS'], spot: {x: 18, y: 222, w: 348, h: 62, r: 14}, tap: 0.8},
  {a: 7.05, b: 13.65, src: 'transf/f_menu.png', y0: 100, hh: 420, title: ['¿ES CUENTA ACTINVER?', 'A CUENTAS ACTINVER'], spot: {x: 18, y: 312, w: 348, h: 62, r: 14}, tap: 1.2, call: {at: 4.0, text: 'CONTRATO, NO CLAVE', rot: -3}},
  {a: 13.65, b: 17.95, src: 'transf/f_cuenta.png', y0: 100, hh: 330, title: ['¿MÁS DE UN CONTRATO?', 'ELIGE DESDE CUÁL'], covers: [{x: 0, y: 196, w: 384, h: 224, t: 'TUS CONTRATOS'}]},
  {a: 17.95, b: 23.15, src: 'transf/f_quien.png', y0: 20, hh: 340, title: ['BUSCA A QUIÉN', 'LE VAS A TRANSFERIR'], spot: {x: 18, y: 164, w: 350, h: 46, r: 12}},
  {a: 23.15, b: 25.9, src: 'transf/f_quien.png', y0: 20, hh: 340, title: ['SI NO ESTÁ:', 'NUEVO CONTACTO'], spot: QUIEN_NUEVO, tap: 1.2},
  {a: 25.9, b: 29.3, src: 'transf/f_num2.png', y0: 100, hh: 210, title: ['INGRESA SUS DATOS', 'ELIGE UNO'], spot: {x: 14, y: 178, w: 356, h: 56, r: 12}, chips: [{at: 1.0, text: 'TARJETA'}, {at: 1.9, text: 'CELULAR'}, {at: 2.7, text: 'CLABE'}]},
  {a: 29.3, b: 32.3, src: 'transf/f_nombre.png', y0: 245, hh: 195, title: ['ESCRIBE', 'SU NOMBRE'], spot: {x: 14, y: 280, w: 356, h: 56, r: 12}},
  {a: 32.3, b: 35.4, src: 'transf/f_alias2.png', y0: 140, hh: 230, title: ['GUARDA EL CONTACTO', 'Y PON UN ALIAS'], spot: {x: 14, y: 182, w: 356, h: 56, r: 12}},
  {a: 35.4, b: 37.8, src: 'transf/f_alias2.png', y0: 140, hh: 230, title: ['FIJA EL', 'LÍMITE'], spot: {x: 8, y: 290, w: 368, h: 62, r: 12}},
  {a: 37.8, b: 39.75, src: 'transf/f_modal2.png', y0: 245, hh: 275, title: ['LO PUEDES', 'EDITAR DESPUÉS'], spot: {x: 14, y: 360, w: 356, h: 50, r: 12}},
  {a: 39.75, b: 44.25, src: 'transf/f_pin2.png', y0: 100, hh: 340, title: ['VALIDA CON TU TOKEN', 'PIN EN ACTIPASS'], spot: {x: 66, y: 322, w: 252, h: 60, r: 14}},
  {a: 44.25, b: 45.85, src: 'transf/f_monto2.png', y0: 100, hh: 320, title: ['ESCRIBE', 'EL MONTO'], spot: {x: 90, y: 258, w: 204, h: 70, r: 14}, covers: [{x: 40, y: 342, w: 304, h: 56, t: ''}]},
  {a: 45.85, b: 47.4, src: 'transf/f_concepto.png', y0: 320, hh: 190, title: ['EL', 'CONCEPTO'], spot: {x: 14, y: 374, w: 356, h: 48, r: 12}},
  {a: 47.4, b: 48.45, src: 'transf/f_ref.png', y0: 345, hh: 195, title: ['Y LA', 'REFERENCIA'], spot: {x: 14, y: 398, w: 356, h: 48, r: 12}},
  {a: 48.45, b: 50.4, src: 'transf/f_resumen.png', y0: 310, hh: 250, title: ['¿OTRA FECHA?', 'ES OPCIONAL'], spot: {x: 14, y: 455, w: 356, h: 62, r: 12}},
  {a: 50.4, b: 53.7, src: 'transf/f_cal.png', y0: 325, hh: 415, title: ['SE REALIZA', 'A LAS 9:00 A. M.'], spot: {x: 14, y: 363, w: 356, h: 46, r: 12}},
  {a: 53.7, b: 58.1, src: 'transf/f_resumen.png', y0: 690, hh: 158, title: ['CONFIRMA TU', 'TRANSFERENCIA'], spot: {x: 14, y: 770, w: 356, h: 58, r: 28}, tap: 1.6, call: {at: 2.6, text: 'VALIDA CON TU TOKEN', rot: 3, x: 330}},
  {a: 58.1, b: 58.85, src: 'transf/f_ok4.png', y0: 160, hh: 200, title: ['¡LISTO!', 'TRANSFERENCIA EXITOSA']},
  {a: 58.85, b: 60.65, src: 'transf/f_ok2.png', y0: 640, hh: 208, title: ['COMPARTE TU', 'COMPROBANTE'], spot: {x: 12, y: 784, w: 166, h: 52, r: 26}, tap: 0.8},
];

const Titulo: React.FC<{t: [string, string]}> = ({t}) => {
  const br = useBrand();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 246, textAlign: 'center'}}>
      <div style={{...txt(t[0].length > 20 ? 62 : 78, 800, P.white, -0.02), display: 'inline-block'}}>{t[0]}</div>
      <div style={{height: 8}} />
      <div style={{...txt(t[1].length > 20 ? 62 : 84, 800, br.accent, -0.02)}}>{t[1]}</div>
    </div>
  );
};

const Escena: React.FC<{s: S}> = ({s}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const fin = easeOut(Math.min(1, (t - s.a) / 0.4));
  const fout = Math.min(1, (s.b - t) / 0.3);
  const op = Math.max(0, Math.min(fin, fout, 1));
  const dw = 760, k = dw / 384, h = s.hh * k + 24;
  const y = 440 + Math.max(0, (830 - h) / 2);
  const lt = t - s.a;
  const tapAt = s.tap;
  return (
    <AbsoluteFill style={{opacity: op, transform: `translateY(${(1 - fin) * 24}px)`}}>
      <Titulo t={s.title} />
      <Shot src={s.src} y0={s.y0} hh={s.hh} dw={dw} y={y} spot={s.spot} covers={s.covers} tapAt={tapAt} a={1} />
      {s.call && lt > s.call.at && (
        <Pop at={s.a + s.call.at} rot={s.call.rot ?? 0} style={abs(s.call.x ?? 70, y + h - 40)}>
          <div style={{...txt(46, 800, '#041E42', 0.02), background: '#C9B97A', padding: '8px 28px', borderRadius: 20}}>{s.call.text}</div>
        </Pop>
      )}
      {(s.chips ?? []).map((c, i) => lt > c.at && (
        <Pop key={i} at={s.a + c.at} rot={i % 2 ? 3 : -3} style={abs(110 + i * 290, y + h + 20)}>
          <div style={{...txt(40, 800, '#041E42', 0.02), background: i === 1 ? '#C9B97A' : P.white, padding: '8px 26px', borderRadius: 18}}>{c.text}</div>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const br = useBrand();
  const f = useCurrentFrame();
  const t = f / FPS;
  const a = 60.65;
  const fin = easeOut(Math.min(1, (t - a) / 0.5));
  return (
    <AbsoluteFill style={{opacity: fin}}>
      <div style={{...center(300), ...txt(96, 800, P.white, -0.03)}}>REVISA BIEN</div>
      <div style={{...center(420), ...txt(96, 800, br.accent, -0.03)}}>TUS DATOS</div>
      <div style={{...center(560), ...txt(52, 600, P.mute, 0.1)}}>ANTES DE CONFIRMAR</div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 760, borderRadius: 40, background: 'rgba(255,255,255,0.10)', border: '3px solid rgba(201,185,122,0.6)', padding: '40px 50px', textAlign: 'center', opacity: t > a + 1.6 ? 1 : 0}}>
        <div style={{...txt(34, 600, P.mute, 0.1)}}>DÉJAME EN COMENTARIOS</div>
        <div style={{whiteSpace: 'normal', fontFamily: FONT, fontWeight: 800, fontSize: 60, color: P.white, lineHeight: 1.15, marginTop: 14}}>¿Ya hiciste tu primera transferencia desde la app?</div>
      </div>
    </AbsoluteFill>
  );
};

const NOTA2 = 'Capturas de la app Actinver; datos personales ocultos. Horarios y límites sujetos a cambios: confirma en tu app. Contenido educativo, no es recomendación de inversión.';
const PASOS = [{at: 0, label: ''}, {at: 2.95, label: 'PASO 1 DE 4'}, {at: 17.95, label: 'PASO 2 DE 4'}, {at: 44.25, label: 'PASO 3 DE 4'}, {at: 53.7, label: 'PASO 4 DE 4'}, {at: 60.65, label: ''}];

export const Transferencias: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}, {at: 17.95, mood: 'steel'}, {at: 44.25, mood: 'actinver'}]} />
      {SC.map((s, i) => <Escena key={i} s={s} />)}
      <Cierre />
      <Grain />
      <Frame serie="TUTORIAL · APP ACTINVER" total={TRANSF_TOTAL} pasos={PASOS} nota={NOTA2} />
      <Firma />
      <Captions groups={groups} keys={KEYS} y={1300} />
      {audio && <Audio src={staticFile('transferencias/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const TransfCover: React.FC = () => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <div style={{...center(210), ...txt(62, 600, P.mute, 0.2)}}>EN TU APP ACTINVER</div>
      <div style={{...center(290), ...txt(190, 800, P.white, -0.05)}}>TRANSFIERE</div>
      <div style={{...abs(90, 540), ...txt(76, 800, P.ink, 0.02), background: '#C9B97A', padding: '10px 38px', borderRadius: 24, transform: 'rotate(-4deg)'}}>A OTROS BANCOS</div>
      <div style={{...abs(560, 660), ...txt(58, 800, P.ink, 0.02), background: P.white, padding: '10px 34px', borderRadius: 24, transform: 'rotate(4deg)'}}>PASO A PASO</div>
      <div style={{position: 'absolute', left: 190, top: 800, width: 700, height: 576, overflow: 'hidden', borderRadius: '44px 44px 0 0', border: '12px solid rgba(255,255,255,0.92)', borderBottom: 'none'}}>
        <Img src={staticFile('transf/home.png')} style={{position: 'absolute', left: 0, top: -HOME_Y0 * (676 / 384), width: 676, display: 'block'}} />
      </div>
      <div style={{...center(1500)}}><Chip size={30}>TUTORIAL · TRANSFERENCIAS</Chip></div>
      <Firma />
      <Grain />
    </AbsoluteFill>
  </Brand>
);
