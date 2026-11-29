// DEUDA BUENA vs MALA — T09 de la semana de pruebas (29 nov 2026)
// Variables a probar: apertura = cuenta regresiva (100 % → 30 %) que termina en el dato · texto = medio ·
// estructura = caso con personaje + duelo (Marta vs Hugo) · fondo = papel recortado / collage con sombra, movimiento a saltos
// tipo stop-motion (cuadros cada 3 fotogramas) · ~30 s · voz 5. Todo dibujado en Remotion, sin fotos ni marcas.
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/deuda-papel/words.json';
import {Brand, Captions, FONT, FPS, Wd, buildGroups, cl, easeIO, easeOut, lerp, prog, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const DEUDA_PAPEL_TOTAL = blocks[blocks.length - 1].e + 0.3;
const T = (i: number) => words[i].s;
const groups = buildGroups(words, blocks, 22, 4);
const KEYS = ['TREINTA', 'TOPE', 'BUENA', 'MALA', 'NEGOCIO', 'VIAJE', 'TARJETA', 'INGRESO', 'CUENTA', 'SUELDO'];

const KRAFT = '#DCC8A0';
const PAPER = '#FBF6EA';
const INK = '#2A2118';
const TEAL = '#1E9E8B';
const CORAL = '#F0584F';
const AMBER = '#F5B323';
const GREEN = '#2FA66A';
const BLUE = '#3B5BDB';
const APP = {accent: '#FFC247', accentDeep: '#E59A12', logo: false};

const txt = (size: number, weight = 800, color = INK): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, lineHeight: 1.08, letterSpacing: '-0.01em'});
/** movimiento a saltos: el fotograma se congela cada 3 cuadros (stop-motion) */
const qf = (f: number) => Math.floor(f / 3) * 3;
const rnd = (s: number) => {
  const x = Math.sin(s * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const pp = (f: number, at: number) => spr(qf(f), at, 10, 220, 0.6);
const jit = (f: number, seed: number, amp = 1) => ({
  x: Math.sin(qf(f) * 0.9 + seed * 7) * 3 * amp,
  y: Math.cos(qf(f) * 1.3 + seed * 3) * 2.5 * amp,
  r: Math.sin(qf(f) * 1.1 + seed * 5) * 0.8 * amp,
});
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

/* ---------- pieza de papel con borde rasgado y sombra ---------- */
const torn = (w: number, h: number, seed: number) => {
  const pts: string[] = [];
  const n = Math.max(6, Math.round(w / 46));
  const m = Math.max(4, Math.round(h / 46));
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * w}px ${rnd(seed + i) * 9}px`);
  for (let i = 1; i <= m; i++) pts.push(`${w - rnd(seed + 40 + i) * 7}px ${(i / m) * h}px`);
  for (let i = n - 1; i >= 0; i--) pts.push(`${(i / n) * w}px ${h - rnd(seed + 80 + i) * 9}px`);
  for (let i = m - 1; i >= 1; i--) pts.push(`${rnd(seed + 120 + i) * 7}px ${(i / m) * h}px`);
  return `polygon(${pts.join(',')})`;
};
const Paper: React.FC<{x: number; y: number; w: number; h: number; seed?: number; bg?: string; rot?: number; at?: number; tape?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, seed = 1, bg = PAPER, rot = 0, at = 0, tape = false, children, style}) => {
  const f = useCurrentFrame();
  const k = pp(f, at);
  const j = jit(f, seed);
  return (
    <div style={{position: 'absolute', left: x + j.x, top: y + j.y + (1 - k) * 90, width: w, height: h, opacity: cl(k * 2.5), transform: `rotate(${rot + j.r + (1 - k) * -5}deg) scale(${lerp(0.85, 1, k)})`, filter: 'drop-shadow(0 10px 0 rgba(70,45,10,0.20)) drop-shadow(0 22px 26px rgba(70,45,10,0.30))', ...style}}>
      <div style={{width: w, height: h, background: bg, clipPath: torn(w, h, seed), position: 'relative'}}>{children}</div>
      {tape && <div style={{position: 'absolute', left: w / 2 - 80, top: -22, width: 160, height: 46, background: 'rgba(245,200,90,0.85)', transform: 'rotate(-4deg)', boxShadow: '0 4px 0 rgba(0,0,0,0.12)'}} />}
    </div>
  );
};
const Tag: React.FC<{x: number; y: number; at: number; bg?: string; color?: string; size?: number; rot?: number; seed?: number; children: React.ReactNode}> = ({x, y, at, bg = PAPER, color = INK, size = 56, rot = 0, seed = 3, children}) => {
  const w = Math.round(String(children).length * size * 0.62 + 70);
  return (
    <Paper x={x} y={y} w={w} h={size * 1.55} seed={seed} bg={bg} rot={rot} at={at}>
      <div style={{...txt(size, 800, color), display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', whiteSpace: 'nowrap'}}>{children}</div>
    </Paper>
  );
};
const Stamp: React.FC<{x: number; y: number; at: number; color: string; size?: number; rot?: number; children: React.ReactNode}> = ({x, y, at, color, size = 78, rot = -6, children}) => {
  const f = useCurrentFrame();
  const k = pp(f, at);
  if (f / FPS < at - 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(2.0, 1, k)})`, opacity: cl(k * 2.4)}}>
      <div style={{...txt(size, 900, color), border: `12px solid ${color}`, borderRadius: 22, padding: '8px 34px', background: 'rgba(251,246,234,0.94)', whiteSpace: 'nowrap', boxShadow: '0 10px 0 rgba(70,45,10,0.18)'}}>{children}</div>
    </div>
  );
};

