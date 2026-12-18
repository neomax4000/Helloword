// NOTICIA · AGENDA 23 dic 2026 · dos datos oficiales de EE.UU. (BEA) · mito vs realidad · voz 3 · ~37 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/agenda-23dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const AGENDA23_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['DATOS','FALSO','23','OFICIALES','PIB','GASTO','DINERO','DÓLAR','MÉXICO','TASAS','7:30'];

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
  {at: blocks[1].s - 0.1, kind: 'spot', c1: '#3B2A6B'},
  {at: blocks[4].s - 0.1, kind: 'coins', c1: '#0C4B43'},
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
    <Kicker>EE.UU. · MIÉRCOLES 23 DIC</Kicker>
    <div style={{marginTop: 40, fontSize: 250, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>2 datos</div>
    <div style={{fontSize: 56, color: P.white, marginTop: 10}}>7:30 a.m. hora de México</div>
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
          <div style={{fontSize: 46, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '18px 20px', margin: '0 30px'}}>¿Cuál de los dos<br />datos vas a seguir?</div>
        </In>
      )}
    </div>
  );
};

/* mito vs realidad */
const Myth: React.FC = () => {
  const {f, t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  const strike = cl(prog(t, T(14) - 0.1, T(14) + 0.25));
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}>
        <Kicker>MITO</Kicker>
        <div style={{...paper, padding: '30px', margin: '24px 30px 0', position: 'relative'}}>
          <div style={{fontSize: 66, lineHeight: 1.15}}>«En Navidad el dinero descansa»</div>
          <div style={{position: 'absolute', left: 20, top: '50%', height: 12, borderRadius: 6, background: RED_D, width: `${strike * 94}%`}} />
        </div>
      </In>
      <In at={T(16) - 0.1} top={800}>
        <Kicker>REALIDAD</Kicker>
        <div style={{...paper, padding: '26px 30px', margin: '24px 30px 0', border: `6px solid ${P.amber}`}}>
          <div style={{fontSize: 34, color: GREEN_D}}>MIÉ 23 DIC · 7:30 CDMX</div>
          <div style={{fontSize: 74, lineHeight: 1.1}}>2 cifras oficiales</div>
          <div style={{fontSize: 32, color: grey}}>de la oficina de análisis económico (BEA)</div>
        </div>
      </In>
    </div>
  );
};

const Card: React.FC<{n: string; title: string; sub: string; at: number; s: number; e: number}> = ({n, title, sub, at, s, e}) => {
  const {t} = useT();
  const o = win(t, s - 0.08, e - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={s - 0.05} top={330}><Kicker>DATO {n} DE 2</Kicker></In>
      <In at={at} top={430}>
        <div style={{...paper, padding: '40px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 96, lineHeight: 1.08}}>{title}</div>
          <div style={{fontSize: 38, color: grey, marginTop: 24}}>{sub}</div>
        </div>
      </In>
      <In at={at + 0.5} top={900}>
        <div style={{fontSize: 34, color: P.mute}}>Fuente: BEA, calendario oficial</div>
      </In>
    </div>
  );
};

const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Kicker>PARA TU DINERO EN MÉXICO</Kicker></In>
      <In at={T(58)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>ESTADOS UNIDOS</div>
          <div style={{fontSize: 70, lineHeight: 1.12}}>el principal<br />comprador de México</div>
        </div>
      </In>
      <In at={T(65)} top={800}>
        <div style={{...paper, padding: '30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 34, color: 'rgba(10,15,31,0.7)'}}>LO QUE GASTEN PUEDE MOVER</div>
          <div style={{fontSize: 64, lineHeight: 1.12}}>las tasas y el dólar</div>
        </div>
      </In>
    </div>
  );
};

const When: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><Kicker>LO OFICIAL</Kicker></In>
      <In at={T(83)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 40, color: RED_D}}>MIÉRCOLES 23 DE DICIEMBRE</div>
          <div style={{fontSize: 150, lineHeight: 1.05}}>7:30</div>
          <div style={{fontSize: 40, color: grey}}>a.m. CDMX · 8:30 a.m. en Nueva York</div>
        </div>
      </In>
      <In at={T(77)} top={850}>
        <div style={{fontSize: 56, color: P.white, lineHeight: 1.2}}>Sin cifras todavía<br /><span style={{color: P.amber}}>No es pronóstico</span></div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuente: BEA, calendario de publicaciones (bea.gov/news/schedule, consultado 18 dic); BLS: sin publicaciones 21–24 dic.';

export const Agenda23Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Myth />
      <Card n="1" title="PIB 3T" sub="crecimiento de la economía, tercera estimación" at={T(27)} s={blocks[2].s} e={blocks[3].s} />
      <Card n="2" title="Ingreso y gasto" sub="personal de noviembre: lo que ganan y gastan" at={T(39)} s={blocks[3].s} e={blocks[4].s} />
      <Money />
      <When />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="PREVIA · 23 DIC" total={AGENDA23_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('agenda-23dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const Agenda23Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.15, color: P.white}}>Navidad no frena el dinero</div>
      <Frame serie="PREVIA · 23 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
