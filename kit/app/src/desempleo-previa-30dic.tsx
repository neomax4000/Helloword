// PREVIA · 30 dic 2026 · solicitudes de desempleo EE.UU. del jueves 31 dic · duelo A vs B · voz 3 · ~38 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/desempleo-previa-30dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const DESEMP_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['EMPLEO', 'MAÑANA', 'MIL', 'DIFERENCIA', 'TASAS', 'DÓLAR', 'CRÉDITO', 'HORA'];

const FW: React.CSSProperties = {fontFamily: FONT, fontWeight: 800};
const paper: React.CSSProperties = {borderRadius: 34, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink};
const grey = 'rgba(10,15,31,0.6)';
const GREEN_D = '#0E8F63';
const RED_D = '#C93A3F';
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
  {at: 0, kind: 'chart', c1: '#14306E'},
  {at: blocks[1].s - 0.1, kind: 'search', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'chart', c1: '#0C4B43'},
  {at: blocks[3].s - 0.1, kind: 'chart', c1: '#1D2A3E'},
  {at: blocks[4].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[5].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[6].s - 0.1, kind: 'search', c1: '#14306E'},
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
  const endAt = blocks[7].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[1].s - 0.25, blocks[1].s - 0.08));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 350, textAlign: 'center'}}>
        <Cap>EMPLEO EN EE.UU. · PREVIA</Cap>
        <div style={{fontSize: 165, lineHeight: 1.1, color: P.amber, letterSpacing: '-0.04em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,200,87,0.4)'}}>MAÑANA</div>
        <div style={{fontSize: 56, color: P.white}}>7:30 a.m., hora de México</div>
      </div>
      {!end && (
        <In at={T(4)} top={900}>
          <div style={{display: 'inline-block', fontSize: 42, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px'}}>Desempleo · jue 31 dic</div>
        </In>
      )}
      {end && (
        <In at={endAt} top={880}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Tu crédito es de tasa variable?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Cuéntame en los comentarios</div>
        </In>
      )}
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

/* 2) qué es y cuándo */
const Dato: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Cap>EL DATO</Cap></In>
      <Fila at={T(11)} top={420} tag="QUÉ ES" texto="Solicitudes de desempleo de la semana" color={P.amber} />
      <Fila at={T(20)} top={740} tag="QUIÉN LO PUBLICA" texto="Departamento del Trabajo de EE.UU." color={GREEN_D} />
      <Fila at={T(25)} top={1020} tag="CUÁNDO" texto="Jue 31 dic · 7:30 a.m. CDMX" color={RED_D} />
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

/* 3) A: dato oficial */
const CifraA: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={330}><Cap>A · LA OFICIAL</Cap></In>
      <In at={T(39)} top={430}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>SEMANA AL 19 DIC</div>
          <div style={{fontSize: 190, lineHeight: 1.05, color: GREEN_D, whiteSpace: 'nowrap'}}>181,000</div>
          <div style={{fontSize: 36, color: grey}}>solicitudes iniciales</div>
        </div>
      </In>
      <In at={T(44)} top={1000}><div style={{fontSize: 32, color: P.mute}}>Dpto. del Trabajo EE.UU. · comunicado del 23 dic</div></In>
    </div>
  );
};

/* 4) B: lo que esperan */
const CifraB: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Cap>B · LO QUE ESPERAN</Cap></In>
      <In at={T(56)} top={430}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>SEMANA AL 26 DIC · PRONÓSTICO</div>
          <div style={{fontSize: 190, lineHeight: 1.05, color: P.ink, whiteSpace: 'nowrap'}}>185,000</div>
          <div style={{fontSize: 36, color: grey}}>solicitudes iniciales</div>
        </div>
      </In>
      <In at={T(55)} top={1000}><div style={{fontSize: 32, color: P.mute}}>Consenso de FXStreet · 26 dic</div></In>
    </div>
  );
};

/* 5) la diferencia */
const Duelo: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Cap>LA DIFERENCIA</Cap></In>
      <Linea at={T(61)} top={410} tag="A · OFICIAL, SEMANA PASADA" val="181,000" color={GREEN_D} />
      <Linea at={T(64)} top={700} tag="B · ESPERADO, SEMANA AL 26 DIC" val="185,000" color={P.ink} />
      <Linea at={T(65)} top={990} tag="B − A" val="4,000" color={RED_D} />
    </div>
  );
};

/* 6) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><div style={{fontSize: 76, color: P.white}}>Para tu dinero</div></In>
      <Fila at={T(71)} top={480} tag="EL EMPLEO" texto="Influye en lo que haga la Fed con las tasas" color={P.amber} />
      <Fila at={T(85)} top={820} tag="LAS TASAS" texto="Mueven el dólar y el costo de tu crédito" color={GREEN_D} />
    </div>
  );
};

/* 7) la hora */
const Hora: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[6].s - 0.08, blocks[7].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[6].s - 0.05} top={330}><Cap>LO SEGURO</Cap></In>
      <In at={T(104)} top={430}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>JUEVES 31 DIC · HORA DE MÉXICO</div>
          <div style={{fontSize: 200, lineHeight: 1.05, color: P.ink, whiteSpace: 'nowrap'}}>7:30</div>
          <div style={{fontSize: 36, color: grey}}>a.m. · 8:30 a.m. ET</div>
        </div>
      </In>
      <In at={T(99)} top={1000}><div style={{fontSize: 32, color: P.mute}}>Todavía no sabemos la cifra</div></In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Departamento del Trabajo de EE.UU., comunicado del 23 dic 2026 (181,000); FXStreet vía Antigua News, 26 dic (185,000, pronóstico). Hora según el calendario habitual: 8:30 a.m. ET. El valor puede subir o bajar.';

export const DesempMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Dato />
      <CifraA />
      <CifraB />
      <Duelo />
      <Money />
      <Hora />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="PREVIA · 30 DIC" total={DESEMP_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('desempleo-previa-30dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const DesempCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 400, textAlign: 'center', ...FW, fontSize: 84, lineHeight: 1.12, color: P.white}}>Empleo en EE.UU.</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 540, textAlign: 'center', ...FW, fontSize: 160, lineHeight: 1.05, color: P.amber, whiteSpace: 'nowrap', letterSpacing: '-0.04em'}}>MAÑANA</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 860, textAlign: 'center', ...FW, fontSize: 58, color: P.white}}>7:30 a.m.<br />hora de México</div>
      <Frame serie="PREVIA · 30 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
