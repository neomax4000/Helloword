// NOTICIA URGENTE: muere Warren Buffett (1 dic 2026). Cronología 1965 → sept 2026 → hoy, con puente al dinero.
// Fuentes: El Financiero y Bloomberg Línea (1 dic 2026). Sin pronósticos.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/buffett-muere/words.json';
import {Brand, BrandT, Captions, FONT, FPS, Frame, Grain, Wd, buildGroups, cl, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const BUFFETT_TOTAL = blocks[blocks.length - 1].e + 2.4;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['BUFFETT', 'MURIÓ', '1965', 'TEXTILERA', 'AÑOS', 'DÍAS', 'SEPTIEMBRE', 'NEGOCIOS'];
const BG = '#0B0D14';
const GOLD = '#E8C468';
const INK = '#14110A';
const BR: BrandT = {accent: GOLD, accentDeep: '#B8943A', logo: false};
const ASK_AT = blocks[6].e + 0.2;

const Sc: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < a - 0.05 || t > b + 0.3) return null;
  const k = spr(f, a, 14, 200, 0.6);
  const out = 1 - prog(t, b, b + 0.25);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1300, opacity: cl(k * 2) * out, transform: `translateY(${(1 - k) * 50}px)`}}>{children}</div>;
};
const Big: React.FC<{y: number; size: number; color?: string; children: React.ReactNode; ls?: number}> = ({y, size, color = '#fff', children, ls = -0.03}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: `${ls}em`, color, textShadow: '0 0 60px rgba(232,196,104,0.25)'}}>{children}</div>
);
const Card: React.FC<{y: number; at: number; children: React.ReactNode; bg?: string; ink?: string; size?: number}> = ({y, at, children, bg = GOLD, ink = INK, size = 60}) => {
  const f = useCurrentFrame();
  const k = spr(f, at, 12, 220, 0.55);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: cl(k * 2), transform: `scale(${lerp(0.6, 1, k)})`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: size, color: ink, background: bg, borderRadius: 26, padding: '14px 40px', boxShadow: '0 0 50px rgba(232,196,104,0.3)', whiteSpace: 'nowrap'}}>{children}</div>
    </div>
  );
};
const Line: React.FC = () => {
  // línea de tiempo fija: 1965 · sep 2026 · hoy
  const f = useCurrentFrame();
  const t = f / FPS;
  const nodes = [
    {at: T(19), label: '1965', x: 190},
    {at: T(41), label: 'SEP 2026', x: 540},
    {at: 0.1, label: '1 DIC 2026', x: 890},
  ];
  const w = 700 * easeOut(prog(t, T(19), T(19) + 0.6));
  return (
    <div style={{position: 'absolute', left: 0, top: 1120, width: 1080, height: 120}}>
      <div style={{position: 'absolute', left: 190, top: 24, width: w, height: 6, background: GOLD, borderRadius: 6}} />
      {nodes.map((n) => {
        const on = t >= n.at;
        return (
          <div key={n.label} style={{position: 'absolute', left: n.x - 70, top: 0, width: 140, textAlign: 'center', opacity: on ? 1 : 0.18}}>
            <div style={{margin: '0 auto', width: 54, height: 54, borderRadius: 99, background: on ? GOLD : '#444', border: '6px solid #0B0D14', boxShadow: on ? '0 0 30px rgba(232,196,104,0.7)' : 'none'}} />
            <div style={{marginTop: 10, fontFamily: FONT, fontWeight: 700, fontSize: 26, letterSpacing: '0.08em', color: '#fff', whiteSpace: 'nowrap', marginLeft: -20, marginRight: -20}}>{n.label}</div>
          </div>
        );
      })}
    </div>
  );
};
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < ASK_AT) return null;
  const k = spr(f, ASK_AT, 12, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 330, opacity: cl(k * 2), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 66, lineHeight: 1.1, textAlign: 'center', color: INK, background: GOLD, borderRadius: 30, padding: '30px 36px', boxShadow: '0 0 60px rgba(232,196,104,0.5)'}}>¿Qué lección de Buffett sí aplicas tú?</div>
    </div>
  );
};
const Bg: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <AbsoluteFill style={{background: 'radial-gradient(1000px 900px at 50% 30%, rgba(232,196,104,0.14), transparent 70%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(1300px 1800px at 50% 45%, transparent 55%, rgba(0,0,0,0.6) 100%)'}} />
  </AbsoluteFill>
);

