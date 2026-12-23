// NOTICIA · 23 dic 2026 · inflación 4.68 % 1.ª quincena dic (INEGI) (reacción) · cuenta en vivo · voz 3 · ~32 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/inflacion-23dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const INFL_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['INFLACIÓN', 'INEGI', 'MIL', 'PROMEDIO', 'AHORRO', 'DINERO', 'IMPORTA', 'PRECIOS'];

const FW: React.CSSProperties = {fontFamily: FONT, fontWeight: 800};
const paper: React.CSSProperties = {borderRadius: 34, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink};
const grey = 'rgba(10,15,31,0.6)';
const GREEN_D = '#0E8F63';
const RED_D = '#D22F36';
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
  {at: 0, kind: 'chart', c1: '#5E1D16'},
  {at: blocks[1].s - 0.1, kind: 'books', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'coins', c1: '#5E1D16'},
  {at: blocks[3].s - 0.1, kind: 'chart', c1: '#14306E'},
  {at: blocks[4].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[5].s - 0.1, kind: 'books', c1: '#1D2A3E'},
  {at: blocks[6].s - 0.1, kind: 'chart', c1: '#5E1D16'},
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
        <Cap>INFLACIÓN ANUAL · MÉXICO</Cap>
        <div style={{fontSize: 270, lineHeight: 1.08, color: P.coral, letterSpacing: '-0.045em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,107,107,0.45)'}}>4.68 %</div>
        <div style={{fontSize: 52, color: P.white}}>1.ª quincena de dic</div>
      </div>
      {!end && (
        <In at={T(4)} top={900}>
          <div style={{display: 'inline-block', fontSize: 42, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px'}}>Dato del INEGI · mié 23 dic</div>
        </In>
      )}
      {end && (
        <In at={endAt} top={880}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Tu ahorro rinde más que 4.68 %?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Escríbelo en los comentarios</div>
        </In>
      )}
    </div>
  );
};

/* 2) fuente */
const Fuente: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Cap>INEGI · INPC</Cap></In>
      <In at={T(10)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>1.ª QUINCENA DE DICIEMBRE 2026</div>
          <div style={{fontSize: 190, lineHeight: 1.05, color: RED_D, whiteSpace: 'nowrap'}}>4.68 %</div>
          <div style={{fontSize: 36, color: grey}}>variación anual de precios</div>
        </div>
      </In>
      <In at={T(17)} top={940}>
        <div style={{fontSize: 36, color: P.mute}}>Publicado hoy, mié 23 dic</div>
      </In>
    </div>
  );
};

const Cuenta: React.FC<{at: number; tag: string; total: string; color: string; top: number}> = ({at, tag, total, color, top}) => (
  <In at={at} top={top} left={120} width={730}>
    <div style={{...paper, padding: '24px 14px'}}>
      <div style={{fontSize: 30, color: grey}}>{tag}</div>
      <div style={{fontSize: 96, color, whiteSpace: 'nowrap'}}>{total}</div>
    </div>
  </In>
);

/* 3) la cuenta */
const Compra: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={330}><Cap>LA MISMA COMPRA</Cap></In>
      <Cuenta at={T(23)} tag="HACE UN AÑO COSTABA" total="$1,000" color={P.ink} top={430} />
      <Cuenta at={T(31)} tag="HOY CUESTA" total="$1,046.80" color={RED_D} top={800} />
      <In at={T(36)} top={1110}>
        <div style={{display: 'inline-block', fontSize: 52, color: P.ink, background: P.amber, borderRadius: 999, padding: '10px 36px'}}>1,000 × 1.0468 = $1,046.80</div>
      </In>
    </div>
  );
};

/* 4) promedio y quincena */
const Promedio: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Cap>PRECIOS AL CONSUMIDOR</Cap></In>
      <In at={T(41)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>EN 12 MESES (PROMEDIO)</div>
          <div style={{fontSize: 170, lineHeight: 1.05, color: RED_D, whiteSpace: 'nowrap'}}>+4.68 %</div>
        </div>
      </In>
      <In at={T(52)} top={800}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>SOLO EN ESTA QUINCENA</div>
          <div style={{fontSize: 170, lineHeight: 1.05, color: RED_D, whiteSpace: 'nowrap'}}>+1.02 %</div>
        </div>
      </In>
      <In at={T(60)} top={1130}>
        <div style={{fontSize: 32, color: P.mute}}>INEGI · INPC 149.754 puntos</div>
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

/* 5) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><div style={{fontSize: 76, color: P.white}}>Para tu dinero</div></In>
      <Fila at={T(64)} top={480} tag="COMPARA" texto="Lo que rinde tu ahorro vs. 4.68 %" color={P.amber} />
      <Fila at={T(74)} top={780} tag="SI RINDE MENOS" texto="Tu dinero compra menos cada año" color={RED_D} />
      <In at={T(78)} top={1060}>
        <div style={{fontSize: 32, color: P.mute}}>Cuenta de ahorro · inversión · Afore</div>
      </In>
    </div>
  );
};

/* 6) promedio nacional */
const Nacional: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={420}>
        <div style={{...paper, padding: '40px 20px', margin: '0 50px'}}>
          <div style={{fontSize: 70}}>Es un promedio nacional</div>
          <div style={{fontSize: 36, color: grey, marginTop: 12}}>Tus precios pueden ser otros</div>
        </div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuente: INEGI (INPC 1.ª quincena de dic 2026, 23 dic) vía La Razón y N+ (Foro TV). Ejemplo hipotético: 1,000 × 1.0468.';

export const InflMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Fuente />
      <Compra />
      <Promedio />
      <Money />
      <Nacional />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 23 DIC" total={INFL_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('inflacion-23dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const InflCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#5E1D16" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 400, textAlign: 'center', ...FW, fontSize: 84, lineHeight: 1.12, color: P.white}}>Inflación</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 560, textAlign: 'center', ...FW, fontSize: 250, lineHeight: 1.05, color: P.coral, whiteSpace: 'nowrap', letterSpacing: '-0.045em'}}>4.68 %</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 880, textAlign: 'center', ...FW, fontSize: 58, color: P.white}}>y tus $1,000<br />ya cuestan $1,046.80</div>
      <Frame serie="NOTICIA · 23 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
