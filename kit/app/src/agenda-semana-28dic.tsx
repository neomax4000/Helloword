// PREVIA · agenda semana 28 dic–1 ene · duelo A vs B (acta Fed vs desempleo) · voz 3 · ~35 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/agenda-semana-28dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const AG28_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['FECHAS','FECHA','MIÉRCOLES','JUEVES','ACTA','FED','DESEMPLEO','181','MIL','1:00','7:30','DÓLAR','CRÉDITO','PRECIOS','EMPLEO','MÉXICO','3.8','INFLACIÓN','BOLSA','3.7','3.4','TRES','0.8','7,378','DATO','DÓLAR','TASAS','MÉXICO','PCE','S&P'];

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
  {at: blocks[1].s - 0.1, kind: 'spot', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'chart', c1: '#0C4B43'},
  {at: blocks[3].s - 0.1, kind: 'spot', c1: '#5A2A3B'},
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
const HeroBody: React.FC = () => (
  <>
    <Kicker>EE.UU. · ESTA SEMANA</Kicker>
    <div style={{marginTop: 40, fontSize: 250, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>2 fechas</div>
    <div style={{fontSize: 56, color: P.white, marginTop: 10}}>mié 30 y jue 31 dic</div>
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
          <div style={{fontSize: 46, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '18px 20px', margin: '0 30px'}}>¿Cuál vas a seguir:<br />la Fed o el empleo?</div>
        </In>
      )}
    </div>
  );
};

const Card: React.FC<{b: number; kick: string; day: string; big: string; sub: string; src: string; srcAt?: number}> = ({b, kick, day, big, sub, src}) => {
  const {t} = useT();
  const o = win(t, blocks[b].s - 0.08, blocks[b + 1].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[b].s - 0.05} top={330}><Kicker>{kick}</Kicker></In>
      <In at={blocks[b].s + 0.5} top={430}>
        <div style={{...paper, padding: '36px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 44, color: grey}}>{day}</div>
          <div style={{fontSize: 150, lineHeight: 1.05, color: P.ink, whiteSpace: 'nowrap'}}>{big}</div>
          <div style={{fontSize: 40, color: grey}}>{sub}</div>
        </div>
      </In>
      <In at={blocks[b].s + 2.5} top={960}>
        <div style={{fontSize: 34, color: P.mute}}>{src}</div>
      </In>
    </div>
  );
};

const Duel: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Kicker>QUÉ MIDE CADA UNA</Kicker></In>
      <In at={blocks[3].s + 0.2} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>ACTA DE LA FED</div>
          <div style={{fontSize: 80, lineHeight: 1.08}}>lo que dijo la Fed</div>
        </div>
      </In>
      <In at={blocks[3].s + 1.9} top={700}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>DESEMPLEO</div>
          <div style={{fontSize: 80, lineHeight: 1.08}}>cómo va el empleo</div>
        </div>
      </In>
    </div>
  );
};

const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  const second = t >= blocks[5].s - 0.05;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Kicker>PARA TU DINERO EN MÉXICO</Kicker></In>
      <In at={blocks[4].s + 0.5} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>LO QUE LEAN LOS MERCADOS</div>
          <div style={{fontSize: 70, lineHeight: 1.12}}>puede mover el dólar</div>
        </div>
      </In>
      <In at={blocks[4].s + 2.6} top={760}>
        <div style={{...paper, padding: '30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 34, color: 'rgba(10,15,31,0.7)'}}>EL DÓLAR TOCA</div>
          <div style={{fontSize: 64, lineHeight: 1.12}}>tus precios y tu crédito</div>
        </div>
      </In>
      {second && (
        <In at={blocks[5].s} top={1040}>
          <div style={{fontSize: 52, lineHeight: 1.12, color: P.white}}>Lo seguro: las fechas</div>
        </In>
      )}
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Reserva Federal (federalreserve.gov), calendario dic 2026; FinanceCalendar y Newsquawk (fecha de desempleo); RTT News y StockAnalysis, 23 dic (181 mil). Horas: ET a hora de México (−1 h).';

export const Ag28Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Card b={1} kick="FECHA 1 · LA FED" day="miércoles 30 dic" big="1:00 p.m." sub="acta del 8–9 dic · hora de México" src="Fuente: Reserva Federal (federalreserve.gov)" />
      <Card b={2} kick="FECHA 2 · EMPLEO" day="jueves 31 dic" big="7:30 a.m." sub="desempleo · antes: 181 mil" src="Fuente: FinanceCalendar y Newsquawk; RTT News" />
      <Duel />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="PREVIA · 28 DIC" total={AG28_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('agenda-semana-28dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const Ag28Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.15, color: P.white}}>La Fed y el empleo, esta semana</div>
      <Frame serie="PREVIA · 28 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