/* ---------- recortes ---------- */
const Person: React.FC<{body: string; hair: string; long?: boolean; w?: number}> = ({body, hair, long, w = 300}) => (
  <svg width={w} height={(w * 460) / 300} viewBox="0 0 300 460" style={{overflow: 'visible'}}>
    <g stroke="#fff" strokeWidth={16} strokeLinejoin="round" paintOrder="stroke">
      {long && <path d="M52,170 C36,30 264,30 248,170 C252,240 236,280 222,290 L78,290 C64,280 48,240 52,170 Z" fill={hair} />}
      <path d="M36,460 C36,320 70,252 150,252 C230,252 264,320 264,460 Z" fill={body} />
      <circle cx={150} cy={150} r={92} fill="#F0C9A0" />
      {long ? <path d="M60,140 C70,60 230,60 240,140 C210,110 120,104 60,140 Z" fill={hair} /> : <path d="M58,142 C54,40 246,40 242,142 C206,96 98,96 58,142 Z" fill={hair} />}
    </g>
    <circle cx={116} cy={156} r={8} fill={INK} />
    <circle cx={184} cy={156} r={8} fill={INK} />
    <path d="M118,194 Q150,222 182,194" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
  </svg>
);
const Shop: React.FC = () => (
  <svg width={440} height={380} viewBox="0 0 440 380" style={{overflow: 'visible'}}>
    <g stroke="#fff" strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">
      <rect x={40} y={130} width={360} height={230} fill="#F7E7C4" />
      <rect x={170} y={220} width={100} height={140} fill="#8C5B2B" />
      <rect x={62} y={196} width={86} height={80} fill="#9ED7F0" />
      <rect x={292} y={196} width={86} height={80} fill="#9ED7F0" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${20 + i * 80},60 L${100 + i * 80},60 L${100 + i * 80},150 Q${60 + i * 80},190 ${20 + i * 80},150 Z`} fill={i % 2 ? '#fff' : CORAL} />
      ))}
    </g>
  </svg>
);
const Plane: React.FC = () => (
  <svg width={480} height={320} viewBox="0 0 480 320" style={{overflow: 'visible'}}>
    <path d="M8,300 C60,280 90,230 150,210" stroke={INK} strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" fill="none" opacity={0.5} />
    <g stroke="#fff" strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">
      <path d="M130,170 L470,20 L290,210 Z" fill="#5C86FF" />
      <path d="M290,210 L470,20 L340,300 Z" fill="#2F57D6" />
      <path d="M290,210 L250,262 L340,300 Z" fill="#8FAEFF" />
    </g>
  </svg>
);

/* ---------- barra de sueldo $15,000 con tope del 30 % ---------- */
const BAR_W = 840;
const MoneyBar: React.FC<{x: number; y: number; at: number; pay: number; color: string; seed?: number; grow?: number}> = ({x, y, at, pay, color, seed = 5, grow = 0.7}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = easeOut(prog(qf(f) / FPS, at, at + grow));
  const fill = (pay / 15000) * BAR_W * p;
  const topeX = BAR_W * 0.3;
  const over = fill > topeX + 4;
  return (
    <Paper x={x} y={y} w={BAR_W + 40} h={150} seed={seed} at={at}>
      <div style={{position: 'absolute', left: 20, top: 40, width: BAR_W, height: 86, background: '#E8DDC6', borderRadius: 14, overflow: 'hidden'}}>
        <div style={{width: fill, height: '100%', background: color, ...txt(50, 800, '#fff'), display: 'flex', alignItems: 'center', paddingLeft: 22, whiteSpace: 'nowrap', overflow: 'hidden'}}>{p > 0.35 ? money(pay * p) : ''}</div>
      </div>
      <div style={{position: 'absolute', left: 20 + topeX - 3, top: 26, width: 6, height: 114, background: INK, opacity: 0.85}} />
      <div style={{position: 'absolute', left: 20 + topeX + 12, top: -2, ...txt(30, 800, over ? CORAL : INK), whiteSpace: 'nowrap'}}>TOPE $4,500</div>
      <div style={{position: 'absolute', right: 26, top: -2, ...txt(30, 700, 'rgba(42,33,24,0.6)')}}>SUELDO $15,000</div>
    </Paper>
  );
};

/* ---------- escena con entrada a saltos ---------- */
const Sc: React.FC<{a: number; b: number; children: (lt: number, f: number) => React.ReactNode}> = ({a, b, children}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < a - 0.001 || t >= b + 0.15) return null;
  const pin = a <= 0 ? 1 : spr(qf(f), a, 16, 200, 0.6);
  const pout = easeIO((t - b) / 0.15);
  return <AbsoluteFill style={{opacity: Math.min(cl(pin * 2), 1 - pout), transform: `translateY(${(1 - pin) * 110 - pout * 110}px)`}}>{children(t - a, f)}</AbsoluteFill>;
};

/* ---------- escenas ---------- */
const S0: React.FC = () => (
  <Sc a={0} b={blocks[0].e + 0.1}>
    {(lt, f) => {
      const t = f / FPS;
      const c = Math.round(lerp(100, 30, easeIO(prog(qf(f) / FPS, 0.0, 1.0))));
      const landed = t >= 1.0;
      const k = landed ? pp(f, 1.0) : 1;
      return (
        <>
          <Paper x={100} y={290} w={880} h={480} seed={11} rot={-2} tape at={-1}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', whiteSpace: 'nowrap', ...txt(250, 900, landed ? CORAL : INK), transform: `scale(${lerp(1.12, 1, k)})`}}>{c} %</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', ...txt(62, 800, INK)}}>DE TU SUELDO</div>
          </Paper>
          <Stamp x={610} y={235} at={T(9) - 0.1} color={CORAL} size={64} rot={7}>TOPE</Stamp>
          <Paper x={100} y={880} w={880} h={190} seed={13} at={T(10)} rot={1}>
            <div style={{position: 'absolute', left: 30, top: 34, width: 820, height: 70, background: '#E8DDC6', borderRadius: 12, overflow: 'hidden', display: 'flex'}}>
              <div style={{width: '30%', background: AMBER, ...txt(34, 800, INK), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>DEUDAS</div>
              <div style={{flex: 1, ...txt(34, 700, 'rgba(42,33,24,0.65)'), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>TU VIDA</div>
            </div>
            <div style={{position: 'absolute', left: 30, top: 118, ...txt(34, 700, 'rgba(42,33,24,0.7)')}}>renta · comida · ahorro</div>
          </Paper>
        </>
      );
    }}
  </Sc>
);

const S1: React.FC = () => (
  <Sc a={4.1} b={7.65}>
    {(lt, f) => (
      <>
        <Paper x={90} y={300} w={400} h={600} seed={21} bg="#BFE6DE" rot={-3} at={T(13) - 0.1}>
          <div style={{position: 'absolute', left: 50, top: 60}}><Person body={TEAL} hair="#3A2A1E" long w={300} /></div>
        </Paper>
        <Paper x={590} y={300} w={400} h={600} seed={22} bg="#F8CFC9" rot={3} at={T(15) - 0.1}>
          <div style={{position: 'absolute', left: 50, top: 60}}><Person body={CORAL} hair="#2A2118" w={300} /></div>
        </Paper>
        <Tag x={150} y={940} at={T(13)} size={64} rot={-3} seed={31}>MARTA</Tag>
        <Tag x={650} y={940} at={T(15)} size={64} rot={3} seed={32}>HUGO</Tag>
        <Paper x={240} y={1070} w={600} h={130} seed={33} bg="#FFE27A" rot={-2} at={T(17) - 0.1}>
          <div style={{...txt(58, 900, INK), display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>$15,000 AL MES</div>
        </Paper>
        <Stamp x={150} y={660} at={T(24) - 0.05} color={CORAL} size={54} rot={-8}>DEBE</Stamp>
        <Stamp x={690} y={660} at={T(24)} color={CORAL} size={54} rot={8}>DEBE</Stamp>
      </>
    )}
  </Sc>
);

const S2: React.FC = () => (
  <Sc a={7.7} b={blocks[3].e + 0.05}>
    {() => (
      <>
        <Paper x={70} y={250} w={470} h={430} seed={41} bg="#C9ECD9" rot={-2} at={T(25) - 0.1}>
          <div style={{position: 'absolute', left: 14, top: 36}}><Shop /></div>
        </Paper>
        <Tag x={590} y={270} at={T(31) - 0.1} size={54} rot={3} seed={42}>NEGOCIO</Tag>
        <Stamp x={575} y={405} at={T(32)} color={GREEN} size={56} rot={-5}>DEUDA BUENA</Stamp>
        <Tag x={600} y={560} at={T(35)} bg="#C9ECD9" color="#146B43" size={48} rot={2} seed={43}>＋ INGRESO</Tag>
        <Paper x={150} y={730} w={470} h={120} seed={44} bg="#FFE27A" rot={-2} at={T(38)}>
          <div style={{...txt(58, 900), display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>MARTA PAGA $3,000</div>
        </Paper>
        <MoneyBar x={90} y={880} at={T(39)} pay={3000} color={GREEN} seed={45} />
        <Paper x={290} y={1040} w={500} h={170} seed={46} bg="#C9ECD9" rot={2} at={T(41)}>
          <div style={{...txt(120, 900, '#146B43'), display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>20 %</div>
        </Paper>
      </>
    )}
  </Sc>
);

const S3: React.FC = () => (
  <Sc a={14.95} b={blocks[5].e + 0.05}>
    {() => (
      <>
        <Paper x={70} y={250} w={510} h={430} seed={51} bg="#F8CFC9" rot={2} at={T(44) - 0.1}>
          <div style={{position: 'absolute', left: 14, top: 70}}><Plane /></div>
        </Paper>
        <Tag x={640} y={270} at={T(47) - 0.1} size={54} rot={-3} seed={52}>VIAJE</Tag>
        <Stamp x={595} y={405} at={T(51)} color={CORAL} size={56} rot={5}>DEUDA MALA</Stamp>
        <Tag x={620} y={560} at={T(55)} bg="#F8CFC9" color="#A5271F" size={44} rot={-2} seed={53}>INGRESO $0</Tag>
        <Paper x={150} y={730} w={470} h={120} seed={54} bg="#FFE27A" rot={2} at={T(57) - 0.1}>
          <div style={{...txt(58, 900), display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>HUGO PAGA $6,000</div>
        </Paper>
        <MoneyBar x={90} y={880} at={T(58)} pay={6000} color={CORAL} seed={55} />
        <Paper x={290} y={1040} w={500} h={170} seed={56} bg="#F8CFC9" rot={-2} at={T(60)}>
          <div style={{...txt(120, 900, '#A5271F'), display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>40 %</div>
        </Paper>
        <Stamp x={470} y={1175} at={T(63)} color={CORAL} size={44} rot={-4}>SE PASÓ DEL TOPE</Stamp>
      </>
    )}
  </Sc>
);

const S4: React.FC = () => (
  <Sc a={22.3} b={26.45}>
    {(lt, f) => {
      const t = f / FPS;
      const grown = t >= T(75) - 0.1;
      const pay = grown ? lerp(3000, 5600, easeOut(prog(qf(f) / FPS, T(75) - 0.1, T(75) + 0.7))) : 3000;
      const bad = pay > 4600;
      return (
        <>
          <Tag x={90} y={280} at={0} size={52} rot={-2} seed={61}>MARTA · NEGOCIO</Tag>
          <MoneyBar x={90} y={400} at={22.4} pay={pay} color={bad ? CORAL : GREEN} seed={62} grow={0.01} />
          <Stamp x={690} y={415} at={22.5} color={GREEN} size={46} rot={-4}>BUENA</Stamp>
          {bad && (
            <div style={{position: 'absolute', left: 540, top: 270, width: 400, height: 16, background: INK, transform: 'rotate(-4deg)', opacity: 0.0}} />
          )}
          <Stamp x={560} y={590} at={T(75)} color={CORAL} size={74} rot={-7}>¡MALA!</Stamp>
          <Tag x={90} y={780} at={T(72)} size={52} rot={2} seed={63}>HUGO · VIAJE</Tag>
          <MoneyBar x={90} y={900} at={22.45} pay={6000} color={CORAL} seed={64} />
          <Paper x={170} y={1070} w={740} h={130} seed={65} bg="#FFE27A" rot={-1.5} at={T(78) - 0.1}>
            <div style={{...txt(50, 900), display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>NO CABE EN EL 30 %</div>
          </Paper>
        </>
      );
    }}
  </Sc>
);

const S5: React.FC<{cover?: boolean}> = () => (
  <Sc a={26.45} b={999}>
    {() => (
      <>
        <Paper x={100} y={290} w={880} h={480} seed={11} rot={-2} tape at={26.5}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', whiteSpace: 'nowrap', ...txt(250, 900, CORAL)}}>30 %</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', ...txt(62, 800, INK)}}>DE TU SUELDO</div>
        </Paper>
        <Tag x={150} y={830} at={T(86)} bg="#FFE27A" size={52} rot={-2} seed={71}>HAZ TU CUENTA</Tag>
        <Paper x={90} y={990} w={900} h={190} seed={72} bg={PAPER} rot={1.5} at={T(88)}>
          <div style={{...txt(48, 800), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: '100%', padding: '0 40px'}}>¿QUÉ % DE TU SUELDO VA A DEUDAS? ESCRÍBELO</div>
        </Paper>
      </>
    )}
  </Sc>
);

/* ---------- fondo y pie ---------- */
const Kraft: React.FC = () => (
  <AbsoluteFill style={{background: KRAFT}}>
    <AbsoluteFill style={{background: 'radial-gradient(1100px 900px at 30% 20%, rgba(255,245,215,0.55), transparent 70%), radial-gradient(900px 900px at 80% 85%, rgba(120,80,30,0.25), transparent 70%)'}} />
    <AbsoluteFill style={{backgroundImage: `url(${staticFile('grain.png')})`, backgroundSize: '360px 360px', opacity: 0.35, mixBlendMode: 'multiply'}} />
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(120,85,40,0.05) 0 2px, transparent 2px 14px)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(1300px 1800px at 50% 45%, transparent 55%, rgba(60,35,10,0.35) 100%)'}} />
  </AbsoluteFill>
);
const Foot: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const follow = spr(qf(f), 26.6, 12, 200, 0.7);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(t / DEUDA_PAPEL_TOTAL) * 100}%`, background: INK}} />
      <div style={{position: 'absolute', top: 96, left: 70, ...txt(30, 700, 'rgba(42,33,24,0.7)'), letterSpacing: '0.2em'}}>● FINANZAS FÁCILES · DEUDA</div>
      {t > 26.6 && (
        <div style={{position: 'absolute', right: 70, top: 92, transform: `scale(${lerp(0.6, 1, follow)})`, opacity: cl(follow * 2), transformOrigin: '100% 50%', ...txt(30, 800, INK), background: '#FFC247', padding: '8px 26px', borderRadius: 999}}>＋ SÍGUEME</div>
      )}
      <div style={{position: 'absolute', left: 70, right: 200, top: 1532, ...txt(23, 500, 'rgba(42,33,24,0.78)'), lineHeight: 1.3}}>
        Contenido educativo, no es recomendación de inversión. Ejemplo hipotético. El 30 % es una recomendación de CONDUSEF, no un límite legal.
      </div>
    </>
  );
};

