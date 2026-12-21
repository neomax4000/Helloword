// NOTICIA · 21 dic 2026 · Anthropic entra al Nasdaq-100 (reacción) · caso con personaje · voz 3 · ~33 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/anthropic-nasdaq-21dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const ANTHNDX_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['ANTHROPIC', 'NASDAQ', 'CIEN', 'FONDO', 'DOSCIENTOS', 'TRECE', 'BAJAR', 'DINERO', 'FICHA', 'ÍNDICE', 'INVIERTE'];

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
const Sec: React.FC<{i: number; j: number; children: React.ReactNode}> = ({i, j, children}) => {
  const {t} = useT();
  const o = win(t, blocks[i].s - 0.08, blocks[j].s - 0.06);
  if (o <= 0) return null;
  return <div style={{opacity: o}}>{children}</div>;
};

const BG: {at: number; kind: Motif; c1: string}[] = [
  {at: 0, kind: 'chart', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'spot', c1: '#3B2A6B'},
  {at: blocks[4].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[5].s - 0.1, kind: 'candle', c1: '#1D2A3E'},
  {at: blocks[7].s - 0.1, kind: 'books', c1: '#14306E'},
  {at: blocks[8].s - 0.1, kind: 'chart', c1: '#14306E'},
];
const Bg: React.FC = () => {
  const {f, t} = useT();
  const b = [...BG].reverse().find((x) => t >= x.at) ?? BG[0];
  return <TopicBg kind={b.kind} f={f} c1={b.c1} dim={0.4} />;
};

const Kicker: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontSize: 36, letterSpacing: '0.1em', color: P.mute}}>{children}</div>
);

/* gancho = último fotograma (bucle) */
const HeroBody: React.FC = () => (
  <>
    <Kicker>HOY · LUNES 21 DIC</Kicker>
    <div style={{fontSize: 130, lineHeight: 1.1, marginTop: 36, color: P.white, whiteSpace: 'nowrap'}}>Anthropic</div>
    <div style={{fontSize: 60, color: P.mute}}>ENTRA AL</div>
    <div style={{fontSize: 132, lineHeight: 1.15, color: P.amber, letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}>Nasdaq-100</div>
  </>
);
const Hero: React.FC = () => {
  const {t} = useT();
  const endAt = blocks[8].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[1].s - 0.2, blocks[1].s - 0.05));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 350, textAlign: 'center'}}><HeroBody /></div>
      {!end && (
        <In at={-1} top={940}>
          <div style={{...paper, padding: '24px 20px', margin: '0 40px'}}>
            <div style={{fontSize: 46, lineHeight: 1.2}}>antes de que abriera<br />la bolsa</div>
            <div style={{fontSize: 28, color: grey, marginTop: 6}}>Comunicado de Nasdaq</div>
          </div>
        </In>
      )}
      {end && (
        <In at={endAt + 0.15} top={950}>
          <div style={{fontSize: 48, lineHeight: 1.2, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '22px 20px', margin: '0 30px'}}>¿Sabes qué empresas<br />tiene tu fondo?</div>
        </In>
      )}
    </div>
  );
};

const Lista: React.FC = () => {
  const {t} = useT();
  return (
    <Sec i={1} j={2}>
      <In at={blocks[1].s - 0.05} top={330}>
        <Kicker>¿QUÉ ES EL NASDAQ-100?</Kicker>
      </In>
      <In at={blocks[1].s} top={420}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 40px)', gap: 13, justifyContent: 'center'}}>
          {Array.from({length: 100}).map((_, n) => {
            const on = t >= blocks[1].s + n * 0.014;
            const me = n === 44 && t >= T(12);
            return <div key={n} style={{width: 40, height: 40, borderRadius: 10, background: me ? P.amber : on ? P.paper : 'rgba(255,255,255,0.14)', transform: me ? 'scale(1.35)' : undefined}} />;
          })}
        </div>
      </In>
      <In at={T(11)} top={990}>
        <div style={{fontSize: 52, color: P.white, lineHeight: 1.2}}>100 de las mayores empresas<br /></div>
      </In>
      <In at={T(17)} top={1070}>
        <div style={{display: 'inline-block', fontSize: 40, color: P.white, background: RED_D, borderRadius: 999, padding: '10px 34px'}}>SIN FINANCIERAS</div>
      </In>
      <In at={T(17) + 0.45} top={1165}>
        <div style={{fontSize: 30, color: P.mute}}>Hoy también entran GM y Hilton; sale CoreWeave</div>
      </In>
    </Sec>
  );
};

const Lucia: React.FC = () => {
  const {t, f} = useT();
  const k = spr(f, T(31) - 0.05, 9, 200, 0.6);
  const add = t >= T(40) - 0.05;
  const names = ['Apple', 'Nvidia', 'Alphabet', 'Otras'];
  return (
    <Sec i={2} j={4}>
      <In at={blocks[2].s - 0.05} top={330}>
        <Kicker>LUCÍA · CASO DE EJEMPLO</Kicker>
      </In>
      <In at={T(24)} top={420}>
        <div style={{...paper, padding: '30px 30px 34px', margin: '0 40px'}}>
          <div style={{fontSize: 56}}>SU FONDO</div>
          <div style={{fontSize: 32, color: grey}}>copia al Nasdaq-100</div>
          <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16, marginTop: 24}}>
            {names.map((n) => <div key={n} style={{fontSize: 40, background: 'rgba(10,15,31,0.1)', borderRadius: 16, padding: '12px 24px'}}>{n}</div>)}
            <div style={{fontSize: 46, background: add ? P.amber : 'transparent', border: add ? '4px solid ' + P.amber : '4px dashed rgba(10,15,31,0.3)', color: add ? P.ink : 'rgba(10,15,31,0.3)', borderRadius: 16, padding: '12px 28px'}}>+ Anthropic</div>
          </div>
        </div>
      </In>
      {t >= T(31) - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 920, textAlign: 'center', ...FW, opacity: cl(k * 2), transform: `scale(${1.5 - 0.5 * k}) rotate(-4deg)`}}>
          <div style={{display: 'inline-block', fontSize: 58, lineHeight: 1.15, color: P.white, background: GREEN_D, borderRadius: 22, padding: '18px 36px'}}>SIN COMPRAR NADA</div>
        </div>
      )}
      <In at={T(36)} top={1110}>
        <div style={{fontSize: 32, color: P.mute}}>Un fondo que replica un índice sigue sus cambios</div>
      </In>
    </Sec>
  );
};

