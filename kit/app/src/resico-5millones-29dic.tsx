// NOTICIA · 29 dic 2026 · RESICO tope 5 millones (DOF 13 nov; El Contribuyente + Bloomberg Línea) · mito vs realidad · voz 3 · ~37 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/resico-5millones-29dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const RESICO_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['RESICO','TOPE','FALSO','IVA','MILLONES','1%','200','DINERO'];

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
    <Kicker>RESICO · 1 ENE 2027</Kicker>
    <div style={{marginTop: 40, fontSize: 230, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>$5 mill.</div>
    <div style={{fontSize: 56, color: P.white, marginTop: 10}}>nuevo tope anual de ingresos</div>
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
          <div style={{fontSize: 46, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '18px 20px', margin: '0 30px'}}>¿Facturas como<br />persona física?</div>
        </In>
      )}
    </div>
  );
};

const Myth: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s + 1.1);
  if (o <= 0) return null;
  const strike = cl(prog(t, T(18) - 0.1, T(19) + 0.3));
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}>
        <Kicker>MITO</Kicker>
        <div style={{...paper, padding: '30px', margin: '24px 30px 0', position: 'relative'}}>
          <div style={{fontSize: 66, lineHeight: 1.15}}>«RESICO sigue en $3.5 millones»</div>
          <div style={{position: 'absolute', left: 20, top: '50%', height: 12, borderRadius: 6, background: RED_D, width: `${strike * 94}%`}} />
        </div>
      </In>
      <In at={T(18) + 0.1} top={800}>
        <Kicker>REALIDAD</Kicker>
        <div style={{...paper, padding: '26px 30px', margin: '24px 30px 0', border: `6px solid ${P.amber}`}}>
          <div style={{fontSize: 34, color: GREEN_D}}>DESDE EL 1 DE ENERO DE 2027</div>
          <div style={{fontSize: 80, lineHeight: 1.1}}>$5 millones</div>
          <div style={{fontSize: 32, color: grey}}>al año, personas físicas</div>
        </div>
      </In>
    </div>
  );
};

const Tope: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s + 1.1, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s + 1.15} top={330}><Kicker>PERSONA FÍSICA</Kicker></In>
      <In at={T(26)} top={430}>
        <div style={{...paper, padding: '36px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 38, color: grey}}>TOPE ANUAL</div>
          <div style={{fontSize: 56, color: RED_D, textDecoration: 'line-through'}}>2026: $3.5 millones</div>
          <div style={{fontSize: 92, lineHeight: 1.08}}>2027: $5 millones</div>
        </div>
      </In>
      <In at={T(31)} top={900}>
        <div style={{fontSize: 34, color: P.mute}}>Fuente: DOF 13 nov 2026 · El Contribuyente · Bloomberg Línea</div>
      </In>
    </div>
  );
};

const Tasas: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Kicker>TASA DE ISR MENSUAL</Kicker></In>
      <In at={T(47)} top={430}>
        <div style={{...paper, padding: '40px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 120, lineHeight: 1.05}}>1% a 2.5%</div>
          <div style={{fontSize: 38, color: grey, marginTop: 20}}>según lo que cobres en el mes</div>
        </div>
      </In>
      <In at={T(54)} top={900}>
        <div style={{fontSize: 34, color: P.mute}}>Sobre ingresos cobrados, sin IVA</div>
      </In>
    </div>
  );
};

const Ejemplo: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Kicker>EJEMPLO HIPOTÉTICO</Kicker></In>
      <In at={T(63)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>COBRAS EN EL MES</div>
          <div style={{fontSize: 84, lineHeight: 1.1}}>$20,000</div>
        </div>
      </In>
      <In at={T(70)} top={720}>
        <div style={{fontSize: 70, color: P.white}}>× 1% =</div>
      </In>
      <In at={T(75) - 0.2} top={830}>
        <div style={{...paper, padding: '30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 34, color: 'rgba(10,15,31,0.7)'}}>ISR DEL MES</div>
          <div style={{fontSize: 96, lineHeight: 1.1}}>$200</div>
          <div style={{fontSize: 30, color: 'rgba(10,15,31,0.7)'}}>sin contar el IVA</div>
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
      <In at={T(90)} top={430}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>SI FACTURAS COMO PERSONA FÍSICA</div>
          <div style={{fontSize: 70, lineHeight: 1.12}}>el tope de tus<br />ingresos cambió</div>
        </div>
      </In>
      <In at={T(98)} top={820}>
        <div style={{fontSize: 52, color: P.white, lineHeight: 1.2}}>Vigente desde<br /><span style={{color: P.amber}}>1 de enero de 2027</span></div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: DOF 13 nov 2026 (citado por El Contribuyente, 17 nov, y Bloomberg Línea, 25 dic). Ejemplo hipotético; consulta a tu contador.';

export const RESICOMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Myth />
      <Tope />
      <Tasas />
      <Ejemplo />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 29 DIC" total={RESICO_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('resico-5millones-29dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const RESICOCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.15, color: P.white}}>RESICO ya no es de 3.5 millones</div>
      <Frame serie="NOTICIA · 29 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
