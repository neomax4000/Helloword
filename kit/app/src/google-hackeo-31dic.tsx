// NOTICIA · 31 dic 2026 · hackeo a Google (código de Gemini 4) · mito vs realidad · voz 3 · ~39 s
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/google-hackeo-31dic/words.json';
import {Brand, CANAL, Captions, FONT, FPS, Frame, Grain, P, Wd, buildGroups, cl, prog, spr} from './pro';
import {Motif, TopicBg} from './noticia-fondos';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const GHACK_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 24, 4);
const KEYS = ['GOOGLE', 'HACKEARON', 'DATOS', 'MITO', 'CÓDIGO', 'CREDENCIAL', 'CORREO', 'BANCO', 'PASOS'];

const FW: React.CSSProperties = {fontFamily: FONT, fontWeight: 800};
const paper: React.CSSProperties = {borderRadius: 34, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink};
const grey = 'rgba(10,15,31,0.6)';
const GREEN_D = '#0E8F63';
const RED_D = '#C93A3F';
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
  {at: blocks[1].s - 0.1, kind: 'search', c1: '#14306E'},
  {at: blocks[2].s - 0.1, kind: 'chart', c1: '#0C4B43'},
  {at: blocks[3].s - 0.1, kind: 'chart', c1: '#1D2A3E'},
  {at: blocks[4].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[5].s - 0.1, kind: 'coins', c1: '#0C4B43'},
  {at: blocks[6].s - 0.1, kind: 'search', c1: '#14306E'},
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
      <div style={{position: 'absolute', left: 70, width: 830, top: 350, textAlign: 'center'}}>
        <Cap>CIBERSEGURIDAD · NOTICIA</Cap>
        <div style={{fontSize: 150, lineHeight: 1.1, color: P.amber, letterSpacing: '-0.04em', whiteSpace: 'nowrap', textShadow: '0 0 70px rgba(255,200,87,0.4)'}}>GOOGLE</div>
        <div style={{fontSize: 70, color: P.white}}>hackeado</div>
      </div>
      {!end && (
        <In at={T(3)} top={880}>
          <div style={{display: 'inline-block', fontSize: 42, color: P.ink, background: P.amber, borderRadius: 999, padding: '14px 36px'}}>¿Y tus datos?</div>
        </In>
      )}
      {end && (
        <In at={endAt} top={880}>
          <div style={{fontSize: 52, lineHeight: 1.15, color: P.white, background: 'rgba(255,255,255,0.12)', border: '3px solid rgba(255,255,255,0.3)', borderRadius: 30, padding: '26px 24px', margin: '0 40px'}}>¿Ya activaste la verificación en dos pasos?</div>
          <div style={{fontSize: 34, color: P.amber, marginTop: 24}}>Cuéntame en los comentarios</div>
        </In>
      )}
    </div>
  );
};

const Fila: React.FC<{at: number; top: number; tag: string; texto: string; color: string}> = ({at, top, tag, texto, color}) => (
  <In at={at} top={top}>
    <div style={{...paper, padding: '30px 34px', textAlign: 'left', borderLeft: `18px solid ${color}`}}>
      <div style={{fontSize: 34, color: grey}}>{tag}</div>
      <div style={{fontSize: 56, lineHeight: 1.15}}>{texto}</div>
    </div>
  </In>
);

/* 2) qué pasó */
const Paso: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[1].s - 0.08, blocks[3].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[1].s - 0.05} top={330}><Cap>LO QUE CONFIRMÓ GOOGLE</Cap></In>
      <Fila at={T(14)} top={420} tag="QUÉ PASÓ" texto="Robaron código de dos versiones de Gemini 4 (IA)" color={RED_D} />
      <Fila at={T(28)} top={760} tag="CUÁNDO" texto="24 y 25 de diciembre" color={P.amber} />
      <Fila at={T(38)} top={1040} tag="CÓMO (SEGÚN REPORTES)" texto="Credencial de un empleado" color={GREEN_D} />
    </div>
  );
};