export const BuffettMain: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const askOn = t >= ASK_AT;
  return (
    <Brand value={BR}>
      <AbsoluteFill style={{background: BG}}>
        <Bg />
        <div style={{opacity: askOn ? 0.25 : 1}}>
          <Sc a={blocks[0].s} b={blocks[0].e}>
            <Big y={290} size={400}>96</Big>
            <Big y={690} size={90} color={GOLD} ls={0.08}>AÑOS</Big>
            <Big y={830} size={84} ls={0}>WARREN BUFFETT</Big>
            <Card y={980} at={T(2)} bg="rgba(255,255,255,0.12)" ink="#fff" size={44}>1930 – 2026</Card>
          </Sc>
          <Sc a={blocks[1].s} b={blocks[1].e}>
            <Big y={330} size={150} color={GOLD}>1 DIC</Big>
            <Big y={510} size={80} ls={0}>CONFIRMADO POR</Big>
            <Card y={680} at={T(12)} size={58}>SU FAMILIA</Card>
            <Card y={820} at={T(14)} size={58} bg="#fff">BERKSHIRE HATHAWAY</Card>
          </Sc>
          <Sc a={blocks[2].s} b={blocks[2].e}>
            <Big y={290} size={330} color={GOLD}>1965</Big>
            <Big y={660} size={78} ls={0}>TOMA EL CONTROL</Big>
            <Card y={810} at={T(25)} size={62} bg="#fff">UNA TEXTILERA EN PROBLEMAS</Card>
          </Sc>
          <Sc a={blocks[3].s} b={blocks[3].e}>
            <Big y={290} size={110} ls={0}>LA VOLVIÓ UN GIGANTE</Big>
            <Card y={500} at={T(32)} size={66}>SEGUROS</Card>
            <Card y={650} at={T(33)} size={66} bg="#fff">ENERGÍA</Card>
            <Card y={800} at={T(34)} size={66}>FERROCARRILES</Card>
            <Card y={950} at={T(36)} size={66} bg="rgba(255,255,255,0.14)" ink="#fff">Y MÁS</Card>
          </Sc>
          <Sc a={blocks[4].s} b={blocks[4].e}>
            <Big y={330} size={190} color={GOLD}>SEP 2026</Big>
            <Big y={580} size={86} ls={0}>DEJA LA PRESIDENCIA</Big>
            <Card y={760} at={T(41)} size={50} bg="rgba(255,255,255,0.14)" ink="#fff">DE BERKSHIRE HATHAWAY</Card>
          </Sc>
          <Sc a={blocks[5].s} b={blocks[5].e}>
            <Big y={290} size={100} ls={0}>SU FAMA</Big>
            <Card y={470} at={T(49)} size={72}>COMPRAR BUENOS NEGOCIOS</Card>
            <Big y={680} size={120} color={GOLD}>+</Big>
            <Card y={850} at={T(53)} size={72} bg="#fff">QUEDARSE POR AÑOS</Card>
          </Sc>
          <Sc a={blocks[6].s} b={blocks[6].e + 2}>
            <Big y={290} size={300} color={GOLD}>AÑOS</Big>
            <Big y={640} size={150} ls={0}>&gt;</Big>
            <Big y={820} size={300} color="rgba(255,255,255,0.55)">DÍAS</Big>
          </Sc>
        </div>
        <Ask />
        <Line />
        <Captions groups={groups} keys={KEYS} y={1260} />
        <Frame serie="NOTICIA · WARREN BUFFETT" total={BUFFETT_TOTAL} nota="Contenido educativo, no es recomendación de inversión. El valor de las inversiones puede subir o bajar; no es garantía. Fuentes: El Financiero y Bloomberg Línea, 1 dic 2026." />
        <Grain />
        {audio && <Audio src={staticFile('buffett-muere/voz_mix.wav')} />}
      </AbsoluteFill>
    </Brand>
  );
};

export const BuffettCover: React.FC = () => (
  <Brand value={BR}>
    <AbsoluteFill style={{background: BG}}>
      <Bg />
      <Big y={300} size={420}>96</Big>
      <Big y={720} size={90} color={GOLD} ls={0.08}>AÑOS</Big>
      <Big y={880} size={92} ls={0}>MURIÓ WARREN BUFFETT</Big>
      <Big y={1140} size={56} color={GOLD} ls={0}>qué te deja para tu dinero</Big>
    </AbsoluteFill>
  </Brand>
);
