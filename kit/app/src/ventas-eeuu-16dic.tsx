// NOTICIA · 16 dic 2026 · Ventas minoristas de EE.UU. de noviembre (resultado) · duelo A vs B · voz 3 · ~36 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/ventas-eeuu-16dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const VENTAS_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['CERO','GASOLINERAS','DINERO','DÓLAR','MÉXICO','BANXICO','5.3%','0.7,','0.4.'];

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
const Big: React.FC<{size?: number; color?: string; children: React.ReactNode}> = ({size = 300, color = P.white, children}) => (
  <div style={{fontSize: size, lineHeight: 1.05, color, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>{children}</div>
);

/* gancho = último fotograma (bucle) */
const HeroBody: React.FC = () => (
  <>
    <Kicker>VENTAS EN TIENDAS · EE.UU. · NOV</Kicker>
    <div style={{marginTop: 50}}><Big size={340} color={P.amber}>0.0%</Big></div>
    <div style={{fontSize: 56, color: P.white, marginTop: 10}}>contra octubre</div>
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
          <div style={{fontSize: 46, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '18px 20px', margin: '0 30px'}}>¿Este año compras más<br />o menos que el pasado?</div>
        </In>
      )}
    </div>
  );
};

/* qué salió */
const Que: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}>
        <Kicker>HOY · 7:30 A.M. CDMX</Kicker>
        <div style={{...paper, padding: '24px 20px', margin: '30px 40px 0'}}>
          <div style={{fontSize: 32, color: grey}}>TOTAL DEL MES</div>
          <div style={{fontSize: 190, lineHeight: 1.05}}>0.0%</div>
          <div style={{fontSize: 34, color: grey}}>748.7 mil millones de dólares</div>
        </div>
      </In>
      <In at={T(13)} top={800}>
        <div style={{fontSize: 30, color: P.mute}}>Oficina del Censo de EE.UU., según Reuters</div>
      </In>
      <In at={T(15)} top={890}>
        <div style={{fontSize: 78, color: P.amber}}>Hay 2 historias</div>
      </In>
    </div>
  );
};

/* duelo */
const Duel: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={320}>
        <Kicker>CAMBIO EN EL MES</Kicker>
      </In>
      <In at={T(23) - 0.1} top={400} width={400}>
        <div style={{...paper, height: 560, padding: '40px 8px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 34, color: grey}}>GASOLINERAS</div>
          <div style={{fontSize: 96, marginTop: 100, color: RED_D, whiteSpace: 'nowrap', opacity: cl(prog(t, T(25) - 0.05, T(25) + 0.15))}}>▼5.3%</div>
          <div style={{fontSize: 36, color: grey, marginTop: 100}}>vendieron menos<br />dinero</div>
        </div>
      </In>
      <In at={T(36)} top={400} left={500} width={400}>
        <div style={{...paper, height: 560, padding: '40px 8px', boxSizing: 'border-box', border: `6px solid ${P.amber}`}}>
          <div style={{fontSize: 34, color: grey}}>CONSUMO BASE</div>
          <div style={{fontSize: 96, marginTop: 94, color: GREEN_D, whiteSpace: 'nowrap', opacity: cl(prog(t, T(47) - 0.05, T(47) + 0.15))}}>▲0.7%</div>
          <div style={{fontSize: 30, lineHeight: 1.25, color: grey, marginTop: 80}}>sin gasolina, autos,<br />materiales ni<br />restaurantes</div>
        </div>
      </In>
      <In at={T(34)} top={1000} width={400}>
        <div style={{fontSize: 34, lineHeight: 1.25, color: P.white}}>La gasolina bajó<br />cerca de 11 %</div>
      </In>
      <In at={T(51)} top={1000} left={500} width={400}>
        <div style={{fontSize: 34, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 0', whiteSpace: 'nowrap'}}>Se esperaba ▲0.4%</div>
      </In>
      <In at={T(53) + 0.2} top={1110}>
        <div style={{fontSize: 34, color: P.mute}}>Restaurantes ▲0.8 % · Total en 12 meses ▲6.2 %</div>
      </In>
    </div>
  );
};

/* tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}>
        <Kicker>PARA TU DINERO EN MÉXICO</Kicker>
      </In>
      <In at={T(57)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>ESTADOS UNIDOS</div>
          <div style={{fontSize: 70, lineHeight: 1.12}}>el principal<br />comprador de México</div>
        </div>
      </In>
      <In at={T(64)} top={800}>
        <div style={{...paper, padding: '30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 34, color: 'rgba(10,15,31,0.7)'}}>SI SIGUEN COMPRANDO</div>
          <div style={{fontSize: 56, lineHeight: 1.12}}>ayuda a lo que<br />les vendemos</div>
        </div>
      </In>
    </div>
  );
};

/* la otra cara + Banxico */
const Flip: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}>
        <Kicker>LA OTRA CARA</Kicker>
      </In>
      <In at={T(76)} top={410}>
        <div style={{fontSize: 64, color: P.white, lineHeight: 1.2}}>Tasas altas allá<br /><span style={{color: P.amber}}>↓</span><br />el dólar puede moverse</div>
      </In>
      <In at={T(85)} top={760}>
        <div style={{...paper, padding: '22px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: RED_D}}>MAÑANA JUE 17 · 13:00 CDMX</div>
          <div style={{fontSize: 70, lineHeight: 1.15}}>Banxico decide</div>
          <div style={{fontSize: 34, color: grey}}>la tasa en México está en 6.25 %</div>
        </div>
      </In>
      <In at={T(87)} top={1070}>
        <div style={{fontSize: 30, color: P.mute}}>No es pronóstico</div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Oficina del Censo de EE.UU. (16 dic, 7:30 CDMX) vía Reuters, Quartz y FXStreet; Banxico: Publimetro y Maya Comunicación.';

export const VentasMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Que />
      <Duel />
      <Money />
      <Flip />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 16 DIC" total={VENTAS_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('ventas-eeuu-16dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const VentasCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.15, color: P.white}}>Pero hay 2 historias</div>
      <Frame serie="NOTICIA · 16 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
