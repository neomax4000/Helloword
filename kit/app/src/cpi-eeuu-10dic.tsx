// NOTICIA · 10 dic 2026 · CPI de EE.UU. de noviembre (reacción) · cronología · voz 3 · ~37 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/cpi-eeuu-10dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, money, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const CPI_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['BAJARON', 'ARRIBA', 'GASOLINA', 'MÉXICO', 'DINERO', 'MENOS', 'BANCO', 'COMPLETO'];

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
  {at: blocks[2].s - 0.1, kind: 'spot', c1: '#5E1D16'},
  {at: blocks[3].s - 0.1, kind: 'chart', c1: '#0C4B43'},
  {at: blocks[4].s - 0.1, kind: 'coins', c1: '#3B2A6B'},
  {at: blocks[6].s - 0.1, kind: 'books', c1: '#1D2A3E'},
  {at: blocks[7].s - 0.1, kind: 'chart', c1: '#14306E'},
];
const Bg: React.FC = () => {
  const {f, t} = useT();
  const b = [...BG].reverse().find((x) => t >= x.at) ?? BG[0];
  return <TopicBg kind={b.kind} f={f} c1={b.c1} dim={0.4} />;
};

/* 1) gancho + mes vs año (también es el último fotograma: bucle) */
const Hero: React.FC = () => {
  const {f, t} = useT();
  const endAt = blocks[7].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[2].s - 0.25, blocks[2].s - 0.08));
  if (a <= 0) return null;
  const kYear = spr(f, T(17), 12, 200, 0.6);
  const showYear = !end && t >= T(17) - 0.05;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center'}}>
        <div style={{fontSize: 36, letterSpacing: '0.16em', color: P.mute}}>PRECIOS EN EE.UU. · NOVIEMBRE</div>
        <div style={{fontSize: 230, lineHeight: 1.08, color: P.mint, letterSpacing: '-0.04em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(53,224,161,0.35)'}}>▼0.1%</div>
        <div style={{fontSize: 46, color: P.white, letterSpacing: '0.1em'}}>EN EL MES</div>
      </div>
      {showYear && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 770, textAlign: 'center', opacity: cl(kYear * 2), transform: `scale(${lerp(1.35, 1, kYear)})`}}>
          <div style={{...paper, padding: '20px 24px 26px', margin: '0 70px'}}>
            <div style={{fontSize: 34, letterSpacing: '0.14em', color: grey}}>PERO EN 12 MESES</div>
            <div style={{fontSize: 150, lineHeight: 1.05, color: RED_D}}>▲3.7%</div>
          </div>
          <div style={{fontSize: 30, color: P.mute, marginTop: 20}}>Sin comida ni energía: 2.9 % anual · Fuente: BLS</div>
        </div>
      )}
      {end && (
        <In at={endAt} top={800}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Qué sentiste más caro este año?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Escríbelo en los comentarios</div>
        </In>
      )}
    </div>
  );
};

const Pump: React.FC = () => (
  <svg width={150} height={170} viewBox="0 0 150 170">
    <rect x={14} y={14} width={86} height={142} rx={14} fill={P.paper} />
    <rect x={28} y={30} width={58} height={44} rx={8} fill={P.ink} />
    <rect x={4} y={150} width={106} height={16} rx={6} fill={P.paper2} />
    <path d="M100 70 h16 a10 10 0 0 1 10 10 v46 a9 9 0 0 0 18 0 V58 l-22 -24" fill="none" stroke={P.paper} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M57 90 c-14 20 -20 28 -20 37 a20 20 0 0 0 40 0 c0 -9 -6 -17 -20 -37z" fill={P.amber} />
  </svg>
);

/* 2) gasolina */
const Gas: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={320}>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
          <Pump />
          <div style={{fontSize: 80, color: P.white}}>Gasolina</div>
        </div>
      </In>
      <In at={T(32)} top={520} width={400}>
        <div style={{...paper, padding: '24px 10px'}}>
          <div style={{fontSize: 30, letterSpacing: '0.12em', color: grey}}>EN EL MES</div>
          <div style={{fontSize: 104, color: GREEN_D, whiteSpace: 'nowrap'}}>▼8.6%</div>
        </div>
      </In>
      <In at={T(43)} top={520} left={500} width={400}>
        <div style={{...paper, padding: '24px 10px'}}>
          <div style={{fontSize: 30, letterSpacing: '0.12em', color: grey}}>EN UN AÑO</div>
          <div style={{fontSize: 104, color: RED_D, whiteSpace: 'nowrap'}}>▲22%</div>
        </div>
      </In>
      <In at={T(46)} top={830}>
        <div style={{fontSize: 34, letterSpacing: '0.12em', color: P.mute, marginBottom: 18}}>COMIDA EN EE.UU.</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 20}}>
          <div style={{fontSize: 44, color: P.ink, background: P.amber, borderRadius: 999, padding: '12px 32px'}}>+0.5 % mes</div>
          <div style={{fontSize: 44, color: P.ink, background: P.amber, borderRadius: 999, padding: '12px 32px'}}>+3.4 % año</div>
        </div>
        <div style={{fontSize: 28, color: P.mute, marginTop: 24}}>Fuente: BLS, 10 dic, 7:30 CDMX</div>
      </In>
    </div>
  );
};

