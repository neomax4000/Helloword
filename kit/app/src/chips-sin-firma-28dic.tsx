// NOTICIA · 28 dic 2026 · ley de chips sin firma de Trump (Reuters) + Wall Street a media sesión · cuenta en vivo · voz 3 · ~43 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/chips-sin-firma-28dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const CHIPSF_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['CHIPS', 'FIRMA', 'LEY', 'NVIDIA', 'REUTERS', 'CUARENTA', 'OCHENTA', 'IMPORTA', 'ENERO', 'NASDAQ'];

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
  {at: 0, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[1].s - 0.1, kind: 'search', c1: '#14306E'},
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
  const endAt = blocks[7].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[1].s - 0.25, blocks[1].s - 0.08));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 350, textAlign: 'center'}}>
        <Cap>LEY DE CHIPS DE IA · EE.UU.</Cap>
        <div style={{fontSize: 165, lineHeight: 1.1, color: P.amber, letterSpacing: '-0.04em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,200,87,0.4)'}}>SIN FIRMA</div>
        <div style={{fontSize: 56, color: P.white}}>pero se vuelve ley</div>
      </div>
      {!end && (
        <In at={T(4)} top={900}>
          <div style={{display: 'inline-block', fontSize: 42, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px'}}>Reuters · dom 27 dic</div>
        </In>
      )}
      {end && (
        <In at={endAt} top={880}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Sabes si tu ahorro sigue índices de EE.UU.?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Cuéntame en los comentarios</div>
        </In>
      )}
    </div>
  );
};

/* 2) el hecho */
const Hecho: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Cap>SEGÚN REUTERS · DOM 27 DIC</Cap></In>
      <In at={T(8)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>TRUMP</div>
          <div style={{fontSize: 96, lineHeight: 1.1, color: RED_D}}>No la firma</div>
        </div>
      </In>
      <In at={T(15)} top={800}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>SE ESPERA QUE SEA LEY</div>
          <div style={{fontSize: 84, lineHeight: 1.1, color: GREEN_D}}>a principios de enero</div>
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

/* 3) qué exige */
const Ley: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={330}><Cap>QUÉ EXIGE LA LEY</Cap></In>
      <Fila at={T(26)} top={430} tag="CONTROL" texto="Rastrear los chips avanzados" color={P.amber} />
      <Fila at={T(32)} top={760} tag="CASTIGO" texto="Multas más altas por contrabando" color={RED_D} />
      <In at={T(38)} top={1090}><div style={{fontSize: 34, color: P.mute}}>Destino vigilado: China</div></In>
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

/* 4) Nvidia */
const Nvidia: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Cap>NVIDIA · A MEDIA SESIÓN</Cap></In>
      <In at={T(45)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>ACCIÓN DE NVIDIA HOY</div>
          <div style={{fontSize: 210, lineHeight: 1.05, color: RED_D, whiteSpace: 'nowrap'}}>−2 %</div>
        </div>
      </In>
      <Linea at={T(54)} top={830} tag="VALOR DE MERCADO PERDIDO (USD)" val="≈ $75,000 M" color={RED_D} />
      <In at={T(63)} top={1110}><div style={{fontSize: 32, color: P.mute}}>Yahoo Finance · 28 dic, 11:52 a.m. CDMX · USD</div></In>
    </div>
  );
};

/* 5) índices */
const Indices: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Cap>WALL STREET · MEDIA SESIÓN</Cap></In>
      <Linea at={T(67)} top={430} tag="S&P 500" val="−0.39 %" color={RED_D} />
      <Linea at={T(76)} top={760} tag="NASDAQ" val="−0.79 %" color={RED_D} />
      <In at={T(66)} top={1090}><div style={{fontSize: 32, color: P.mute}}>Yahoo Finance · 28 dic, 11:52 a.m. CDMX</div></In>
    </div>
  );
};

/* 6) la cuenta */
const Cuenta: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><Cap>LA CUENTA · HOY</Cap></In>
      <Linea at={T(83)} top={410} tag="TU EJEMPLO" val="$10,000" color={P.ink} />
      <Linea at={T(93)} top={700} tag="CON UN ÍNDICE COMO EL S&P 500 (−0.39 %)" val="− $39" color={RED_D} />
      <Linea at={T(99)} top={990} tag="CON UN ÍNDICE COMO EL NASDAQ (−0.79 %)" val="− $79" color={RED_D} />
      <In at={T(100)} top={1250}><div style={{fontSize: 28, color: P.mute}}>Ejemplo hipotético, a media sesión</div></In>
    </div>
  );
};

/* 7) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[6].s - 0.08, blocks[7].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[6].s - 0.05} top={330}><div style={{fontSize: 76, color: P.white}}>Para tu dinero</div></In>
      <Fila at={T(106)} top={480} tag="SI TU AHORRO SIGUE ÍNDICES DE EE.UU." texto="Hoy se movió" color={P.amber} />
      <Fila at={T(117)} top={820} tag="UN SOLO DÍA" texto="No es una tendencia" color={GREEN_D} />
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Reuters (27–28 dic 2026); Al Jazeera (28 dic); Yahoo Finance, cifras a media sesión del 28 dic, 11:52 a.m. CDMX. El valor puede subir o bajar. Ejemplo hipotético.';

export const ChipsFMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Hecho />
      <Ley />
      <Nvidia />
      <Indices />
      <Cuenta />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 28 DIC" total={CHIPSF_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('chips-sin-firma-28dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const ChipsFCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="search" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 400, textAlign: 'center', ...FW, fontSize: 84, lineHeight: 1.12, color: P.white}}>La ley de chips</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 540, textAlign: 'center', ...FW, fontSize: 160, lineHeight: 1.05, color: P.amber, whiteSpace: 'nowrap', letterSpacing: '-0.04em'}}>SIN FIRMA</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 860, textAlign: 'center', ...FW, fontSize: 58, color: P.white}}>de Trump, pero<br />será ley</div>
      <Frame serie="NOTICIA · 28 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
