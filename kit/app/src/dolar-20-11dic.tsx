// NOTICIA · 11 dic 2026 · el dólar pasó de $20 (reacción) · caso con personaje · voz 3 · ~42 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/dolar-20-11dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, lerp, money, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const DOLAR20_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['VEINTE', 'DIEGO', 'VENTANILLA', 'TRESCIENTOS', 'RESERVA', 'DINERO', 'RINDE', 'ABAJO'];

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
  {at: 0, kind: 'chart', c1: '#5E1D16'},
  {at: blocks[2].s - 0.1, kind: 'coins', c1: '#14306E'},
  {at: blocks[4].s - 0.1, kind: 'books', c1: '#1D2A3E'},
  {at: blocks[5].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[6].s - 0.1, kind: 'chart', c1: '#14306E'},
  {at: blocks[7].s - 0.1, kind: 'chart', c1: '#5E1D16'},
];
const Bg: React.FC = () => {
  const {f, t} = useT();
  const b = [...BG].reverse().find((x) => t >= x.at) ?? BG[0];
  return <TopicBg kind={b.kind} f={f} c1={b.c1} dim={0.4} />;
};

const Cap: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 36}) => (
  <div style={{fontSize: size, letterSpacing: '0.12em', color: P.mute}}>{children}</div>
);

const Big: React.FC = () => (
  <>
    <Cap>JUEVES 10 DIC · 1 DÓLAR</Cap>
    <div style={{fontSize: 250, lineHeight: 1.08, color: P.white, letterSpacing: '-0.045em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,107,107,0.45)'}}>$20.01</div>
    <div style={{fontSize: 44, color: P.coral}}>▲ 24 centavos en un día</div>
  </>
);

/* 1) gancho + cierre (también es el último fotograma: bucle) */
const Hero: React.FC = () => {
  const {t} = useT();
  const endAt = blocks[7].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[2].s - 0.25, blocks[2].s - 0.08));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center'}}><Big /></div>
      {!end && (
        <>
          <In at={blocks[1].s} top={790} width={400}>
            <div style={{...paper, padding: '22px 10px'}}>
              <div style={{fontSize: 28, color: grey}}>MIÉRCOLES</div>
              <div style={{fontSize: 84}}>$19.77</div>
            </div>
          </In>
          <In at={blocks[1].s + 0.2} top={790} left={500} width={400}>
            <div style={{...paper, padding: '22px 10px'}}>
              <div style={{fontSize: 28, color: grey}}>JUEVES</div>
              <div style={{fontSize: 84, color: RED_D}}>$20.01</div>
            </div>
          </In>
          <In at={T(19)} top={1000}>
            <div style={{display: 'inline-block', fontSize: 46, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px'}}>No se veía desde abril 2025</div>
            <div style={{fontSize: 28, color: P.mute, marginTop: 18}}>Cierre con datos de Banxico · La Jornada</div>
          </In>
        </>
      )}
      {end && (
        <In at={endAt} top={820}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Qué pagas tú en dólares?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Escríbelo en los comentarios</div>
        </In>
      )}
    </div>
  );
};

const Diego: React.FC = () => (
  <svg width={330} height={270} viewBox="0 0 330 270">
    <circle cx={105} cy={62} r={46} fill="#E8B48A" />
    <path d="M58 58 C58 4 152 4 152 58 C128 38 90 34 58 58z" fill="#2B1B12" />
    <circle cx={90} cy={66} r={5} fill={P.ink} />
    <circle cx={122} cy={66} r={5} fill={P.ink} />
    <path d="M90 86 q15 12 30 0" fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
    <path d="M34 240 C34 150 62 118 105 118 C148 118 176 150 176 240z" fill={P.amber} />
    <rect x={196} y={118} width={118} height={122} rx={18} fill={P.paper} />
    <path d="M228 118 v-24 a12 12 0 0 1 12 -12 h30 a12 12 0 0 1 12 12 v24" fill="none" stroke={P.paper} strokeWidth={10} />
    <rect x={222} y={118} width={12} height={122} fill={P.coral} />
    <rect x={276} y={118} width={12} height={122} fill={P.coral} />
    <circle cx={218} cy={250} r={11} fill={P.paper2} />
    <circle cx={292} cy={250} r={11} fill={P.paper2} />
  </svg>
);

