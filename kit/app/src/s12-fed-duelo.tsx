// S12 · Semana de pruebas 2 · mar 8 dic 2026 · 19:00 · CON noticia (previa: decisión de la Fed, mié 9 dic 13:00 CDMX)
// Estructura: duelo A vs B (la deja igual vs la mueve) · veredicto «depende» · voz 3
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/s12-fed-duelo/words.json';
import {Backdrop, Brand, CANAL, Captions, Card, FONT, FPS, Frame, Grain, P, Pop, Rise, Scene, Wd, buildGroups, cl, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const S12_TOTAL = blocks[blocks.length - 1].e + 0.35;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['MAÑANA', 'UNA', 'FED', 'TASA', 'DIEZ', 'DOS', 'SUBIRLA', 'IGUAL', 'MUEVE', 'DÓLAR', 'CRÉDITO', 'PRONÓSTICO', 'DEPENDE', 'ALARMA'];
const MOOD_AT = [
  {at: 0, mood: 'steel'},
  {at: T(9) - 0.1, mood: 'navy'},
  {at: T(31) - 0.1, mood: 'plum'},
  {at: T(55) - 0.1, mood: 'forest'},
  {at: T(77) - 0.1, mood: 'steel'},
];
const X0 = 70;
const WD = 830;
const RED = '#D63A40';

/* ---------- gancho / bucle ---------- */
const Hook: React.FC<{final?: boolean}> = ({final}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = spr(f, final ? T(77) : 0.05, 12, 200, 0.6);
  const q = spr(f, T(79), 12, 200, 0.6);
  return (
    <>
      <Card style={{position: 'absolute', left: X0, width: WD, top: 330, padding: '30px 40px 36px', textAlign: 'center', transform: `scale(${lerp(0.92, 1, k)})`}}>
        <div style={{fontWeight: 700, fontSize: 32, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)'}}>FED · MIÉRCOLES 9 DIC</div>
        <div style={{fontWeight: 800, fontSize: 230, lineHeight: 1.0, letterSpacing: '-0.04em', color: P.ink}}>13:00</div>
        <div style={{fontWeight: 700, fontSize: 34, color: 'rgba(10,15,31,0.6)'}}>hora del centro de México</div>
      </Card>
      <Rise at={final ? T(78) : 0.25} dy={60} style={{position: 'absolute', left: X0, width: WD, top: 790, textAlign: 'center'}}>
        <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.ink, background: P.amber, borderRadius: 24, padding: '8px 40px'}}>DECIDE SU TASA</div>
      </Rise>
      {final && t >= T(79) - 0.05 && (
        <div style={{position: 'absolute', left: X0, width: WD, top: 960, opacity: cl(q * 2), transform: `translateY(${(1 - q) * 30}px)`, textAlign: 'center'}}>
          <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 42, color: P.white, background: 'rgba(8,12,30,0.8)', border: '3px solid rgba(255,255,255,0.32)', borderRadius: 26, padding: '14px 28px', whiteSpace: 'nowrap'}}>¿Comprarás dólares este mes?</div>
          <div style={{marginTop: 16, opacity: cl((t - T(80)) * 3)}}>
            <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: '0.1em', color: P.ink, background: P.amber, borderRadius: 999, padding: '9px 30px'}}>＋ SÍGUEME</span>
          </div>
        </div>
      )}
    </>
  );
};

const HookScene: React.FC = () => (
  <Scene a={0} b={T(9) - 0.1} kind="none" out="up">
    {() => <Hook />}
  </Scene>
);

/* ---------- la tasa hoy y el voto ---------- */
const Rate: React.FC = () => (
  <Scene a={T(9) - 0.1} b={T(31) - 0.1} kind="zoom" out="left">
    {(lt, f) => {
      const t = f / FPS;
      const v = cl(prog(t, T(23), T(24) + 0.4));
      const w = cl(prog(t, T(28), T(29) + 0.4));
      return (
        <>
          <Card style={{position: 'absolute', left: X0, width: WD, top: 330, padding: '28px 36px', textAlign: 'center'}}>
            <div style={{fontWeight: 700, fontSize: 30, letterSpacing: '0.16em', color: 'rgba(10,15,31,0.55)'}}>TASA DE LA FED · HOY</div>
            <div style={{fontWeight: 800, fontSize: 150, lineHeight: 1.05, letterSpacing: '-0.03em', color: P.ink}}>3.75–4%</div>
          </Card>
          <Rise at={T(21)} dy={60} style={{position: 'absolute', left: X0, width: WD, top: 660}}>
            <div style={{borderRadius: 34, background: 'rgba(8,12,30,0.82)', border: '3px solid rgba(255,255,255,0.28)', padding: '26px 34px', fontFamily: FONT, color: P.white}}>
              <div style={{fontWeight: 700, fontSize: 28, letterSpacing: '0.14em', color: P.amber}}>VOTO DE OCTUBRE · 12 VOTOS</div>
              <div style={{display: 'flex', gap: 10, marginTop: 18}}>
                {Array.from({length: 12}).map((_, i) => {
                  const up = i >= 10;
                  const on = up ? w : v;
                  return <div key={i} style={{flex: 1, height: 120, borderRadius: 14, background: up ? P.coral : P.mint, opacity: 0.15 + 0.85 * cl(on * 12 - (up ? i - 10 : i) * 0.8), transform: `scaleY(${lerp(0.3, 1, cl(on * 12 - (up ? i - 10 : i) * 0.8))})`, transformOrigin: 'bottom'}} />;
                })}
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, fontWeight: 800, fontSize: 40}}>
                <span style={{color: P.mint, opacity: v}}>10 dejarla</span>
                <span style={{color: P.coral, opacity: w}}>2 subirla</span>
              </div>
            </div>
          </Rise>
        </>
      );
    }}
  </Scene>
);

