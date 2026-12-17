// NOTICIA · 17 dic 2026 · Banxico deja la tasa en 6.25 % (reacción) · caso con personaje · voz 3 · ~37 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/banxico-17dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const BANXICO17_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['BANXICO', 'QUIETA', 'PAOLA', 'PROLONGADO', 'PRONTO', 'CUATRO', 'SUBIRLA', 'DINERO', 'TOTAL', 'PRECIOS'];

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
  {at: blocks[4].s - 0.1, kind: 'books', c1: '#1D2A3E'},
  {at: blocks[6].s - 0.1, kind: 'coins', c1: '#0C4B43'},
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
    <Kicker>TASA DE BANXICO · HOY 13:00</Kicker>
    <div style={{fontSize: 265, lineHeight: 1.05, marginTop: 40, color: P.amber, letterSpacing: '-0.04em', whiteSpace: 'nowrap'}}>6.25%</div>
    <div style={{fontSize: 72, color: P.white, marginTop: 6}}>SE QUEDA IGUAL</div>
  </>
);
const Hero: React.FC = () => {
  const {t} = useT();
  const endAt = blocks[8].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[2].s - 0.25, blocks[2].s - 0.08));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 350, textAlign: 'center'}}><HeroBody /></div>
      {!end && (
        <>
          <In at={T(15)} top={890}>
            <div style={{...paper, padding: '26px 24px', margin: '0 30px'}}>
              <div style={{fontSize: 30, color: grey}}>SEGÚN BANXICO, DEJARLA AHÍ</div>
              <div style={{fontSize: 54, lineHeight: 1.15}}>“por un tiempo<br />prolongado”</div>
            </div>
          </In>
          <In at={T(15) + 0.3} top={1130}>
            <div style={{fontSize: 28, color: P.mute}}>Excélsior y Bloomberg Línea · 17 dic</div>
          </In>
        </>
      )}
      {end && (
        <In at={endAt + 0.15} top={920}>
          <div style={{fontSize: 48, lineHeight: 1.2, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '22px 20px', margin: '0 30px'}}>¿Estás esperando que<br />bajen las tasas?</div>
        </In>
      )}
    </div>
  );
};

const Car: React.FC = () => (
  <svg width={460} height={220} viewBox="0 0 460 220">
    <path d="M30,160 L40,112 Q48,96 70,94 L130,88 L180,38 Q190,28 206,28 L302,28 Q318,28 330,40 L378,92 L416,102 Q436,108 436,130 L436,160 Z" fill={P.sky} />
    <path d="M160,88 L200,46 L244,46 L244,88 Z M262,46 L310,46 L350,88 L262,88 Z" fill={P.ink} opacity={0.75} />
    <circle cx={122} cy={166} r={40} fill={P.ink} stroke={P.paper} strokeWidth={12} />
    <circle cx={348} cy={166} r={40} fill={P.ink} stroke={P.paper} strokeWidth={12} />
  </svg>
);

