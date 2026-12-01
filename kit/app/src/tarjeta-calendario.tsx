// TARJETA-CALENDARIO — T13 de la semana de pruebas (1 dic 2026)
// Variables: apertura = cuenta regresiva/reloj (20 → 0) · texto = medio · estructura = cronología en línea del tiempo ·
// fondo/animación = calendario de pared que se llena día por día · voz 5 · ~31 s.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/tarjeta-calendario/words.json';
import {Backdrop, Captions, Chip, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, easeIO, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const TCAL_TOTAL = blocks[blocks.length - 1].e + 0.28;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks);
const KEYS = ['VEINTE', 'DÍA', 'CORTE', 'CUATRO', 'VEINTICUATRO', 'LÍMITE', 'MÍNIMO', 'INTERESES', 'CALENDARIO'];

const txt = (size: number, weight = 800, color: string = P.white, ls = -0.02): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.05, whiteSpace: 'nowrap'});
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});

// calendario
const CX = 90;
const CY = 500;
const CW = 900;
const HEAD = 96;
const GX = CX + 30;
const GY = CY + HEAD + 30;
const CELL_W = 120;
const CELL_H = 118;
const cellXY = (d: number) => ({x: GX + ((d - 1) % 7) * CELL_W, y: GY + Math.floor((d - 1) / 7) * CELL_H});

