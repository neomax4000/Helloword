// NOTICIA · 1 ene 2027 · arancel de 15 % al cobre refinado desde hoy, 30 % en 2028 (Reuters) · cuenta en vivo · voz 3 · ~41 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/cobre-arancel-1ene/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const COBRE_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['COBRE', 'ARANCEL', 'QUINCE', 'TREINTA', 'REUTERS', 'COMEX', 'DIECINUEVE', 'MÉXICO', 'IMPORTA', 'HOY'];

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
  {at: 0, kind: 'coins', c1: '#5A2E12'},
  {at: blocks[1].s - 0.1, kind: 'search', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[3].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[4].s - 0.1, kind: 'chart', c1: '#14306E'},
  {at: blocks[5].s - 0.1, kind: 'books', c1: '#1D2A3E'},
  {at: blocks[6].s - 0.1, kind: 'coins', c1: '#5A2E12'},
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
      <div style={{position: 'absolute', left: 70, width: 830, top: 350, textAlign: 'center'}}>
        <Cap>ARANCEL AL COBRE · EE.UU.</Cap>
        <div style={{fontSize: 230, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.04em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,200,87,0.4)'}}>15 %</div>
        <div style={{fontSize: 64, color: P.white}}>desde hoy</div>
      </div>
      {!end && (
        <In at={T(5)} top={900}>
          <div style={{display: 'inline-block', fontSize: 42, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px'}}>1 ene 2027 · cobre refinado</div>
        </In>
      )}
      {end && (
        <In at={endAt} top={880}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Sabías que México exporta cobre?</div>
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

const Linea: React.FC<{at: number; top: number; tag: string; val: string; color: string}> = ({at, top, tag, val, color}) => (
  <In at={at} top={top} left={120} width={730}>
    <div style={{...paper, padding: '22px 14px'}}>
      <div style={{fontSize: 30, color: grey}}>{tag}</div>
      <div style={{fontSize: 100, color, whiteSpace: 'nowrap'}}>{val}</div>
    </div>
  </In>
);

/* 2) el hecho */
const Hecho: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Cap>SEGÚN REUTERS · COBRE REFINADO</Cap></In>
      <In at={T(13)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>DESDE EL 1 DE ENERO DE 2027</div>
          <div style={{fontSize: 150, lineHeight: 1.1, color: GREEN_D}}>15 %</div>
        </div>
      </In>
      <In at={T(29)} top={830}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>DESDE EL 1 DE ENERO DE 2028</div>
          <div style={{fontSize: 150, lineHeight: 1.1, color: RED_D}}>30 %</div>
        </div>
      </In>
    </div>
  );
};

/* 3) cuenta: 2027 */
const Cuenta1: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={330}><Cap>LA CUENTA · HOY</Cap></In>
      <Linea at={T(36)} top={410} tag="UN LOTE DE COBRE (USD)" val="$100" color={P.ink} />
      <In at={T(45)} top={700}><div style={{fontSize: 56, color: P.white}}>$100 × 1.15</div></In>
      <Linea at={T(50)} top={800} tag="ENTRA A EE.UU. CON 15 %" val="$115" color={GREEN_D} />
      <In at={T(52)} top={1110}><div style={{fontSize: 28, color: P.mute}}>Ejemplo hipotético, sin otros costos</div></In>
    </div>
  );
};

/* 4) cuenta: 2028 */
const Cuenta2: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Cap>LA CUENTA · 2028</Cap></In>
      <Linea at={T(53)} top={410} tag="2027 · CON 15 %" val="$115" color={GREEN_D} />
      <Linea at={T(62)} top={740} tag="2028 · CON 30 %  ($100 × 1.30)" val="$130" color={RED_D} />
      <In at={T(66)} top={1070}><div style={{fontSize: 28, color: P.mute}}>Ejemplo hipotético, sin otros costos</div></In>
    </div>
  );
};

/* 5) Comex */
const Comex: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Cap>COBRE EN COMEX · JUE 31 DIC</Cap></In>
      <In at={T(77)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>MÁXIMO DEL DÍA</div>
          <div style={{fontSize: 190, lineHeight: 1.05, color: GREEN_D, whiteSpace: 'nowrap'}}>+19 %</div>
        </div>
      </In>
      <Linea at={T(88)} top={830} tag="LUEGO, LA GANANCIA QUEDÓ EN" val="+10 %" color={P.ink} />
      <In at={T(93)} top={1110}><div style={{fontSize: 32, color: P.mute}}>Reuters · 31 dic 2026 · USD</div></In>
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
      <Fila at={T(98)} top={480} tag="COBRE REFINADO QUE COMPRA EE.UU." texto="México: uno de los 5 mayores proveedores" color={P.amber} />
      <Fila at={T(110)} top={860} tag="HOY" texto="Es noticia, no tendencia" color={GREEN_D} />
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Reuters (31 dic 2026, vía Yahoo Finance); GBM The Recap, 31 dic. Ejemplo hipotético en dólares, sin otros costos. El valor puede subir o bajar.';

export const CobreMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Hecho />
      <Cuenta1 />
      <Cuenta2 />
      <Comex />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 01 ENE" total={COBRE_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('cobre-arancel-1ene/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const CobreCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="coins" f={0} c1="#5A2E12" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 400, textAlign: 'center', ...FW, fontSize: 84, lineHeight: 1.12, color: P.white}}>Arancel al cobre</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 540, textAlign: 'center', ...FW, fontSize: 230, lineHeight: 1.05, color: P.amber, whiteSpace: 'nowrap', letterSpacing: '-0.04em'}}>15 %</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 900, textAlign: 'center', ...FW, fontSize: 58, color: P.white}}>desde hoy, y<br />30 % en 2028</div>
      <Frame serie="NOTICIA · 01 ENE" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
