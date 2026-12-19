// NOTICIA · 19 dic 2026 · el peso perdió 1.39 % en la semana (reacción) · cuenta en vivo · voz 3 · ~43 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/peso-semana-19dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const PESOSEM_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['DÓLARES', 'OCHENTA', 'VENTANILLA', 'BANXICO', 'RIESGO', 'DINERO', 'PESOS', 'HOY'];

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
  {at: 0, kind: 'coins', c1: '#5E1D16'},
  {at: blocks[1].s - 0.1, kind: 'coins', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'coins', c1: '#5E1D16'},
  {at: blocks[3].s - 0.1, kind: 'chart', c1: '#5E1D16'},
  {at: blocks[4].s - 0.1, kind: 'books', c1: '#1D2A3E'},
  {at: blocks[5].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[6].s - 0.1, kind: 'chart', c1: '#14306E'},
  {at: blocks[7].s - 0.1, kind: 'coins', c1: '#5E1D16'},
];
const Bg: React.FC = () => {
  const {f, t} = useT();
  const b = [...BG].reverse().find((x) => t >= x.at) ?? BG[0];
  return <TopicBg kind={b.kind} f={f} c1={b.c1} dim={0.4} />;
};

const Cap: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 36}) => (
  <div style={{fontSize: size, letterSpacing: '0.12em', color: P.mute}}>{children}</div>
);

/* 1) gancho + cierre (último fotograma = bucle) */
const Hero: React.FC = () => {
  const {t} = useT();
  const endAt = blocks[7].s - 0.1;
  const end = t >= endAt;
  const a = end ? cl(prog(t, endAt, endAt + 0.25)) : 1 - cl(prog(t, blocks[1].s - 0.25, blocks[1].s - 0.08));
  if (a <= 0) return null;
  return (
    <div style={{opacity: a, ...FW}}>
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center'}}>
        <Cap>1,000 DÓLARES · EN UNA SEMANA</Cap>
        <div style={{fontSize: 270, lineHeight: 1.08, color: P.coral, letterSpacing: '-0.045em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,107,107,0.45)'}}>+$280</div>
        <div style={{fontSize: 52, color: P.white}}>pesos más</div>
      </div>
      {!end && (
        <In at={T(5)} top={900}>
          <div style={{display: 'inline-block', fontSize: 42, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px'}}>Del vie 11 al vie 18 dic</div>
          <div style={{fontSize: 28, color: P.mute, marginTop: 18}}>Cálculo con cifras de Banxico, redondeadas</div>
        </In>
      )}
      {end && (
        <In at={endAt} top={880}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Qué pagas tú en dólares?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Escríbelo en los comentarios</div>
        </In>
      )}
    </div>
  );
};

const Cuenta: React.FC<{at: number; tag: string; precio: string; total: string; color: string; top: number; left?: number; width?: number}> = ({at, tag, precio, total, color, top, left, width}) => (
  <In at={at} top={top} left={left} width={width}>
    <div style={{...paper, padding: '24px 14px'}}>
      <div style={{fontSize: 30, color: grey}}>{tag}</div>
      <div style={{fontSize: 40, color: grey, marginTop: 6}}>1,000 × {precio} =</div>
      <div style={{fontSize: 96, color, whiteSpace: 'nowrap'}}>{total}</div>
    </div>
  </In>
);

/* 2) vie 11 */
const Antes: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Cap>VIERNES 11 DIC</Cap></In>
      <In at={T(14)} top={420}>
        <div style={{fontSize: 40, color: P.mute}}>1 dólar</div>
        <div style={{fontSize: 230, lineHeight: 1.08, color: P.white, letterSpacing: '-0.045em', whiteSpace: 'nowrap'}}>$19.86</div>
      </In>
      <Cuenta at={T(21)} tag="MIL DÓLARES" precio="$19.86" total="$19,860" color={P.ink} top={830} left={120} width={730} />
    </div>
  );
};