const Cal: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  // días encendidos
  const tease = prog(t, T(0) + 0.3, T(10) + 0.3) * (1 - easeIO(prog(t, T(11), T(11) + 0.4)));
  const end = t >= T(99) - 0.1;
  const fill = end ? 0 : easeOut(prog(t, T(41), T(47)));
  const interest = easeOut(prog(t, T(82), T(84) + 0.3));
  const intFade = 1 - easeIO(prog(t, T(85) + 0.4, T(85) + 0.9));
  const days = Array.from({length: 31}, (_, i) => i + 1);
  const corteOn = t >= T(24) - 0.1 && t < T(85) + 1 && !end;
  const limOn = t >= T(47) - 0.1 && !end;
  const mood = t >= T(70) && t < T(85);
  const head = end ? 'TU TARJETA' : t < T(62) ? 'TU TARJETA' : t < T(70) ? 'PAGO PARA NO GENERAR INTERESES' : t < T(85) ? 'SOLO EL MÍNIMO' : 'TU FECHA LÍMITE';
  const headSize = head.length > 14 ? 30 : 50;
  const pulseEnd = t >= T(88) ? 1 + 0.06 * Math.sin((t - T(88)) * 7) : 1;
  const stampC = spr(f, T(24), 8, 220, 0.55);
  const stampL = spr(f, T(47), 8, 220, 0.55);
  return (
    <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: 690, borderRadius: 36, background: 'linear-gradient(180deg,#FBF7EC,#EDE5D3)', boxShadow: '0 50px 90px rgba(0,0,0,0.5), 0 6px 0 rgba(255,255,255,0.7) inset', overflow: 'visible'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: HEAD, borderRadius: '36px 36px 0 0', background: mood ? `linear-gradient(180deg, ${P.coral}, #B83A3E)` : 'linear-gradient(180deg,#E24B4F,#B3363A)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{...txt(headSize, 800, '#fff', 0.05)}}>{head}</div>
      </div>
      {[110, 790].map((x) => (
        <div key={x} style={{position: 'absolute', left: x - 14, top: -26, width: 28, height: 64, borderRadius: 14, background: 'linear-gradient(90deg,#999,#eee,#888)', boxShadow: '0 6px 10px rgba(0,0,0,0.4)'}} />
      ))}
      {days.map((d) => {
        const {x, y} = cellXY(d);
        const lx = x - CX;
        const ly = y - CY;
        const k = d - 4; // 1..20 son los días del plazo
        const litTease = k >= 1 && k <= 20 && tease * 20 >= k - 0.2 ? 1 : 0;
        const litFill = k >= 1 && k <= 20 && fill * 20 >= k - 0.2 ? 1 : 0;
        const lit = t < T(11) ? litTease : litFill;
        const over = d > 24 ? interest * intFade : 0;
        const isC = d === 4 && corteOn;
        const isL = d === 24 && limOn;
        const pop = lit ? 1 : 0;
        let bg = 'transparent';
        let col: string = '#8A8576';
        if (lit) {
          bg = P.mint;
          col = P.ink;
        }
        if (over > 0.05) {
          bg = P.coral;
          col = '#fff';
        }
        if (isC) {
          bg = P.amber;
          col = P.ink;
        }
        if (isL) {
          bg = P.mint;
          col = P.ink;
        }
        const sc = isC ? lerp(1.5, 1, stampC) : isL ? lerp(1.5, 1, stampL) : 1;
        const endPulse = d === 24 ? pulseEnd : 1;
        return (
          <div key={d} style={{position: 'absolute', left: lx + 6, top: ly + 6, width: CELL_W - 12, height: CELL_H - 12, borderRadius: 22, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sc * endPulse})`, zIndex: isC || isL ? 3 : 1, boxShadow: isC || isL ? '0 14px 24px rgba(0,0,0,0.35)' : lit ? '0 4px 0 rgba(10,15,31,0.18)' : 'none', opacity: lit || isC || isL || over > 0.05 ? 1 : 0.8}}>
            <div style={{textAlign: 'center'}}><div style={{...txt(isC || isL ? 46 : 52, 800, col, 0), lineHeight: 1}}>{d}</div>{(isC || isL) && <div style={{...txt(20, 800, col, 0.08), marginTop: 2}}>{isC ? 'CORTE' : 'LÍMITE'}</div>}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- contador/etiqueta superior ---------- */
const Top: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let big: React.ReactNode = '';
  let color: string = P.amber;
  let label = '';
  let a = 0;
  let size = 200;
  if (t < T(11)) {
    const p = prog(t, T(0) + 0.3, T(10) + 0.3);
    big = Math.max(0, 20 - Math.floor(p * 20.0001));
    label = 'DÍAS PARA PAGAR';
  } else if (t < T(19)) {
    big = '?';
    label = '¿CUÁNDO EMPIEZAN?';
    a = T(11);
    color = P.sky;
  } else if (t < T(35)) {
    big = 'DÍA 1';
    label = 'FECHA DE CORTE';
    a = T(19);
    size = 150;
  } else if (t < T(48)) {
    const n = Math.max(1, Math.min(20, 1 + Math.floor(easeOut(prog(t, T(41), T(47))) * 19.99)));
    big = t < T(41) ? 'DÍA 1' : 'DÍA ' + n;
    label = t < T(41) ? 'CORTE: 4' : 'LÍMITE: 24';
    a = T(35);
    size = 150;
  } else if (t < T(62)) {
    big = '$3,000';
    label = 'COMPRAS DEL PERIODO';
    a = T(48);
    size = 170;
  } else if (t < T(70)) {
    big = '$0';
    label = 'INTERESES POR ESAS COMPRAS';
    a = T(62);
    color = P.mint;
  } else if (t < T(85)) {
    big = 'MÍNIMO';
    label = 'AL CORRIENTE, PERO LOS INTERESES CORREN';
    a = T(70);
    color = P.coral;
    size = 140;
  } else if (t < T(99) - 0.1) {
    big = 'TU FECHA';
    label = 'BÚSCALA EN TU ESTADO DE CUENTA';
    a = T(85);
    size = 140;
  } else {
    big = 20;
    label = 'DÍAS PARA PAGAR';
    a = T(99) - 0.1;
  }
  const punch = a > 0 ? spr(f, a, 9, 240, 0.55) : 1;
  const hook = t < 0.5 ? lerp(1.1, 1, easeOut(t / 0.5)) : 1;
  return (
    <>
      <div style={{...center(190), transform: `scale(${lerp(1.12, 1, punch) * hook})`}}>
        <div style={{...txt(size, 800, color, -0.03), textShadow: '0 20px 60px rgba(0,0,0,0.55)'}}>{big}</div>
      </div>
      <div style={{...center(400)}}>
        <Chip bg="rgba(255,255,255,0.14)" size={28}>{label}</Chip>
      </div>
    </>
  );
};

/* ---------- compra que viaja del 4 al 24 ---------- */
const Coin: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < T(50) || t > T(62) + 0.2) return null;
  const a = cellXY(4);
  const b = cellXY(24);
  const p = easeIO(prog(t, T(50), T(60)));
  const x = lerp(a.x + 60, b.x + 60, p);
  const y = lerp(a.y + 59, b.y + 59, p) - Math.sin(p * Math.PI) * 120;
  const done = t >= T(60);
  return (
    <div style={{position: 'absolute', left: x - 70, top: y - 34, zIndex: 9, opacity: cl(spr(f, T(50), 12, 200, 0.6) * 2)}}>
      <div style={{...txt(40, 800, P.ink, 0), background: done ? P.mint : P.white, padding: '8px 20px', borderRadius: 18, boxShadow: '0 12px 22px rgba(0,0,0,0.4)'}}>{done ? '✓ $3,000' : '$3,000'}</div>
    </div>
  );
};

const Extras: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const q = t >= T(95);
  const qp = spr(f, T(95), 12, 200, 0.6);
  return (
    <>
      {q && t < T(99) + 0.9 && (
        <div style={{...center(1214), opacity: cl(qp * 2), transform: `translateY(${(1 - qp) * 30}px)`}}>
          <Chip bg={P.amber} color={P.ink} size={32}>¿CUÁL ES TU FECHA LÍMITE?</Chip>
        </div>
      )}
      {t >= T(70) && t < T(85) && (
        <div style={{...center(1214), opacity: cl(spr(f, T(77), 12, 200, 0.6) * 2)}}>
          <Chip bg={P.mint} color={P.ink} size={30}>✓ AL CORRIENTE</Chip>
        </div>
      )}
    </>
  );
};

const MOOD_AT = [
  {at: 0, mood: 'navy'},
  {at: T(70) - 0.2, mood: 'ember'},
  {at: T(85) - 0.2, mood: 'forest'},
];
const PASOS = [
  {at: T(19), label: '1 · CORTE'},
  {at: T(41), label: '2 · LÍMITE'},
  {at: T(62), label: '3 · PAGO'},
  {at: T(85), label: 'TU TURNO'},
];

export const TarjetaCalMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: P.ink}}>
    <Backdrop moods={MOOD_AT} />
    <Top />
    <Cal />
    <Coin />
    <Grain />
    <Frame serie="TARJETA · CRONOLOGÍA" total={TCAL_TOTAL} pasos={PASOS} nota="Contenido educativo, no es recomendación de inversión. Ejemplo hipotético; el plazo exacto (≈ 20 días) está en tu contrato y estado de cuenta. Fuentes: CONDUSEF, Banamex, DOF 29-dic-2022." />
    <Extras />
    <Captions groups={groups} keys={KEYS} />
    {audio && <Audio src={staticFile('tarjeta-calendario/voz_mix.wav')} />}
  </AbsoluteFill>
);

export const TarjetaCalCover: React.FC = () => (
  <AbsoluteFill style={{background: P.ink}}>
    <Backdrop moods={[{at: 0, mood: 'navy'}]} />
    <div style={{...center(230), ...txt(250, 800, P.amber, -0.04)}}>20</div>
    <div style={{...center(500)}}>
      <Chip bg="rgba(255,255,255,0.14)" size={40}>DÍAS PARA PAGAR</Chip>
    </div>
    <div style={{position: 'absolute', left: 120, top: 700, width: 840, height: 520, borderRadius: 36, background: 'linear-gradient(180deg,#FBF7EC,#EDE5D3)', boxShadow: '0 50px 90px rgba(0,0,0,0.5)'}}>
      <div style={{height: 96, borderRadius: '36px 36px 0 0', background: 'linear-gradient(180deg,#E24B4F,#B3363A)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(50, 800, '#fff', 0.05)}}>TU TARJETA</div>
      <div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center', height: 420}}>
        <div style={{background: P.amber, borderRadius: 26, padding: '20px 40px', textAlign: 'center'}}>
          <div style={txt(110, 800, P.ink, 0)}>4</div>
          <div style={txt(34, 800, P.ink, 0.1)}>CORTE</div>
        </div>
        <div style={txt(90, 800, '#8A8576', 0)}>→</div>
        <div style={{background: P.mint, borderRadius: 26, padding: '20px 40px', textAlign: 'center'}}>
          <div style={txt(110, 800, P.ink, 0)}>24</div>
          <div style={txt(34, 800, P.ink, 0.1)}>LÍMITE</div>
        </div>
      </div>
    </div>
    <Grain />
  </AbsoluteFill>
);