/* 3) México */
const Mx: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>MÉXICO · INFLACIÓN ANUAL</div>
        <div style={{fontSize: 220, lineHeight: 1.1, color: P.white, letterSpacing: '-0.04em', whiteSpace: 'nowrap'}}>3.88%</div>
      </In>
      <In at={T(57)} top={680}>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
          <div style={{...paper, padding: '16px 34px'}}>
            <div style={{fontSize: 28, color: grey}}>OCTUBRE</div>
            <div style={{fontSize: 62}}>3.75%</div>
          </div>
          <div style={{fontSize: 70, color: P.coral}}>→</div>
          <div style={{...paper, padding: '16px 34px'}}>
            <div style={{fontSize: 28, color: grey}}>NOVIEMBRE</div>
            <div style={{fontSize: 62, color: RED_D}}>3.88%</div>
          </div>
        </div>
      </In>
      <In at={T(61)} top={920}>
        <div style={{fontSize: 52, color: P.white}}>Solo en noviembre: <span style={{color: P.amber}}>+0.78 %</span></div>
        <div style={{fontSize: 28, color: P.mute, marginTop: 22}}>Fuente: INEGI, publicado el 9 dic</div>
      </In>
    </div>
  );
};

/* 4) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  const n = lerp(1000, 1039, prog(t, T(78), T(82) + 0.2));
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>LO MISMO, EN PROMEDIO</div>
      </In>
      <In at={T(72)} top={410} width={390}>
        <div style={{...paper, padding: '24px 8px'}}>
          <div style={{fontSize: 30, color: grey}}>HACE UN AÑO</div>
          <div style={{fontSize: 92}}>$1,000</div>
        </div>
      </In>
      <In at={T(77)} top={410} left={510} width={390}>
        <div style={{...paper, padding: '24px 8px'}}>
          <div style={{fontSize: 30, color: grey}}>HOY ≈</div>
          <div style={{fontSize: 92, color: RED_D}}>{money(n)}</div>
        </div>
      </In>
      <In at={T(83)} top={665}>
        <div style={{fontSize: 30, color: P.mute, lineHeight: 1.45}}>$1,000 × 1.0388 = $1,038.80<br />Cada producto cambia distinto</div>
      </In>
      <In at={blocks[5].s} top={800}>
        <div style={{...paper, padding: '26px 30px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>SI TU AHORRO CRECIÓ</div>
          <div style={{fontSize: 70, lineHeight: 1.12}}>menos de 3.88 %</div>
          <div style={{fontSize: 56, color: RED_D, marginTop: 8, opacity: cl(prog(t, T(92), T(93)))}}>hoy compra menos</div>
        </div>
      </In>
    </div>
  );
};

/* 5) lo que sigue: cronología */
const Row: React.FC<{at: number; top: number; fecha: string; texto: string; dato: string; on?: boolean}> = ({at, top, fecha, texto, dato, on}) => (
  <In at={at} top={top}>
    <div style={{...paper, display: 'flex', alignItems: 'center', gap: 22, padding: '20px 24px', textAlign: 'left', ...(on ? {background: P.amber} : {})}}>
      <div style={{width: 170, fontSize: 40, lineHeight: 1.1, textAlign: 'center'}}>{fecha}</div>
      <div style={{flex: 1, borderLeft: '5px solid rgba(10,15,31,0.25)', paddingLeft: 22}}>
        <div style={{fontSize: 32, color: grey}}>{texto}</div>
        <div style={{fontSize: 52, lineHeight: 1.15}}>{dato}</div>
      </div>
    </div>
  </In>
);
const Next: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[6].s - 0.08, blocks[7].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[6].s - 0.05} top={330}>
        <div style={{fontSize: 36, letterSpacing: '0.14em', color: P.mute}}>LO QUE SIGUE</div>
      </In>
      <Row at={blocks[6].s} top={410} fecha="9 DIC ✓" texto="La Fed (EE.UU.) subió su tasa" dato="4 – 4.25 %" />
      <Row at={blocks[6].s + 0.15} top={590} fecha="10 DIC ✓" texto="Inflación anual EE.UU." dato="3.7 %" />
      <Row at={T(99)} top={770} fecha="17 DIC 13:00" texto="Banco de México decide su tasa" dato="Hoy: 6.25 %" on />
      <In at={T(107)} top={990}>
        <div style={{fontSize: 34, color: P.mute}}>Hora del centro de México</div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: BLS, CPI nov 2026 (10 dic); mensual ajustado por temporada. INEGI vía El Contribuyente e Investing (9 dic). Banxico 17 dic: Calcu y Maya Comunicación.';

export const CPIMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Gas />
      <Mx />
      <Money />
      <Next />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 10 DIC" total={CPI_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('cpi-eeuu-10dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const CPICover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW, fontSize: 68, lineHeight: 1.12, color: P.white}}>Precios en EE.UU.:<br />¿de verdad bajaron?</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 560, textAlign: 'center', ...FW, fontSize: 220, lineHeight: 1.05, color: P.mint, whiteSpace: 'nowrap'}}>▼0.1%</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 800, textAlign: 'center', ...FW, fontSize: 60, color: P.white}}>en el mes</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 900, textAlign: 'center', ...FW, fontSize: 130, color: P.coral}}>▲3.7%</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 1070, textAlign: 'center', ...FW, fontSize: 60, color: P.white}}>en un año</div>
      <Frame serie="NOTICIA · 10 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