export const DeudaPapelMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={APP}>
    <AbsoluteFill style={{background: KRAFT}}>
      <Kraft />
      <S0 />
      <S1 />
      <S2 />
      <S3 />
      <S4 />
      <S5 />
      <Captions groups={groups} keys={KEYS} y={1300} />
      <Foot />
      {audio && <Audio src={staticFile('deuda-papel/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const DeudaPapelCover: React.FC = () => (
  <Brand value={APP}>
    <AbsoluteFill style={{background: KRAFT}}>
      <Kraft />
      <Paper x={70} y={260} w={440} h={560} seed={81} bg="#BFE6DE" rot={-3} at={-5}>
        <div style={{position: 'absolute', left: 70, top: 70}}><Person body={TEAL} hair="#3A2A1E" long w={300} /></div>
      </Paper>
      <Paper x={570} y={260} w={440} h={560} seed={82} bg="#F8CFC9" rot={3} at={-5}>
        <div style={{position: 'absolute', left: 70, top: 70}}><Person body={CORAL} hair="#2A2118" w={300} /></div>
      </Paper>
      <Stamp x={90} y={720} at={-5} color={GREEN} size={60} rot={-6}>BUENA</Stamp>
      <Stamp x={640} y={720} at={-5} color={CORAL} size={60} rot={6}>MALA</Stamp>
      <Paper x={110} y={930} w={860} h={250} seed={83} bg={PAPER} rot={-1} at={-5} tape>
        <div style={{...txt(110, 900), display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', lineHeight: 1}}>DEUDA BUENA<br />vs MALA</div>
      </Paper>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1260, textAlign: 'center', ...txt(60, 800, INK)}}>El tope: 30 % de tu sueldo</div>
    </AbsoluteFill>
  </Brand>
);