const Paola: React.FC = () => {
  const {t, f} = useT();
  const k = spr(f, T(38) - 0.05, 9, 200, 0.6);
  return (
    <Sec i={2} j={4}>
      <In at={blocks[2].s - 0.05} top={330}>
        <Kicker>PAOLA · CASO DE EJEMPLO</Kicker>
        <div style={{marginTop: 40, display: 'flex', justifyContent: 'center'}}><Car /></div>
      </In>
      <In at={T(29)} top={720}>
        <div style={{...paper, padding: '26px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 32, color: grey}}>SU PLAN</div>
          <div style={{fontSize: 56, lineHeight: 1.18}}>“Cuando baje la tasa,<br />pido el crédito”</div>
        </div>
      </In>
      {t >= T(38) - 0.05 && (
        <div style={{position: 'absolute', left: 70, width: 830, top: 990, textAlign: 'center', ...FW, opacity: cl(k * 2), transform: `scale(${1.5 - 0.5 * k}) rotate(-4deg)`}}>
          <div style={{display: 'inline-block', fontSize: 62, lineHeight: 1.15, color: P.white, background: RED_D, borderRadius: 22, padding: '18px 36px'}}>NO DES LA BAJA<br />POR HECHO</div>
        </div>
      )}
    </Sec>
  );
};

const Vote: React.FC = () => {
  const {t} = useT();
  return (
    <Sec i={4} j={5}>
      <In at={blocks[4].s - 0.05} top={330}>
        <Kicker>ASÍ VOTÓ LA JUNTA</Kicker>
      </In>
      <In at={blocks[4].s} top={430}>
        <div style={{display: 'flex', justifyContent: 'center', gap: 22}}>
          {[0, 1, 2, 3, 4].map((n) => {
            const on = n < 4 ? t >= T(50) + n * 0.08 : t >= T(55);
            return (
              <div key={n} style={{width: 140, height: 140, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 74, color: P.ink, background: !on ? 'rgba(255,255,255,0.18)' : n < 4 ? P.paper : P.amber}}>{on ? (n < 4 ? '=' : '▲') : ''}</div>
            );
          })}
        </div>
      </In>
      <In at={T(50)} top={640}>
        <div style={{...paper, padding: '24px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 110, lineHeight: 1.1}}>4</div>
          <div style={{fontSize: 44, color: grey}}>por dejarla en 6.25%</div>
        </div>
      </In>
      <In at={T(55)} top={920}>
        <div style={{...paper, padding: '24px 20px', margin: '0 40px', background: P.amber}}>
          <div style={{fontSize: 110, lineHeight: 1.1}}>1</div>
          <div style={{fontSize: 44}}>por subirla a 6.50%</div>
          <div style={{fontSize: 28, color: 'rgba(10,15,31,0.65)'}}>Subgobernador Jonathan Heath</div>
        </div>
      </In>
    </Sec>
  );
};

const Infl: React.FC = () => {
  const {t} = useT();
  const bar = (v: string, label: string, h: number, color: string, p: number, left: number) => (
    <div style={{position: 'absolute', left, width: 340, top: 0, height: 560}}>
      <div style={{position: 'absolute', bottom: 60, left: 20, right: 20, height: h * p, background: color, borderRadius: '24px 24px 0 0'}} />
      <div style={{position: 'absolute', bottom: 74 + h * p, left: 0, right: 0, fontSize: 96, color: P.white, textAlign: 'center', opacity: cl(p * 2)}}>{v}</div>
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, fontSize: 36, color: P.mute, textAlign: 'center'}}>{label}</div>
    </div>
  );
  return (
    <Sec i={5} j={6}>
      <In at={blocks[5].s - 0.05} top={330}>
        <Kicker>PREVISIÓN DE BANXICO</Kicker>
        <div style={{fontSize: 44, color: P.white, marginTop: 10}}>Inflación · 4.º trimestre 2026</div>
      </In>
      <In at={blocks[5].s} top={520}>
        <div style={{position: 'relative', height: 560}}>
          {bar('3.7%', 'ANTES', 300, 'rgba(255,255,255,0.35)', cl(prog(t, T(70), T(70) + 0.4)), 60)}
          {bar('4.0%', 'AHORA', 380, P.amber, cl(prog(t, T(62) - 0.05, T(62) + 0.4)), 430)}
        </div>
      </In>
      <In at={T(68)} top={1120}>
        <div style={{fontSize: 30, color: P.mute}}>Inflación anual promedio prevista, oct–dic</div>
      </In>
    </Sec>
  );
};

const Item: React.FC<{n: string; title: React.ReactNode; sub: string}> = ({n, title, sub}) => (
  <div style={{...paper, display: 'flex', alignItems: 'center', gap: 26, padding: '28px 30px', margin: '0 20px', textAlign: 'left'}}>
    <div style={{flex: '0 0 84px', height: 84, borderRadius: 999, background: GREEN_D, color: P.white, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div>
      <div style={{fontSize: 52, lineHeight: 1.15}}>{title}</div>
      <div style={{fontSize: 29, color: grey, marginTop: 6}}>{sub}</div>
    </div>
  </div>
);
const Money: React.FC = () => (
  <Sec i={6} j={8}>
    <In at={blocks[6].s - 0.05} top={330}>
      <Kicker>PARA TU DINERO</Kicker>
    </In>
    <In at={T(83)} top={440}>
      <Item n="1" title={<>Compara el<br />costo total</>} sub="CAT: costo anual total del crédito" />
    </In>
    <In at={T(89)} top={700}>
      <div style={{fontSize: 40, color: P.white}}>No solo la mensualidad</div>
    </In>
    <In at={blocks[7].s} top={820}>
      <Item n="2" title={<>Revisa tus<br />ahorros</>} sub="¿Le siguen el paso a los precios?" />
    </In>
    <In at={blocks[7].s + 1.2} top={1090}>
      <div style={{fontSize: 32, color: P.amber}}>Inflación anual de noviembre: 3.88% (INEGI)</div>
    </In>
  </Sec>
);

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: anuncio de Banxico (17 dic, 13:00 CDMX) vía Excélsior y Bloomberg Línea; INEGI. Paola es un ejemplo.';

export const Banxico17Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Paola />
      <Vote />
      <Infl />
      <Money />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1235} />
      <Frame serie="NOTICIA · 17 DIC" total={BANXICO17_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('banxico-17dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const Banxico17Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 350, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 940, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.2, color: P.white}}>¿Y si estás esperando<br />que baje?</div>
      <Frame serie="NOTICIA · 17 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
