// NOTICIA · chips Congreso 22 dic 2026 · mito vs realidad · voz 3 · ~37 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/chips-congreso-22dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const CHIPS22_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['331','CERO','LEY','FIRME','FIRMA','TRUMP','CHIPS','MITO','REALIDAD','DINERO','UNANIMIDAD','CONGRESO','ABRIR'];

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
  {at: blocks[3].s - 0.1, kind: 'chart', c1: '#5B1F2B'},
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
    <Kicker>CONGRESO DE EE.UU. · CHIPS</Kicker>
    <div style={{marginTop: 40, fontSize: 250, lineHeight: 1.05, color: P.amber, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>331–0</div>
    <div style={{fontSize: 50, color: P.white, marginTop: 10}}>votos en la Cámara · 21 dic</div>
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
          <div style={{fontSize: 46, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 26, padding: '18px 20px', margin: '0 30px'}}>¿Tu fondo o tu app<br />tiene empresas de chips?</div>
        </In>
      )}
    </div>
  );
};
const Vote: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[2].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Kicker>LO QUE SE VOTÓ</Kicker></In>
      <In at={T(12)} top={420}>
        <div style={{...paper, padding: '28px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 36, color: grey}}>CÁMARA DE REPRESENTANTES · LUN 21 DIC</div>
          <div style={{fontSize: 150, lineHeight: 1.05, color: GREEN_D}}>331–0</div>
        </div>
      </In>
      <In at={T(30)} top={760}>
        <div style={{...paper, padding: '28px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 36, color: grey}}>SENADO · DOM 20 DIC</div>
          <div style={{fontSize: 80, lineHeight: 1.08, color: GREEN_D}}>unanimidad</div>
        </div>
      </In>
      <In at={T(23)} top={1050}>
        <div style={{fontSize: 40, color: P.white}}>Chips de IA <span style={{color: P.amber}}>→ China</span></div>
      </In>
      <In at={T(34)} top={1130}>
        <div style={{fontSize: 30, color: P.mute}}>Fuente: Axios, Reuters (vía Admirals), 24/7 Wall St</div>
      </In>
    </div>
  );
};
const Myth: React.FC = () => {
  const {t, f} = useT();
  const o = win(t, blocks[2].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  const k = cl(prog(t, T(41) - 0.05, T(41) + 0.2));
  return (
    <div style={{opacity: o}}>
      <In at={T(38)} top={340}>
        <div style={{...paper, padding: '30px', margin: '0 30px', position: 'relative'}}>
          <div style={{fontSize: 36, color: RED_D}}>EL MITO</div>
          <div style={{fontSize: 110, lineHeight: 1.08}}>Ya es ley</div>
          <div style={{position: 'absolute', left: 40, top: 130, height: 10, borderRadius: 5, background: RED_D, width: `${k * 560}px`}} />
        </div>
      </In>
      <In at={T(43)} top={720}>
        <div style={{...paper, padding: '30px', margin: '0 30px', border: `6px solid ${P.amber}`}}>
          <div style={{fontSize: 36, color: GREEN_D}}>LA REALIDAD</div>
          <div style={{fontSize: 76, lineHeight: 1.1}}>Falta la firma<br />del presidente</div>
        </div>
      </In>
    </div>
  );
};
const Mkt: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Kicker>MARTES 22 · ANTES DE ABRIR</Kicker></In>
      <In at={T(57)} top={430}>
        <div style={{...paper, padding: '34px 30px', margin: '0 30px'}}>
          <div style={{fontSize: 40, color: grey}}>ACCIONES DE CHIPS</div>
          <div style={{fontSize: 130, lineHeight: 1.05, color: RED_D}}>▼ bajaban</div>
        </div>
      </In>
      <In at={T(62)} top={800}>
        <div style={{fontSize: 34, color: P.mute, lineHeight: 1.25}}>Fuente: 24/7 Wall St (8:10 a.m. ET)<br />y Admirals Markets. Es lectura previa a la apertura.</div>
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
      <In at={T(70)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 34, color: grey}}>SI TU FONDO O TU APP</div>
          <div style={{fontSize: 66, lineHeight: 1.12}}>compra bolsa de EE.UU.</div>
        </div>
      </In>
      <In at={T(81)} top={780}>
        <div style={{...paper, padding: '30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 34, color: 'rgba(10,15,31,0.7)'}}>PUEDE TENER</div>
          <div style={{fontSize: 80, lineHeight: 1.12}}>empresas de chips</div>
        </div>
      </In>
    </div>
  );
};
const Known: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><Kicker>LO OFICIAL</Kicker></In>
      <In at={T(96)} top={420}>
        <div style={{...paper, padding: '30px', margin: '0 30px'}}>
          <div style={{fontSize: 40, color: GREEN_D}}>✔ CONGRESO</div>
          <div style={{fontSize: 80, lineHeight: 1.08}}>ya votó</div>
        </div>
      </In>
      <In at={T(88)} top={730}>
        <div style={{...paper, padding: '30px', margin: '0 30px', background: P.amber}}>
          <div style={{fontSize: 40, color: 'rgba(10,15,31,0.7)'}}>FIRMA</div>
          <div style={{fontSize: 80, lineHeight: 1.08}}>pendiente</div>
        </div>
      </In>
      <In at={T(86)} top={1020}>
        <div style={{fontSize: 52, color: P.white}}>Sin pronóstico</div>
      </In>
    </div>
  );
};
const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Axios (21 dic); Reuters vía Admirals Markets y 24/7 Wall St (22 dic, lectura previa a la apertura).';
export const Chips22Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Vote />
      <Myth />
      <Mkt />
      <Money />
      <Known />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 22 DIC" total={CHIPS22_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('chips-congreso-22dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);
export const Chips22Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="chart" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 340, textAlign: 'center', ...FW}}><HeroBody /></div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 960, textAlign: 'center', ...FW, fontSize: 60, lineHeight: 1.15, color: P.white}}>Aprobado no es firmado</div>
      <Frame serie="NOTICIA · 22 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
