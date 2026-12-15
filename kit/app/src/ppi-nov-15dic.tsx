// NOTICIA · 15 dic 2026 · PPI de EE.UU. de noviembre (resultado) · mito vs realidad (titular vs núcleo) · voz 3 · ~32 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/ppi-nov-15dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const PPIN_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['FÁBRICA','NÚCLEO','TITULAR','DETALLE','DINERO','DÓLAR','0.4','0.1'];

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
  {at: 0, kind: 'chart', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'spot', c1: '#3B2A6B'},
  {at: blocks[5].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[6].s - 0.1, kind: 'chart', c1: '#14306E'},
];
const Bg: React.FC = () => {
  const {f, t} = useT();
  const b = [...BG].reverse().find((x) => t >= x.at) ?? BG[0];
  return <TopicBg kind={b.kind} f={f} c1={b.c1} dim={0.4} />;
};

/* gancho = último fotograma (bucle) */
const Hero: React.FC = () => {
  const {t} = useT();
  const endAt = blocks[6].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[1].s - 0.25, blocks[1].s - 0.08));
  if (a <= 0) return null;
  const showCore = end || t >= T(4) - 0.05;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 320, textAlign: 'center'}}>
        <div style={{fontSize: 34, letterSpacing: '0.14em', color: P.mute}}>PRECIOS DE FÁBRICA · EE.UU. · NOV</div>
        <div style={{fontSize: 40, color: P.white, marginTop: 24}}>TITULAR</div>
        <div style={{fontSize: 200, lineHeight: 1.0, color: '#4FE3A6', letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>▼0.1%</div>
      </div>
      {showCore && (
        <In at={end ? endAt : T(4) - 0.05} top={760}>
          <div style={{fontSize: 40, color: P.white}}>NÚCLEO</div>
          <div style={{fontSize: 200, lineHeight: 1.0, color: P.amber, letterSpacing: '-0.03em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,190,60,0.3)'}}>▲0.4%</div>
        </In>
      )}
      {end && (
        <In at={endAt + 0.15} top={1030}>
          <div style={{fontSize: 42, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '16px 20px', margin: '0 40px'}}>¿Tú miras el titular o el detalle?</div>
        </In>
      )}
    </div>
  );
};

/* qué se publicó */
const Que: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>HOY · 7:30 A.M. CDMX</div>
        <div style={{fontSize: 80, lineHeight: 1.1, color: P.white}}>Lo que cuesta producir<br />en Estados Unidos</div>
      </In>
      <In at={T(12)} top={760}>
        <div style={{...paper, padding: '26px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 32, color: grey}}>PPI · NOVIEMBRE</div>
          <div style={{fontSize: 56, lineHeight: 1.12}}>Oficina de Estadísticas<br />Laborales (BLS)</div>
        </div>
      </In>
      <In at={T(20)} top={1000}>
        <div style={{fontSize: 30, color: P.mute}}>Dato oficial publicado mar 15 dic, 8:30 a.m. ET</div>
      </In>
    </div>
  );
};

/* mito vs realidad */
const Duel: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={320}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>CAMBIO EN EL MES</div>
      </In>
      <In at={T(26)} top={400} width={400}>
        <div style={{...paper, padding: '24px 8px'}}>
          <div style={{fontSize: 30, letterSpacing: '0.1em', color: grey}}>TITULAR</div>
          <div style={{fontSize: 96, color: GREEN_D, whiteSpace: 'nowrap'}}>▼0.1%</div>
          <div style={{fontSize: 30, color: grey}}>todo incluido</div>
        </div>
      </In>
      <In at={T(37)} top={400} left={500} width={400}>
        <div style={{...paper, padding: '24px 8px', border: `6px solid ${P.amber}`}}>
          <div style={{fontSize: 30, letterSpacing: '0.1em', color: grey}}>NÚCLEO</div>
          <div style={{fontSize: 96, color: RED_D, whiteSpace: 'nowrap'}}>▲0.4%</div>
          <div style={{fontSize: 30, color: grey}}>sin alimentos, energía ni comercio</div>
        </div>
      </In>
      <In at={T(49)} top={800}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <div style={{fontSize: 46, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px', whiteSpace: 'nowrap'}}>Se esperaba: ▲0.2%</div>
        </div>
      </In>
      <In at={T(52)} top={930}>
        <div style={{fontSize: 56, color: P.white}}>El doble de lo esperado</div>
      </In>
    </div>
  );
};

/* en un año */
const Year: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  const n = lerp(0, 5.7, cl(prog(t, T(56) - 0.2, T(58) + 0.3)));
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>EN 12 MESES</div>
      </In>
      <In at={T(55)} top={420}>
        <div style={{fontSize: 260, lineHeight: 1.0, color: P.white, letterSpacing: '-0.04em', whiteSpace: 'nowrap'}}>{n.toFixed(1)}%</div>
      </In>
      <In at={T(61)} top={800}>
        <div style={{fontSize: 52, color: P.amber}}>menos de lo esperado</div>
        <div style={{fontSize: 28, color: P.mute, marginTop: 14}}>cifra sin ajuste estacional</div>
      </In>
    </div>
  );
};

/* tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>PARA TU DINERO EN MÉXICO</div>
      </In>
      <In at={T(70)} top={420}>
        <div style={{...paper, padding: '26px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 32, color: grey}}>SI PRODUCIR ALLÁ SIGUE CARO</div>
          <div style={{fontSize: 62, lineHeight: 1.12}}>puede llegar después<br />a los precios de acá</div>
        </div>
      </In>
      <In at={T(82)} top={780}>
        <div style={{...paper, padding: '26px 30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 32, color: 'rgba(10,15,31,0.7)'}}>Y TAMBIÉN</div>
          <div style={{fontSize: 74, lineHeight: 1.12}}>el dólar puede moverse</div>
        </div>
        <div style={{fontSize: 30, color: P.mute, marginTop: 24}}>No es pronóstico</div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: BLS (PPI nov, 15 dic, 8:30 ET) vía Quartz, Yahoo Finance y Political.org; núcleo = sin alimentos, energía ni servicios de comercio; esperado 0.2 %: Quartz y Political.org.';

export const PPINMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Que />
      <Duel />
      <Year />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 15 DIC" total={PPIN_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('ppi-nov-15dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const PPINCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.12, color: P.white}}>Precios de fábrica<br />en EE.UU.</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 560, textAlign: 'center', ...FW, fontSize: 40, color: P.white}}>TITULAR</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 610, textAlign: 'center', ...FW, fontSize: 190, lineHeight: 1.0, color: '#4FE3A6', whiteSpace: 'nowrap'}}>▼0.1%</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 860, textAlign: 'center', ...FW, fontSize: 40, color: P.white}}>NÚCLEO</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 910, textAlign: 'center', ...FW, fontSize: 190, lineHeight: 1.0, color: P.amber, whiteSpace: 'nowrap'}}>▲0.4%</div>
      <Frame serie="NOTICIA · 15 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
