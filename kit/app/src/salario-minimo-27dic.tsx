// NOTICIA · 26 dic 2026 · salario mínimo 2027 (Conasami/DOF) (agenda 1 ene) · cuenta en vivo · voz 3 · ~42 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/salario-minimo-27dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const SALMIN_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['SALARIO', 'MÍNIMO', 'DOCE', 'CINCO', 'FRONTERA', 'JORNADA', 'PISO', 'ENERO', 'PAGO', 'IMPORTA'];

const FW: React.CSSProperties = {fontFamily: FONT, fontWeight: 800};
const paper: React.CSSProperties = {borderRadius: 34, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink};
const grey = 'rgba(10,15,31,0.6)';
const GREEN_D = '#0E8F63';
const win = (t: number, a: number, b: number) => cl(prog(t, a, a + 0.15)) * (1 - cl(prog(t, b - 0.15, b)));
const useT = () => {
  const f = useCurrentFrame();
  return {f, t: f / FPS};
};
const In: React.FC<{at: number; top: number; left?: number; width?: number; children: React.ReactNode}> = ({at, top, left = 70, width = 830, children}) => {
  const {f} = useT();
  const k = spr(f, at, 13, 190, 0.6);
  return <div style={{position: 'absolute', left, width, top, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 60}px)`, textAlign: 'center', ...FW}}>{children}</div>;
};

const BG: {at: number; kind: Motif; c1: string}[] = [
  {at: 0, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[1].s - 0.1, kind: 'books', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[3].s - 0.1, kind: 'chart', c1: '#14306E'},
  {at: blocks[4].s - 0.1, kind: 'books', c1: '#1D2A3E'},
  {at: blocks[5].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[6].s - 0.1, kind: 'coins', c1: '#0C4B43'},
];
const Bg: React.FC = () => {
  const {f, t} = useT();
  const b = [...BG].reverse().find((x) => t >= x.at) ?? BG[0];
  return <TopicBg kind={b.kind} f={f} c1={b.c1} dim={0.4} />;
};

const Cap: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 36}) => (
  <div style={{fontSize: size, letterSpacing: '0.12em', color: P.mute}}>{children}</div>
);

/* 1) gancho + cierre (último fotograma = bucle) */
const Hero: React.FC = () => {
  const {t} = useT();
  const endAt = blocks[6].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[1].s - 0.25, blocks[1].s - 0.08));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center'}}>
        <Cap>SALARIO MÍNIMO GENERAL · POR DÍA</Cap>
        <div style={{fontSize: 250, lineHeight: 1.08, color: P.amber, letterSpacing: '-0.045em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,200,87,0.4)'}}>$348.12</div>
        <div style={{fontSize: 52, color: P.white}}>desde el 1 de enero de 2027</div>
      </div>
      {!end && (
        <In at={T(4)} top={900}>
          <div style={{display: 'inline-block', fontSize: 42, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px'}}>Conasami · DOF 21 dic</div>
        </In>
      )}
      {end && (
        <In at={endAt} top={880}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Ya revisaste cuánto cambia tu pago en enero?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Escríbelo en los comentarios</div>
        </In>
      )}
    </div>
  );
};

/* 2) aumento oficial */
const Aumento: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Cap>DIARIO OFICIAL · CONASAMI</Cap></In>
      <In at={T(24)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>AUMENTO AL SALARIO MÍNIMO GENERAL</div>
          <div style={{fontSize: 210, lineHeight: 1.05, color: GREEN_D, whiteSpace: 'nowrap'}}>+10.5 %</div>
        </div>
      </In>
      <In at={T(34)} top={900}>
        <div style={{fontSize: 40, color: P.white}}>Publicado el lun 21 dic 2026</div>
        <div style={{fontSize: 34, color: P.mute, marginTop: 10}}>Rige desde el 1 ene 2027</div>
      </In>
    </div>
  );
};

const Linea: React.FC<{at: number; top: number; tag: string; val: string; color: string}> = ({at, top, tag, val, color}) => (
  <In at={at} top={top} left={120} width={730}>
    <div style={{...paper, padding: '22px 14px'}}>
      <div style={{fontSize: 30, color: grey}}>{tag}</div>
      <div style={{fontSize: 100, color, whiteSpace: 'nowrap'}}>{val}</div>
    </div>
  </In>
);

/* 3) la cuenta */
const Cuenta: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={330}><Cap>LA CUENTA · POR DÍA</Cap></In>
      <Linea at={T(42)} top={420} tag="ANTES (2026)" val="$315.04" color={P.ink} />
      <Linea at={T(48)} top={720} tag="SUMA" val="+ $33.08" color={GREEN_D} />
      <Linea at={T(55)} top={1020} tag="TOTAL (2027)" val="$348.12" color={P.ink} />
    </div>
  );
};

/* 4) frontera */
const Frontera: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Cap>FRONTERA NORTE · +5 %</Cap></In>
      <Linea at={T(69)} top={430} tag="ANTES" val="$440.87" color={P.ink} />
      <Linea at={T(76)} top={760} tag="DESDE ENERO" val="$462.91" color={GREEN_D} />
      <In at={T(66)} top={1090}>
        <div style={{fontSize: 32, color: P.mute}}>Zona Libre de la Frontera Norte · por día</div>
      </In>
    </div>
  );
};

/* 5) jornada */
const Jornada: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Cap>JORNADA SEMANAL MÁXIMA · 2027</Cap></In>
      <In at={T(92)} top={430}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 200, lineHeight: 1.05, color: P.ink, whiteSpace: 'nowrap'}}>46 h</div>
          <div style={{fontSize: 36, color: grey}}>a la semana</div>
        </div>
      </In>
    </div>
  );
};

const Fila: React.FC<{at: number; top: number; tag: string; texto: string; color: string}> = ({at, top, tag, texto, color}) => (
  <In at={at} top={top}>
    <div style={{...paper, padding: '30px 34px', textAlign: 'left', borderLeft: `18px solid ${color}`}}>
      <div style={{fontSize: 34, color: grey}}>{tag}</div>
      <div style={{fontSize: 60, lineHeight: 1.15}}>{texto}</div>
    </div>
  </In>
);

/* 6) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><div style={{fontSize: 76, color: P.white}}>Para tu dinero</div></In>
      <Fila at={T(99)} top={480} tag="SI GANAS EL MÍNIMO" texto="Revisa tu primer pago de enero" color={P.amber} />
      <Fila at={T(109)} top={820} tag="ESTO FIJA EL PISO" texto="No sube todos los sueldos" color={GREEN_D} />
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Conasami, resolución publicada en el DOF (21 dic 2026) vía Expansión, La Razón y El Contribuyente. Montos por día.';

export const SalMinMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Aumento />
      <Cuenta />
      <Frontera />
      <Jornada />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 26 DIC" total={SALMIN_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('salario-minimo-27dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const SalMinCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="coins" f={0} c1="#0C4B43" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 400, textAlign: 'center', ...FW, fontSize: 84, lineHeight: 1.12, color: P.white}}>Salario mínimo</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 560, textAlign: 'center', ...FW, fontSize: 230, lineHeight: 1.05, color: P.amber, whiteSpace: 'nowrap', letterSpacing: '-0.045em'}}>$348.12</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 880, textAlign: 'center', ...FW, fontSize: 58, color: P.white}}>por día desde el<br />1 de enero de 2027</div>
      <Frame serie="NOTICIA · 26 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