const Dinero: React.FC = () => (
  <Sec i={4} j={5}>
    <In at={blocks[4].s - 0.05} top={330}>
      <Kicker>QUIÉN SIGUE ESE ÍNDICE</Kicker>
    </In>
    <In at={T(48)} top={440}>
      <div style={{fontSize: 250, lineHeight: 1.05, color: P.amber}}>200+</div>
      <div style={{fontSize: 56, color: P.white}}>productos de inversión</div>
    </In>
    <In at={T(52)} top={840}>
      <div style={{...paper, padding: '30px 24px', margin: '0 40px'}}>
        <div style={{fontSize: 34, color: grey}}>con más de</div>
        <div style={{fontSize: 96, lineHeight: 1.15}}>$800,000</div>
        <div style={{fontSize: 46}}>millones de dólares</div>
      </div>
    </In>
    <In at={T(52) + 0.5} top={1140}>
      <div style={{fontSize: 30, color: P.mute}}>Activos en todo el mundo · Nasdaq</div>
    </In>
  </Sec>
);

const Precio: React.FC = () => {
  const {t} = useT();
  return (
    <Sec i={5} j={7}>
      <In at={blocks[5].s - 0.05} top={330}>
        <Kicker>LA ACCIÓN DE ANTHROPIC</Kicker>
      </In>
      <In at={T(57)} top={430}>
        <div style={{...paper, padding: '22px 24px', margin: '0 40px'}}>
          <div style={{fontSize: 32, color: grey}}>COTIZA DESDE EL</div>
          <div style={{fontSize: 70}}>19 de noviembre</div>
        </div>
      </In>
      {t < blocks[6].s - 0.05 ? (
        <In at={T(62)} top={730}>
          <div style={{fontSize: 210, lineHeight: 1.1, color: P.mint}}>+13%</div>
          <div style={{fontSize: 42, color: P.white}}>casi 13% el viernes 18 dic</div>
          <div style={{fontSize: 30, color: P.mute, marginTop: 16}}>GBM y Yahoo Finance</div>
        </In>
      ) : (
        <In at={blocks[6].s - 0.05} top={730}>
          <div style={{display: 'flex', justifyContent: 'center', gap: 40}}>
            <div style={{width: 330, borderRadius: 34, background: GREEN_D, color: P.white, padding: '30px 0'}}><div style={{fontSize: 130, lineHeight: 1}}>▲</div><div style={{fontSize: 46}}>SUBE</div></div>
            <div style={{width: 330, borderRadius: 34, background: RED_D, color: P.white, padding: '30px 0'}}><div style={{fontSize: 130, lineHeight: 1}}>▼</div><div style={{fontSize: 46}}>O BAJA</div></div>
          </div>
          <div style={{fontSize: 34, color: P.white, marginTop: 30}}>Una sola acción puede moverse mucho</div>
        </In>
      )}
    </Sec>
  );
};

const Item: React.FC<{n: string; title: React.ReactNode; sub: string}> = ({n, title, sub}) => (
  <div style={{...paper, display: 'flex', alignItems: 'center', gap: 26, padding: '26px 30px', margin: '0 20px', textAlign: 'left'}}>
    <div style={{flex: '0 0 84px', height: 84, borderRadius: 999, background: GREEN_D, color: P.white, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div>
      <div style={{fontSize: 52, lineHeight: 1.15}}>{title}</div>
      <div style={{fontSize: 29, color: grey, marginTop: 6}}>{sub}</div>
    </div>
  </div>
);
const Pasos: React.FC = () => (
  <Sec i={7} j={8}>
    <In at={blocks[7].s - 0.05} top={330}>
      <Kicker>PARA TU DINERO</Kicker>
      <div style={{fontSize: 46, color: P.white, marginTop: 10}}>Si tienes un fondo</div>
    </In>
    <In at={T(82)} top={500}>
      <Item n="1" title="Abre su ficha" sub="el documento que describe el fondo" />
    </In>
    <In at={T(87)} top={730}>
      <Item n="2" title="¿Qué índice sigue?" sub="Nasdaq-100, S&P 500, IPC u otro" />
    </In>
    <In at={T(92)} top={960}>
      <Item n="3" title="¿En qué invierte?" sub="sus principales posiciones" />
    </In>
  </Sec>
);

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Nasdaq (comunicado 3 dic), GBM y Yahoo Finance (21 dic). Lucía es un ejemplo.';

export const AnthNdxMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Lista />
      <Lucia />
      <Dinero />
      <Precio />
      <Pasos />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1235} />
      <Frame serie="NOTICIA · 21 DIC" total={ANTHNDX_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('anthropic-nasdaq-21dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const AnthNdxCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 350, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 990, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.2, color: P.white}}>¿Lo tiene<br />tu fondo?</div>
      <Frame serie="NOTICIA · 21 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