/* 2) Diego y la ventanilla */
const Caso: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  const second = t >= blocks[3].s - 0.05;
  return (
    <div style={{opacity: o}}>
      {!second && (
        <>
          <In at={blocks[2].s - 0.05} top={320}>
            <Diego />
            <div style={{fontSize: 56, color: P.white}}>Diego sale de viaje</div>
          </In>
          <In at={T(30)} top={690}>
            <div style={{...paper, padding: '24px 20px', margin: '0 60px'}}>
              <div style={{fontSize: 32, color: grey}}>PRESUPUESTO</div>
              <div style={{fontSize: 80, whiteSpace: 'nowrap'}}>1,000 dólares</div>
            </div>
          </In>
          <In at={T(36)} top={950}>
            <div style={{fontSize: 40, color: P.mute}}>1,000 × $20.01 =</div>
            <div style={{fontSize: 120, color: P.white, opacity: cl(prog(t, T(37), T(38)))}}>$20,010</div>
          </In>
        </>
      )}
      {second && (
        <>
          <In at={blocks[3].s - 0.05} top={320}><Cap>LOS MISMOS 1,000 DÓLARES</Cap></In>
          <In at={blocks[3].s} top={400} width={400}>
            <div style={{...paper, padding: '24px 8px'}}>
              <div style={{fontSize: 28, color: grey}}>EN LAS NOTICIAS</div>
              <div style={{fontSize: 74}}>$20.01</div>
              <div style={{fontSize: 46, color: grey}}>$20,010</div>
            </div>
          </In>
          <In at={T(44)} top={400} left={500} width={400}>
            <div style={{...paper, padding: '24px 8px', background: P.amber}}>
              <div style={{fontSize: 28, color: grey}}>VENTANILLA</div>
              <div style={{fontSize: 74, opacity: cl(prog(t, T(52) - 0.05, T(52) + 0.2))}}>$20.33</div>
              <div style={{fontSize: 46, color: RED_D, opacity: cl(prog(t, T(52), T(54)))}}>$20,330</div>
            </div>
          </In>
          <In at={T(58)} top={720}>
            <div style={{fontSize: 210, lineHeight: 1.05, color: P.coral, whiteSpace: 'nowrap'}}>+$320</div>
            <div style={{fontSize: 48, color: P.white}}>pesos más para Diego</div>
          </In>
          <In at={T(44)} top={1080}>
            <div style={{fontSize: 28, color: P.mute}}>Venta en Banamex, jue 10 dic (Nación321) · Cada banco cobra distinto<br />Diego es un ejemplo hipotético</div>
          </In>
        </>
      )}
    </div>
  );
};

/* 3) por qué */
const Fed: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Cap>EL EMPUJÓN · ESTADOS UNIDOS</Cap></In>
      <In at={T(69)} top={420}>
        <div style={{...paper, padding: '26px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>9 DIC · LA RESERVA FEDERAL SUBIÓ SU TASA</div>
          <div style={{fontSize: 120, color: RED_D}}>4 – 4.25%</div>
        </div>
      </In>
      <In at={T(74)} top={745}>
        <div style={{fontSize: 80, lineHeight: 1, color: P.amber}}>↓</div>
        <div style={{fontSize: 60, color: P.white, lineHeight: 1.2}}>Más atractivo tener<br />dólares</div>
      </In>
      <In at={T(76)} top={980}>
        <div style={{display: 'flex', justifyContent: 'center', gap: 18}}>
          <div style={{fontSize: 38, color: P.ink, background: P.paper, borderRadius: 999, padding: '12px 26px'}}>Peso −1.22 %</div>
          <div style={{fontSize: 38, color: P.ink, background: P.paper, borderRadius: 999, padding: '12px 26px'}}>Bolsa MX −2.2 %</div>
        </div>
        <div style={{fontSize: 28, color: P.mute, marginTop: 20}}>Jueves 10 dic · La Jornada y GBM</div>
      </In>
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

/* 4) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><div style={{fontSize: 76, color: P.white}}>Para tu dinero</div></In>
      <Fila at={T(82)} top={480} tag="SI PAGAS EN DÓLARES" texto="Calcula con el precio de ventanilla" color={RED_D} />
      <Fila at={T(95)} top={750} tag="SI TE MANDAN DÓLARES" texto="Cada uno te rinde más pesos" color={GREEN_D} />
      <In at={T(99)} top={1030}>
        <div style={{fontSize: 32, color: P.mute}}>Viajes · colegiaturas · suscripciones · remesas</div>
      </In>
    </div>
  );
};

/* 5) hoy y lo que sigue */
const Hoy: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[6].s - 0.08, blocks[7].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[6].s - 0.05} top={330}><Cap>VIERNES 11 DIC · APERTURA</Cap></In>
      <In at={T(109)} top={400}>
        <div style={{fontSize: 220, lineHeight: 1.1, color: P.mint, letterSpacing: '-0.04em', whiteSpace: 'nowrap'}}>$19.91</div>
        <div style={{fontSize: 40, color: P.white}}>6:16 a.m. · Dow Jones vía Infobae</div>
      </In>
      <In at={T(118)} top={800}>
        <div style={{...paper, padding: '24px 20px', margin: '0 60px'}}>
          <div style={{fontSize: 56}}>Cambia a cada rato</div>
          <div style={{fontSize: 34, color: grey, marginTop: 8}}>Revisa el precio al momento de pagar</div>
        </div>
      </In>
      <In at={T(119) + 0.2} top={1060}>
        <div style={{fontSize: 36, color: P.amber}}>Ojo: 17 dic, Banco de México decide su tasa</div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Banxico vía La Jornada y Nación321 (10 dic); Banamex vía Nación321; GBM; Reserva Federal (9 dic); Dow Jones vía Infobae (11 dic, 6:16).';

export const Dolar20Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Caso />
      <Fed />
      <Money />
      <Hoy />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 11 DIC" total={DOLAR20_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('dolar-20-11dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const Dolar20Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#5E1D16" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 380, textAlign: 'center', ...FW, fontSize: 84, lineHeight: 1.12, color: P.white}}>El dólar pasó<br />de 20 pesos</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 640, textAlign: 'center', ...FW, fontSize: 250, lineHeight: 1.05, color: P.coral, whiteSpace: 'nowrap', letterSpacing: '-0.045em'}}>$20.01</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 940, textAlign: 'center', ...FW, fontSize: 58, color: P.white}}>y en ventanilla<br />cuesta más</div>
      <Frame serie="NOTICIA · 11 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