/* 3) mito vs realidad */
const Mito: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[3].s - 0.08, blocks[4].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[3].s - 0.05} top={330}><Cap>MITO VS REALIDAD</Cap></In>
      <In at={T(43)} top={420}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>MITO</div>
          <div style={{fontSize: 80, lineHeight: 1.1, color: RED_D}}>«Ya tienen tus datos»</div>
        </div>
      </In>
      <In at={T(49)} top={800}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>LO QUE DICE GOOGLE</div>
          <div style={{fontSize: 60, lineHeight: 1.15, color: GREEN_D}}>Sin indicios de acceso a datos de usuarios</div>
        </div>
      </In>
    </div>
  );
};

/* 4) lo que no se sabe */
const NoSabe: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[4].s - 0.08, blocks[5].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[4].s - 0.05} top={330}><Cap>LO QUE NO SE SABE</Cap></In>
      <Fila at={T(67)} top={430} tag="PENDIENTE" texto="Cuánto código se llevaron" color={P.amber} />
      <Fila at={T(71)} top={740} tag="PENDIENTE" texto="Quién fue" color={P.amber} />
      <Fila at={T(74)} top={1000} tag="MIENTRAS TANTO" texto="Google trabaja con las autoridades" color={GREEN_D} />
    </div>
  );
};

/* 5) tu dinero */
const Money: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[5].s - 0.08, blocks[6].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[5].s - 0.05} top={330}><div style={{fontSize: 76, color: P.white}}>Para tu dinero</div></In>
      <Fila at={T(82)} top={480} tag="TU CORREO" texto="Abre la puerta a tus cuentas" color={RED_D} />
      <Fila at={T(90)} top={820} tag="ACTIVA" texto="Verificación en dos pasos, también en tu banco" color={GREEN_D} />
    </div>
  );
};

/* 6) lo confirmado */
const Conf: React.FC = () => {
  const {t} = useT();
  const o = win(t, blocks[6].s - 0.08, blocks[7].s - 0.06);
  if (o <= 0) return null;
  return (
    <div style={{opacity: o}}>
      <In at={blocks[6].s - 0.05} top={330}><Cap>LO CONFIRMADO</Cap></In>
      <In at={T(103)} top={430}>
        <div style={{...paper, padding: '30px 20px', margin: '0 40px'}}>
          <div style={{fontSize: 34, color: grey}}>LO DIJO GOOGLE · ALPHABET INFORMÓ A LA SEC</div>
          <div style={{fontSize: 110, lineHeight: 1.05, color: P.ink, whiteSpace: 'nowrap'}}>Martes 29</div>
          <div style={{fontSize: 36, color: grey}}>de diciembre de 2026</div>
        </div>
      </In>
      <In at={T(100)} top={1000}><div style={{fontSize: 32, color: P.mute}}>No sabemos más por ahora</div></In>
    </div>
  );
};

const NOTA = 'Contenido educativo, no es recomendación de inversión. Fuentes: Google/Alphabet vía BleepingComputer y The Hacker News (29 dic 2026); El Financiero con información de Bloomberg (29 dic); Forbes México con información de Reuters (30 dic).';

export const GHackMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Bg />
      <Hero />
      <Paso />
      <Mito />
      <NoSabe />
      <Money />
      <Conf />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · 31 DIC" total={GHACK_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('google-hackeo-31dic/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const GHackCover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <TopicBg kind="search" f={0} c1="#14306E" dim={0.4} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 400, textAlign: 'center', ...FW, fontSize: 84, lineHeight: 1.12, color: P.white}}>Hackearon a</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 540, textAlign: 'center', ...FW, fontSize: 160, lineHeight: 1.05, color: P.amber, whiteSpace: 'nowrap', letterSpacing: '-0.04em'}}>GOOGLE</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 860, textAlign: 'center', ...FW, fontSize: 58, color: P.white}}>¿y tus datos?<br />Esto dice</div>
      <Frame serie="NOTICIA · 31 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
