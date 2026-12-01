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
const Shot: React.FC<{src: string; y0: number; hh: number; dw: number; y: number; spot?: R; a?: number; tapAt?: number}> = ({src, y0, hh, dw, y, spot, a = 1, tapAt}) => {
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

const MS1: React.FC = () => (
  <Scene a={0} b={99} kind="none" out="none">
    {() => (
      <>
        <div style={{...center(215), ...txt(70, 600, P.mute, 0.2)}}>EN TU APP ACTINVER</div>
        <Mask at={0.02} size={130} style={center(310)}>TU PRIMERA</Mask>
        <Mask at={0.1} size={112} color={useBrand().accent} style={center(450)}>TRANSFERENCIA</Mask>
        <Shot src="transf/home.png" y0={HOME_Y0} hh={HOME_H} dw={760} y={700} spot={HOME_TRANSFERIR} a={1} tapAt={2.2} />
        <Pop at={0.4} rot={-4} style={abs(70, 1385)}>
          <div style={{...txt(56, 800, P.ink, 0.02), background: P.white, padding: '8px 30px', borderRadius: 20}}>1 · TOCA TRANSFERIR</div>
        </Pop>
      </>
    )}
  </Scene>
);

const MS2: React.FC = () => (
  <Scene a={0} b={99} kind="none" out="none">
    {() => (
      <>
        <Shot src="transf/quien.png" y0={QUIEN_Y0} hh={QUIEN_H} dw={760} y={300} spot={QUIEN_NUEVO} a={1} tapAt={2.2} />
        <Pop at={0.4} rot={-3} style={abs(70, 1010)}>
          <div style={{...txt(56, 800, P.ink, 0.02), background: P.white, padding: '8px 30px', borderRadius: 20}}>3 · NUEVO CONTACTO</div>
        </Pop>
        <Rise at={0.7} dy={50} style={abs(90, 1150, 900)}>
          <div style={{borderRadius: 40, background: 'rgba(255,255,255,0.1)', border: '3px solid rgba(255,255,255,0.3)', padding: '28px 44px'}}>
            <div style={{...txt(34, 600, P.mute, 0.08)}}>TARJETA, CELULAR O CLABE</div>
            <div style={{...txt(60, 800, P.white, -0.02), marginTop: 6}}>Elige uno e ingrésalo</div>
          </div>
        </Rise>
      </>
    )}
  </Scene>
);

const NOTA = 'Capturas de la app Actinver; datos personales ocultos. Horario y límites sujetos a cambios: confirma en tu app. Contenido educativo, no es recomendación de inversión.';

export const TransfSample1: React.FC = () => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <MS1 />
      <Grain />
      <Frame serie="TUTORIAL · APP ACTINVER" total={40} pasos={[{at: 0, label: ''}]} nota={NOTA} />
      <Firma />
    </AbsoluteFill>
  </Brand>
);

export const TransfSample2: React.FC = () => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'steel'}]} />
      <MS2 />
      <Grain />
      <Frame serie="TUTORIAL · APP ACTINVER" total={40} pasos={[{at: 0, label: 'PASO 3 DE 4'}]} nota={NOTA} />
      <Firma />
    </AbsoluteFill>
  </Brand>
);

export const TransfCover: React.FC = () => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <div style={{...center(210), ...txt(62, 600, P.mute, 0.2)}}>EN TU APP ACTINVER</div>
      <div style={{...center(290), ...txt(190, 800, P.white, -0.05)}}>TRANSFIERE</div>
      <div style={{...abs(90, 540), ...txt(76, 800, P.ink, 0.02), background: '#3EE0A1', padding: '10px 38px', borderRadius: 24, transform: 'rotate(-4deg)'}}>A OTROS BANCOS</div>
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
