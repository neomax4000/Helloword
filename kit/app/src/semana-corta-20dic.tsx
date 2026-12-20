// NOTICIA · AGENDA semana 21-25 dic 2026 · duelo A vs B · voz 3 · ~37 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/semana-corta-20dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const SEMANA20_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['SEMANA','CORTA','MIÉRCOLES','3.3','TEMPRANO','DATOS','FALSO','23','OFICIALES','PIB','GASTO','DINERO','DÓLAR','MÉXICO','TASAS','7:30'];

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
    <Kicker>EE.UU. · SEMANA CORTA</Kicker>
    <div style={{marginTop: 40, fontSize: 230, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>MIÉ 23</div>
    <div style={{fontSize: 56, color: P.white, marginTop: 10}}>salen los datos · 7:30 CDMX</div>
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
          <div style={{fontSize: 46, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '18px 20px', margin: '0 30px'}}>¿Cuál dato vas<br />a seguir el miércoles?</div>
        </In>
      )}
    </div>
  );
};

const Past: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Kicker>LA SEMANA QUE PASÓ</Kicker></In>
      <In at={T(11)} top={430}>
        <div style={{...paper, padding: '40px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 44, color: grey}}>S&amp;P 500 · semana al 18 dic</div>
          <div style={{fontSize: 190, lineHeight: 1.05, color: GREEN_D}}>+3.3 %</div>
          <div style={{fontSize: 38, color: grey}}>cierre del viernes: 7,301.33</div>
        </div>
      </In>
      <In at={T(23)} top={960}>
        <div style={{fontSize: 34, color: P.mute}}>Fuente: AP (vía La Nación) y Xinhua, 18 dic</div>
      </In>
    </div>
  );
};

const Next: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={330}><Kicker>LA SEMANA QUE VIENE</Kicker></In>
      <In at={T(28)} top={420}>
        <div style={{...paper, padding: '28px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 36, color: RED_D}}>MIÉRCOLES 23 · 7:30 CDMX</div>
          <div style={{fontSize: 40, color: grey, marginTop: 6}}>Oficina de Análisis Económico (BEA)</div>
        </div>
      </In>
      <In at={T(44)} top={640}>
        <div style={{...paper, padding: '26px 30px', margin: '0 30px', border: `6px solid ${P.amber}`}}>
          <div style={{fontSize: 34, color: GREEN_D}}>DATO 1</div>
          <div style={{fontSize: 80, lineHeight: 1.08}}>Crecimiento 3T</div>
        </div>
      </In>
      <In at={T(50)} top={880}>
        <div style={{...paper, padding: '26px 30px', margin: '0 30px', border: `6px solid ${P.amber}`}}>
          <div style={{fontSize: 34, color: GREEN_D}}>DATO 2</div>
          <div style={{fontSize: 80, lineHeight: 1.08}}>Ingreso y gasto</div>
        </div>
      </In>
    </div>
  );
};

const Close: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Kicker>BOLSA DE NUEVA YORK</Kicker></In>
      <In at={T(58)} top={430}>
        <div style={{...paper, padding: '34px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 40, color: grey}}>JUEVES 24</div>
          <div style={{fontSize: 100, lineHeight: 1.08}}>cierra temprano</div>
        </div>
      </In>
      <In at={T(67)} top={800}>
        <div style={{...paper, padding: '34px 30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 40, color: 'rgba(10,15,31,0.7)'}}>VIERNES 25</div>
          <div style={{fontSize: 100, lineHeight: 1.08}}>cerrada</div>
        </div>
      </In>
      <In at={T(70)} top={1050}>
        <div style={{fontSize: 32, color: P.mute}}>Fuente: Newsquawk y Trading Economics, 18 dic</div>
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
      <In at={T(74)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>LOS DATOS DE EE.UU.</div>
          <div style={{fontSize: 70, lineHeight: 1.12}}>suelen mover</div>
        </div>
      </In>
      <In at={T(80)} top={780}>
        <div style={{...paper, padding: '30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 34, color: 'rgba(10,15,31,0.7)'}}>EN MÉXICO</div>
          <div style={{fontSize: 64, lineHeight: 1.12}}>el dólar y las tasas</div>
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
      <In at={T(95)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 40, color: RED_D}}>MIÉRCOLES 23 DE DICIEMBRE</div>
          <div style={{fontSize: 150, lineHeight: 1.05}}>7:30</div>
          <div style={{fontSize: 40, color: grey}}>a.m. CDMX · 8:30 a.m. en Nueva York</div>
        </div>
      </In>
      <In at={T(87)} top={850}>
        <div style={{fontSize: 56, color: P.white, lineHeight: 1.2}}>Sin cifras todavía<br /><span style={{color: P.amber}}>No es pronóstico</span></div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: BEA, calendario (bea.gov/news/schedule, 18 dic); AP y Xinhua, cierre 18 dic; Newsquawk y Trading Economics, calendario de la semana.';

export const Semana20Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Past />
      <Next />
      <Close />
      <Money />
      <When />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="AGENDA · 21–25 DIC" total={SEMANA20_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('semana-corta-20dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const Semana20Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.15, color: P.white}}>Una semana corta, un día clave</div>
      <Frame serie="AGENDA · 21–25 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
