// PREVIA · 14 dic 2026 · PPI de EE.UU. de noviembre (sale 15 dic 7:30 CDMX) · duelo A vs B · voz 3 · ~31 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/ppi-previa-15dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, money, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const PPI_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['MAÑANA','FÁBRICA','BAJA','CERO','DINERO','DÓLAR','NÚMERO'];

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

// Imagen del tema detrás de cada bloque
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

/* 1) gancho (también es el último fotograma: bucle) */
const Hero: React.FC = () => {
  const {f, t} = useT();
  const endAt = blocks[6].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[1].s - 0.25, blocks[1].s - 0.08));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center'}}>
        <div style={{fontSize: 36, letterSpacing: '0.16em', color: P.mute}}>PRECIOS DE FÁBRICA · EE.UU.</div>
        <div style={{fontSize: 74, lineHeight: 1.1, color: P.white, marginTop: 20}}>MAÑANA</div>
        <div style={{fontSize: 250, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.04em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,190,60,0.3)'}}>7:30</div>
        <div style={{fontSize: 40, color: P.white, letterSpacing: '0.1em'}}>HORA DEL CENTRO DE MÉXICO</div>
      </div>
      {end && (
        <In at={endAt} top={880}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Qué número esperas tú?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Escríbelo en los comentarios</div>
        </In>
      )}
    </div>
  );
};

/* 2) qué es: fábrica → tienda */
const Que: React.FC = () => {
  const {f, t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  const k = prog(t, T(16), T(21));
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>EL PPI MIDE</div>
        <div style={{fontSize: 84, lineHeight: 1.1, color: P.white}}>lo que cuesta producir</div>
      </In>
      <In at={T(13)} top={640}>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
          <div style={{...paper, padding: '26px 30px'}}>
            <div style={{fontSize: 30, color: grey}}>PRIMERO</div>
            <div style={{fontSize: 60}}>FÁBRICA</div>
          </div>
          <div style={{fontSize: 80, color: P.amber, transform: `translateX(${lerp(-14, 14, k)}px)`}}>→</div>
          <div style={{...paper, padding: '26px 30px', opacity: 0.55 + 0.45 * k}}>
            <div style={{fontSize: 30, color: grey}}>DESPUÉS</div>
            <div style={{fontSize: 60}}>TIENDA</div>
          </div>
        </div>
      </In>
      <In at={T(14)} top={900}>
        <div style={{fontSize: 30, color: P.mute}}>Fuente: BLS · mar 15 dic, 8:30 a.m. ET = 7:30 CDMX</div>
      </In>
    </div>
  );
};

/* 3) duelo: mes pasado vs esperado */
const Duel: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={320}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>PPI · CAMBIO EN EL MES</div>
      </In>
      <In at={T(24)} top={400} width={400}>
        <div style={{...paper, padding: '24px 8px'}}>
          <div style={{fontSize: 30, letterSpacing: '0.1em', color: grey}}>OCTUBRE</div>
          <div style={{fontSize: 110, color: RED_D, whiteSpace: 'nowrap'}}>▲0.3%</div>
          <div style={{fontSize: 30, color: grey}}>en 12 meses: 6.5 %</div>
        </div>
      </In>
      <In at={T(45)} top={400} left={500} width={400}>
        <div style={{...paper, padding: '24px 8px', border: `6px solid ${P.amber}`}}>
          <div style={{fontSize: 30, letterSpacing: '0.1em', color: grey}}>NOVIEMBRE · SE ESPERA</div>
          <div style={{fontSize: 110, color: GREEN_D, whiteSpace: 'nowrap'}}>▼0.2%</div>
          <div style={{fontSize: 30, color: grey}}>consenso de analistas</div>
        </div>
      </In>
      <In at={T(51)} top={780}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <div style={{fontSize: 46, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px', whiteSpace: 'nowrap'}}>Otros esperan: 0.0 %</div>
        </div>
      </In>
      <In at={T(54)} top={940}>
        <div style={{fontSize: 56, color: P.white}}>Nadie lo sabe hasta mañana</div>
        <div style={{fontSize: 28, color: P.mute, marginTop: 22, lineHeight: 1.4}}>Consenso: Unusual Whales y ZeroHedge (13–14 dic) · 0.0 %: FactSet vía Wisevoter · Octubre: Unusual Whales y Wisevoter</div>
      </In>
    </div>
  );
};

/* 4) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>PARA TU DINERO EN MÉXICO</div>
      </In>
      <In at={T(62)} top={420}>
        <div style={{...paper, padding: '26px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 32, color: grey}}>COSTOS DE FÁBRICA EN EE.UU.</div>
          <div style={{fontSize: 62, lineHeight: 1.12}}>pueden llegar después<br />a los precios de acá</div>
        </div>
      </In>
      <In at={T(75)} top={780}>
        <div style={{...paper, padding: '26px 30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 32, color: 'rgba(10,15,31,0.7)'}}>ESE MISMO DÍA</div>
          <div style={{fontSize: 74, lineHeight: 1.12}}>el dólar puede moverse</div>
        </div>
        <div style={{fontSize: 30, color: P.mute, marginTop: 24}}>No es pronóstico: nadie sabe qué saldrá</div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: calendario BLS (PPI nov, 15 dic 8:30 ET); consenso −0.2 %: Unusual Whales (13 dic) y ZeroHedge; 0.0 %: FactSet vía Wisevoter; octubre +0.3 % y 6.5 % anual: Unusual Whales y Wisevoter.';

export const PPIMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Que />
      <Duel />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="PREVIA · 15 DIC" total={PPI_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('ppi-previa-15dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const PPICover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW, fontSize: 68, lineHeight: 1.12, color: P.white}}>Precios de fábrica<br />en EE.UU.</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 600, textAlign: 'center', ...FW, fontSize: 60, color: P.white}}>MAÑANA</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 680, textAlign: 'center', ...FW, fontSize: 250, lineHeight: 1.05, color: P.amber, whiteSpace: 'nowrap'}}>7:30</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, textAlign: 'center', ...FW, fontSize: 52, color: P.white}}>se espera ▼0.2%</div>
      <Frame serie="PREVIA · 15 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
