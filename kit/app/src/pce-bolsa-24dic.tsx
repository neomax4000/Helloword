// NOTICIA · PCE EE.UU. nov vs bolsa · 24 dic 2026 · duelo A vs B · voz 3 · ~42 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/pce-bolsa-24dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const PCE24_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['3.8','INFLACIÓN','BOLSA','3.7','3.4','TRES','0.8','7,378','DATO','DÓLAR','TASAS','MÉXICO','PCE','S&P'];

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
  {at: blocks[1].s - 0.1, kind: 'spot', c1: '#5A2A3B'},
  {at: blocks[3].s - 0.1, kind: 'chart', c1: '#0C4B43'},
  {at: blocks[5].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[6].s - 0.1, kind: 'chart', c1: '#14306E'},
];
const Bg: React.FC = () => {
  const {f, t} = useT();
  const b = [...BG].reverse().find((x) => t >= x.at) ?? BG[0];
  return <TopicBg kind={b.kind} f={f} c1={b.c1} dim={0.4} />;
};

const Kicker: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontSize: 36, letterSpacing: '0.12em', color: P.mute}}>{children}</div>
);

/* gancho = último fotograma (bucle) */
const HeroBody: React.FC = () => (
  <>
    <Kicker>EE.UU. · INFLACIÓN NOV</Kicker>
    <div style={{marginTop: 40, fontSize: 250, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>3.8 %</div>
    <div style={{fontSize: 56, color: P.white, marginTop: 10}}>y la bolsa subió</div>
  </>
);
const Hero: React.FC = () => {
  const {t} = useT();
  const endAt = blocks[6].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[1].s - 0.25, blocks[1].s - 0.08));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center'}}><HeroBody /></div>
      {end && (
        <In at={endAt + 0.15} top={960}>
          <div style={{fontSize: 46, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '18px 20px', margin: '0 30px'}}>¿Qué dato te dice más:<br />inflación o bolsa?</div>
        </In>
      )}
    </div>
  );
};

const A1: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Kicker>DATO 1 · INFLACIÓN EE.UU.</Kicker></In>
      <In at={T(20)} top={430}>
        <div style={{...paper, padding: '36px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 42, color: grey}}>PCE noviembre · anual</div>
          <div style={{fontSize: 200, lineHeight: 1.05, color: RED_D}}>3.8 %</div>
          <div style={{fontSize: 40, color: grey}}>analistas esperaban 3.7 %</div>
        </div>
      </In>
      <In at={T(41)} top={960}>
        <div style={{fontSize: 34, color: P.mute}}>Fuente: EFE (vía El Informador), 23 dic</div>
      </In>
    </div>
  );
};

const A2: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={330}><Kicker>SIN COMIDA NI ENERGÍA</Kicker></In>
      <In at={T(52)} top={430}>
        <div style={{...paper, padding: '36px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 42, color: grey}}>PCE subyacente · anual</div>
          <div style={{fontSize: 200, lineHeight: 1.05, color: RED_D}}>3.4 %</div>
          <div style={{fontSize: 40, color: grey}}>su nivel más alto en 3 años</div>
        </div>
      </In>
      <In at={T(41)} top={960}>
        <div style={{fontSize: 34, color: P.mute}}>Fuente: EFE y Zacks (vía Yahoo Finance)</div>
      </In>
    </div>
  );
};

const B: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Kicker>DATO 2 · LA BOLSA, MISMO DÍA</Kicker></In>
      <In at={T(68)} top={430}>
        <div style={{...paper, padding: '36px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 44, color: grey}}>S&amp;P 500 · miércoles 23 dic</div>
          <div style={{fontSize: 200, lineHeight: 1.05, color: GREEN_D}}>+0.8 %</div>
          <div style={{fontSize: 40, color: grey}}>cierre: 7,378.44</div>
        </div>
      </In>
      <In at={T(85)} top={960}>
        <div style={{fontSize: 34, color: P.mute}}>Fuente: AP y EFE, 23 dic</div>
      </In>
    </div>
  );
};

const Duel: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Kicker>EL MISMO DÍA</Kicker></In>
      <In at={T(87)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>INFLACIÓN</div>
          <div style={{fontSize: 90, lineHeight: 1.08, color: RED_D}}>más alta</div>
        </div>
      </In>
      <In at={T(90)} top={680}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>BOLSA</div>
          <div style={{fontSize: 90, lineHeight: 1.08, color: GREEN_D}}>arriba</div>
        </div>
      </In>
      <In at={T(92)} top={960}>
        <div style={{...paper, padding: '26px 30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 62, lineHeight: 1.12}}>Un día no es tendencia</div>
        </div>
      </In>
    </div>
  );
};

const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><Kicker>PARA TU DINERO EN MÉXICO</Kicker></In>
      <In at={T(103)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>LA INFLACIÓN DE EE.UU.</div>
          <div style={{fontSize: 70, lineHeight: 1.12}}>se vigila para</div>
        </div>
      </In>
      <In at={T(109)} top={780}>
        <div style={{...paper, padding: '30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 34, color: 'rgba(10,15,31,0.7)'}}>EN MÉXICO</div>
          <div style={{fontSize: 64, lineHeight: 1.12}}>el dólar y las tasas</div>
        </div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: EFE (vía El Informador) y Zacks (vía Yahoo Finance), PCE nov, 23 dic; AP y EFE, cierre 23 dic. Un solo día no es tendencia.';

export const Pce24Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <A1 />
      <A2 />
      <B />
      <Duel />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 24 DIC" total={PCE24_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('pce-bolsa-24dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const Pce24Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.15, color: P.white}}>Inflación arriba, bolsa arriba</div>
      <Frame serie="NOTICIA · 24 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