/* 3) vie 18 */
const Ahora: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[2].s - 0.05} top={330}><Cap>VIERNES 18 DIC · CIERRE</Cap></In>
      <In at={T(31)} top={420}>
        <div style={{fontSize: 40, color: P.mute}}>1 dólar</div>
        <div style={{fontSize: 230, lineHeight: 1.08, color: P.coral, letterSpacing: '-0.045em', whiteSpace: 'nowrap'}}>$20.14</div>
      </In>
      <Cuenta at={T(38)} tag="LOS MISMOS MIL DÓLARES" precio="$20.14" total="$20,140" color={RED_D} top={830} left={120} width={730} />
      <In at={T(44)} top={1110}>
        <div style={{display: 'inline-block', fontSize: 52, color: P.ink, background: P.amber, borderRadius: 999, padding: '10px 36px'}}>20,140 − 19,860 = +$280</div>
      </In>
    </div>
  );
};

/* 4) semana */
const Semana: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Cap>EL PESO EN LA SEMANA</Cap></In>
      <In at={T(52)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>PESO FRENTE AL DÓLAR</div>
          <div style={{fontSize: 190, lineHeight: 1.05, color: RED_D, whiteSpace: 'nowrap'}}>−1.39 %</div>
          <div style={{fontSize: 36, color: grey}}>de $19.86 a $20.14</div>
        </div>
      </In>
      <In at={T(61)} top={940}>
        <div style={{fontSize: 36, color: P.mute}}>Datos de Banxico · 11 y 18 dic</div>
      </In>
    </div>
  );
};

/* 5) por qué (según analistas) */
const Causas: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Cap>ANALISTAS CITAN</Cap></In>
      <In at={T(70)} top={420}>
        <div style={{...paper, padding: '30px 34px', margin: '0 30px', textAlign: 'left', borderLeft: `18px solid ${P.amber}`}}>
          <div style={{fontSize: 60, lineHeight: 1.15}}>Un dólar más fuerte en el mundo</div>
        </div>
      </In>
      <In at={T(78)} top={700}>
        <div style={{...paper, padding: '30px 34px', margin: '0 30px', textAlign: 'left', borderLeft: `18px solid ${P.amber}`}}>
          <div style={{fontSize: 60, lineHeight: 1.15}}>Menos apetito por el riesgo</div>
        </div>
      </In>
      <In at={T(82)} top={980}>
        <div style={{fontSize: 30, color: P.mute}}>El Financiero (Capital Economics) · El Mañana (Santander)<br />Banxico dejó su tasa en 6.25 % el 17 dic</div>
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

/* 6) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><div style={{fontSize: 76, color: P.white}}>Para tu dinero</div></In>
      <Fila at={T(87)} top={480} tag="SI PAGAS EN DÓLARES" texto="Haz la cuenta con el precio de ventanilla" color={RED_D} />
      <Fila at={T(102)} top={780} tag="SI TE MANDAN DÓLARES" texto="Cada uno rinde más pesos" color={GREEN_D} />
      <In at={T(106)} top={1060}>
        <div style={{fontSize: 32, color: P.mute}}>Viajes · colegiaturas · suscripciones · remesas</div>
      </In>
    </div>
  );
};

/* 7) cambia a cada rato */
const Cambia: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[6].s - 0.08, blocks[7].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[6].s - 0.05} top={420}>
        <div style={{...paper, padding: '40px 20px', margin: '0 50px'}}>
          <div style={{fontSize: 70}}>Cambia a cada rato</div>
          <div style={{fontSize: 36, color: grey, marginTop: 12}}>Revisa el precio al momento de pagar</div>
        </div>
      </In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Banxico vía El Financiero, El Mañana, Heraldo Binario y La Opinión (18 dic). Cierre 20.1365 y 19.8611 (11 dic), redondeados a centavos. Ejemplo hipotético.';

export const PesoSemMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Antes />
      <Ahora />
      <Semana />
      <Causas />
      <Money />
      <Cambia />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 19 DIC" total={PESOSEM_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('peso-semana-19dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const PesoSemCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="coins" f={0} c1="#5E1D16" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 380, textAlign: 'center', ...FW, fontSize: 84, lineHeight: 1.12, color: P.white}}>Mil dólares<br />costaron</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 640, textAlign: 'center', ...FW, fontSize: 250, lineHeight: 1.05, color: P.coral, whiteSpace: 'nowrap', letterSpacing: '-0.045em'}}>+$280</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 940, textAlign: 'center', ...FW, fontSize: 58, color: P.white}}>pesos más<br />en una semana</div>
      <Frame serie="NOTICIA · 19 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