/* ---------- duelo ---------- */
const Duel: React.FC<{who: 'A' | 'B'}> = ({who}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const A = who === 'A';
  const at = A ? T(31) : T(39);
  if (t < T(31) - 0.1 || t > T(55)) return null;
  const k = spr(f, at, 13, 190, 0.6);
  const out = 1 - prog(t, T(55) - 0.12, T(55));
  const col = A ? P.mint : P.coral;
  const c1 = spr(f, T(47), 10, 200, 0.6);
  const c2 = spr(f, T(50), 10, 200, 0.6);
  return (
    <div style={{position: 'absolute', left: X0, width: WD, top: A ? 330 : 690, opacity: cl(k * 2) * out, transform: `translateY(${(1 - k) * 90}px)`, fontFamily: FONT, fontWeight: 800}}>
      <div style={{borderRadius: 36, background: `linear-gradient(180deg, ${P.paper} 0%, ${P.paper2} 100%)`, padding: '24px 34px 30px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', color: P.ink, minHeight: 320}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{fontSize: 40, color: A ? P.ink : '#fff', background: col, borderRadius: 999, padding: '2px 26px'}}>{who}</div>
          <div style={{fontSize: 30, letterSpacing: '0.14em', color: 'rgba(10,15,31,0.6)'}}>ESCENARIO</div>
        </div>
        <div style={{fontSize: 92, lineHeight: 1.05, marginTop: 10, letterSpacing: '-0.02em'}}>{A ? 'La deja igual' : 'La mueve ↑↓'}</div>
        {A ? (
          <div style={{fontSize: 40, color: 'rgba(10,15,31,0.65)', marginTop: 10, opacity: cl((t - T(36)) * 3)}}>3.75–4 %, como en octubre</div>
        ) : (
          <div style={{marginTop: 12}}>
            <span style={{display: 'inline-block', fontSize: 36, color: P.white, background: RED, borderRadius: 999, padding: '8px 24px', marginRight: 12, opacity: cl(c1 * 2), transform: `scale(${lerp(0.5, 1, c1)})`}}>puede mover el dólar</span>
            <span style={{display: 'inline-block', fontSize: 36, color: P.white, background: '#1B63D6', borderRadius: 999, padding: '8px 24px', marginTop: 12, opacity: cl(c2 * 2), transform: `scale(${lerp(0.5, 1, c2)})`}}>y tasas de crédito en México</span>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- veredicto ---------- */
const Verdict: React.FC = () => (
  <Scene a={T(55) - 0.1} b={T(77) - 0.1} kind="up" out="down">
    {(lt, f) => {
      const t = f / FPS;
      return (
        <>
          <Pop at={T(55)} from={1.6} rot={-3} style={{position: 'absolute', left: X0, width: WD, top: 340, textAlign: 'center'}}>
            <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 110, color: P.ink, background: P.amber, borderRadius: 28, padding: '6px 50px'}}>DEPENDE</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: P.white, marginTop: 18}}>no es pronóstico</div>
          </Pop>
          <Rise at={T(63)} dy={60} style={{position: 'absolute', left: X0, width: WD, top: 640}}>
            <Card style={{padding: '28px 36px'}}>
              <div style={{fontWeight: 800, fontSize: 46, lineHeight: 1.3, color: P.ink}}>
                <div style={{opacity: cl((t - T(66)) * 3)}}>☐ ¿Comprar dólares?</div>
                <div style={{opacity: cl((t - T(69)) * 3)}}>☐ ¿Pedir un crédito?</div>
              </div>
              <div style={{marginTop: 16, fontWeight: 800, fontSize: 46, color: P.white, background: P.ink, borderRadius: 20, padding: '12px 24px', display: 'inline-block', opacity: cl((t - T(72)) * 3)}}>revisa después de las 13:00</div>
            </Card>
          </Rise>
        </>
      );
    }}
  </Scene>
);

const Final: React.FC = () => (
  <Scene a={T(77) - 0.1} b={S12_TOTAL + 1} kind="up" out="none">
    {() => <Hook final />}
  </Scene>
);

const NOTA = 'Contenido educativo, no es recomendación de inversión ni pronóstico. Fed: reunión 8–9 dic 2026, decisión 2:00 p.m. ET (13:00 CDMX); tasa 3.75–4 %, voto 10–2 el 28 oct 2026 (federalreserve.gov).';

export const S12Main: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={MOOD_AT} />
      <HookScene />
      <Rate />
      <Duel who="A" />
      <Duel who="B" />
      <Verdict />
      <Final />
      <Grain />
      <Captions groups={groups} keys={KEYS} y={1250} />
      <Frame serie="NOTICIA · FED · 9 DIC" total={S12_TOTAL} nota={NOTA} />
      {audio && <Audio src={staticFile('s12-fed-duelo/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const S12Cover: React.FC = () => (
  <Brand value={CANAL}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'steel'}]} />
      <div style={{position: 'absolute', left: 70, width: 830, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: P.white}}>LA FED DECIDE</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 240, color: P.amber, letterSpacing: '-0.04em', lineHeight: 1}}>13:00</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 720, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 76, color: P.white, lineHeight: 1.1}}><span style={{color: P.mint}}>A</span> se queda vs <span style={{color: P.coral}}>B</span> se mueve</div>
      <div style={{position: 'absolute', left: 70, width: 830, top: 910, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 46, color: P.mute}}>¿y tus dólares?</div>
      <Frame serie="NOTICIA · FED · 9 DIC" total={10} nota={NOTA} />
    </AbsoluteFill>
  </Brand>
);
