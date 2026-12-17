// CIERRE DE AÑO — video grabado por Brandon (17 dic 2026), editado: silencios cortados, color, zooms,
// subtítulos palabra por palabra, tarjetas animadas, marca «Bran | Finanzas», música y efectos.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import W from '../public/cam-cierre/words.json';
import {BranMark, FONT, FPS, cl, easeIO, spr} from './pro';

const GOLD = '#F2C94C';
const GOLD_D = '#D9A92B';
const INK = '#0B1220';
const CREAM = '#FFF8EC';
const RED = '#E5484D';
export const CAM_VOZ = (W as any).total as number; // fin de la voz
export const CAM_TOTAL = CAM_VOZ + 2.4; // + tarjeta final

type Wd = {i: number; w: string; s: number; e: number};
const WORDS = (W as any).words as Wd[];
const at = (i: number) => WORDS.find((w) => w.i === i)!.s;

const T = (size: number, weight = 800, color = CREAM, ls = 0): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.04});
const glass: React.CSSProperties = {background: 'rgba(11,18,32,0.78)', border: '2px solid rgba(255,255,255,0.14)', borderRadius: 28, boxShadow: '0 18px 50px rgba(0,0,0,0.35)', backdropFilter: 'blur(6px)'};

/* entrada con rebote y salida rápida */
const Pop: React.FC<{a: number; b: number; from?: 'up' | 'left' | 'right' | 'scale'; style?: React.CSSProperties; children: React.ReactNode}> = ({a, b, from = 'up', style, children}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < a - 0.01 || t > b + 0.3) return null;
  const p = spr(f, a, 14, 190, 0.55);
  const q = easeIO((t - b) / 0.22);
  const k = 1 - p;
  const tr = from === 'left' ? `translateX(${-140 * k}px)` : from === 'right' ? `translateX(${140 * k}px)` : from === 'scale' ? `scale(${0.6 + 0.4 * p})` : `translateY(${80 * k}px)`;
  return <div style={{position: 'absolute', ...style, opacity: Math.min(cl(p * 1.8), 1 - q), transform: `${tr} scale(${1 - q * 0.08})`}}>{children}</div>;
};

/* ---------- subtítulos: grupos de 2–4 palabras, la palabra que suena en dorado ---------- */
const FIX: Record<number, string> = {72: 'reviso'};
const KEY = new Set(['DINERO', 'AGUINALDO', 'DOS', 'SEMANAS', 'PARADO', 'DEDUCCIONES', 'APORTACIONES', 'RETIRO', 'FISCAL', '31', 'DICIEMBRE', 'RECUPERARLAS', 'ÚLTIMOS', 'DÍAS', 'CONVIENE', 'ESCRÍBEME']);
const groups = (() => {
  const g: Wd[][] = [];
  let cur: Wd[] = [];
  WORDS.forEach((w, k) => {
    const nx = WORDS[k + 1];
    cur.push(w);
    const end = /[.,]$/.test(w.w) || !nx || nx.s - w.e > 0.35 || cur.length >= 3 || cur.map((x) => x.w).join(' ').length > 16;
    if (end) {
      g.push(cur);
      cur = [];
    }
  });
  return g;
})();
const Subs: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const gi = groups.findIndex((g, k) => t >= g[0].s - 0.05 && t < (groups[k + 1] ? groups[k + 1][0].s - 0.05 : g[g.length - 1].e + 0.4));
  if (gi < 0) return null;
  const g = groups[gi];
  const p = spr(f, g[0].s - 0.05, 16, 260, 0.5);
  const clean = (w: Wd) => (FIX[w.i] ?? w.w).replace(/[.,]/g, '').toUpperCase();
  return (
    <div style={{position: 'absolute', left: 70, width: 830, top: 1350, display: 'flex', flexWrap: 'wrap', gap: '0 30px', justifyContent: 'center', transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: '50% 50%', opacity: cl(p * 2)}}>
      {g.map((w) => {
        const on = t >= w.s - 0.03;
        const act = on && t < w.e + 0.08;
        const key = KEY.has(clean(w));
        return (
          <span key={w.i} style={{fontFamily: FONT, fontWeight: 900, fontSize: 80, lineHeight: 1.06, color: act || key ? GOLD : '#FFFFFF', opacity: on ? 1 : 0.8, WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', textShadow: '0 8px 24px rgba(0,0,0,0.55)', transform: act ? 'scale(1.08)' : 'none', display: 'inline-block'}}>
            {clean(w)}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- tarjetas ---------- */
const Kicker: React.FC<{t: string; c?: string}> = ({t, c = GOLD}) => <div style={{...T(30, 800, c, 0.2), marginBottom: 12}}>{t}</div>;

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const fall = easeIO((t - 0.9) / 1.6);
  return (
    <Pop a={0.05} b={at(13) - 0.15} from="scale" style={{left: 70, top: 312, width: 830}}>
      <div style={{...glass, padding: '30px 38px', display: 'flex', alignItems: 'center', gap: 30}}>
        <svg width={150} height={120} viewBox="0 0 150 120">
          <polyline points={`6,24 46,${30 + 20 * fall} 80,${36 + 30 * fall} 112,${44 + 50 * fall} 144,${50 + 62 * fall}`} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={144} cy={50 + 62 * fall} r={11} fill={RED} />
        </svg>
        <div>
          <Kicker t="CIERRE DE AÑO" />
          <div style={T(70, 900, CREAM, -0.01)}>
            ¿PERDIENDO <span style={{color: RED}}>DINERO</span>
            <br />
            SIN NOTARLO?
          </div>
        </div>
      </div>
    </Pop>
  );
};

const Aguinaldo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const a = at(13);
  const d = easeIO((t - at(16)) / (at(20) + 0.5 - at(16)));
  return (
    <Pop a={a} b={at(21) - 0.1} from="left" style={{left: 70, top: 312, width: 830}}>
      <div style={{...glass, padding: '30px 38px'}}>
        <Kicker t="TU AGUINALDO" />
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
          <div style={T(66, 900)}>SE VA EN</div>
          <div style={T(96, 900, GOLD)}>{Math.max(0, Math.round(14 * (1 - d)))} <span style={T(44, 800, CREAM)}>días</span></div>
        </div>
        <div style={{height: 26, borderRadius: 99, background: 'rgba(255,255,255,0.12)', marginTop: 18, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${100 * (1 - d)}%`, background: `linear-gradient(90deg, ${RED}, ${GOLD})`, borderRadius: 99}} />
        </div>
      </div>
    </Pop>
  );
};

const Parado: React.FC = () => (
  <Pop a={at(21)} b={at(31) - 0.1} from="right" style={{left: 70, top: 312, width: 830}}>
    <div style={{...glass, padding: '30px 38px'}}>
      <Kicker t="TU DINERO" />
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <div style={{...T(64, 900), flex: 1}}>
          ENE <span style={{color: GOLD}}>=</span> DIC
        </div>
        <div style={{display: 'flex', gap: 12}}>
          <div style={{width: 26, height: 90, borderRadius: 8, background: GOLD}} />
          <div style={{width: 26, height: 90, borderRadius: 8, background: GOLD}} />
        </div>
      </div>
      <div style={{...T(40, 600, 'rgba(255,248,236,0.8)'), marginTop: 10}}>parado todo el año</div>
    </div>
  </Pop>
);

const CHIPS: [number, string][] = [
  [32, 'DEDUCCIONES'],
  [34, 'APORTACIONES'],
  [41, 'RETIRO'],
  [46, 'PLAN FISCAL'],
];
const Chips: React.FC = () => (
  <Pop a={at(31) - 0.05} b={at(52) - 0.15} from="up" style={{left: 70, top: 312, width: 830}}>
    <div style={{...glass, padding: '28px 34px'}}>
      <Kicker t="SOLO VALEN ESTE AÑO" />
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 16}}>
        {CHIPS.map(([i, s], k) => (
          <Pop key={s} a={at(i) - 0.05} b={1e9} from="scale" style={{position: 'relative'}}>
            <div style={{...T(44, 800, INK, 0.02), background: k % 2 ? CREAM : GOLD, borderRadius: 999, padding: '12px 28px'}}>{s}</div>
          </Pop>
        ))}
      </div>
    </div>
  </Pop>
);

const Calendario: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const x = spr(f, at(61), 12, 260, 0.45);
  return (
    <Pop a={at(52) - 0.1} b={at(67) - 0.1} from="scale" style={{left: 245, top: 312, width: 480}}>
      <div style={{borderRadius: 30, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.45)', background: '#fff'}}>
        <div style={{background: RED, padding: '16px 0', textAlign: 'center', ...T(44, 900, '#fff', 0.2)}}>DICIEMBRE</div>
        <div style={{textAlign: 'center', padding: '6px 0 10px', ...T(230, 900, INK, -0.04), lineHeight: 1}}>31</div>
        <div style={{textAlign: 'center', paddingBottom: 22, ...T(34, 800, '#5B6472', 0.18)}}>FECHA LÍMITE</div>
      </div>
      {t >= at(61) && (
        <svg width={480} height={420} viewBox="0 0 480 420" style={{position: 'absolute', left: 0, top: 0, opacity: cl(x * 1.5)}}>
          <g transform={`translate(240 210) scale(${1.5 - 0.5 * x}) translate(-240 -210)`} stroke={RED} strokeWidth={34} strokeLinecap="round">
            <line x1={70} y1={70} x2={410} y2={350} />
            <line x1={410} y1={70} x2={70} y2={350} />
          </g>
        </svg>
      )}
    </Pop>
  );
};

const LISTA: [number, string][] = [
  [75, 'Tu situación financiera'],
  [78, 'Retiro y deducciones'],
  [81, 'Qué te conviene hacer'],
];
const Revision: React.FC = () => (
  <Pop a={at(67) - 0.05} b={at(89) - 0.15} from="left" style={{left: 70, top: 312, width: 830}}>
    <div style={{...glass, padding: '30px 38px'}}>
      <Kicker t="ESTOS ÚLTIMOS DÍAS" />
      <div style={{...T(58, 900), marginBottom: 18}}>LO REVISAMOS JUNTOS</div>
      {LISTA.map(([i, s]) => (
        <Pop key={s} a={at(i) - 0.05} b={1e9} from="left" style={{position: 'relative', marginTop: 12}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 52, height: 52, borderRadius: 14, background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width={34} height={34} viewBox="0 0 34 34">
                <polyline points="6,18 14,26 28,8" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div style={T(44, 700, CREAM)}>{s}</div>
          </div>
        </Pop>
      ))}
    </div>
  </Pop>
);

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const pulse = 1 + 0.04 * Math.sin((t - at(92)) * 7);
  return (
    <>
      <Pop a={at(89) - 0.05} b={1e9} from="up" style={{left: 70, top: 312, width: 830}}>
        <div style={{...glass, padding: '26px 36px', textAlign: 'center'}}>
          <div style={T(54, 900, CREAM)}>
            QUEDAN <span style={{color: GOLD}}>POCOS DÍAS</span>
          </div>
        </div>
      </Pop>
      <Pop a={at(92) - 0.05} b={1e9} from="scale" style={{left: 170, top: 520, width: 630}}>
        <div style={{transform: `scale(${t > at(92) + 0.4 ? pulse : 1})`, background: `linear-gradient(180deg, ${GOLD}, ${GOLD_D})`, borderRadius: 999, padding: '28px 0', textAlign: 'center', boxShadow: '0 18px 50px rgba(217,169,43,0.55)', ...T(76, 900, INK, 0.04)}}>
          ESCRÍBEME
        </div>
        <div style={{textAlign: 'center', marginTop: 18, ...T(36, 700, CREAM), textShadow: '0 4px 14px rgba(0,0,0,0.6)'}}>por mensaje directo · te respondo yo</div>
      </Pop>
    </>
  );
};

/* tarjeta final: el video se queda congelado y suavizado detrás */
const Final: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < CAM_VOZ) return null;
  const p = easeIO((t - CAM_VOZ) / 0.5);
  return (
    <AbsoluteFill style={{background: `rgba(8,12,22,${0.55 * p})`, backdropFilter: `blur(${10 * p}px)`}}>
      <div style={{position: 'absolute', left: 70, right: 180, top: 780, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
        <div style={T(40, 800, GOLD, 0.2)}>TU TURNO</div>
        <div style={{...T(78, 900, CREAM), marginTop: 14}}>¿Ya revisaste tus finanzas de este año?</div>
        <div style={{...T(40, 600, 'rgba(255,248,236,0.85)'), marginTop: 22}}>Cuéntame en los comentarios</div>
      </div>
    </AbsoluteFill>
  );
};

/* destello corto en los cambios fuertes */
const Flash: React.FC<{times: number[]}> = ({times}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const o = Math.max(0, ...times.map((x) => (t >= x && t < x + 0.2 ? 0.35 * (1 - (t - x) / 0.2) : 0)));
  return <AbsoluteFill style={{background: '#fff', opacity: o, pointerEvents: 'none'}} />;
};

export const CamCierre: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: FONT}}>
      <OffthreadVideo src={staticFile('cam-cierre/base.mp4')} muted />
      {/* degradados para leer texto arriba y abajo */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 56%, rgba(0,0,0,0.62) 100%)'}} />
      <Hook />
      <Aguinaldo />
      <Parado />
      <Chips />
      <Calendario />
      <Revision />
      {t < CAM_VOZ + 0.3 && <CTA />}
      {t < CAM_VOZ && <Subs />}
      <Final />
      <Flash times={[0, at(54)]} />
      {/* rótulo, marca y nota */}
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${cl(t / CAM_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${GOLD_D}, ${GOLD})`}} />
      <div style={{position: 'absolute', left: 70, top: 232}}>
        <BranMark size={52} />
      </div>
      <div style={{position: 'absolute', left: 70, right: 200, top: 1545, fontFamily: FONT, fontWeight: 500, fontSize: 23, lineHeight: 1.3, color: 'rgba(255,255,255,0.72)'}}>
        Contenido informativo, no es recomendación de inversión ni asesoría fiscal. Cada caso es distinto: revisa el tuyo con tu asesor y tu contador.
      </div>
      {audio && <Audio src={staticFile('cam-cierre/mix.wav')} />}
    </AbsoluteFill>
  );
};

export const CamCierreCover: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile('cam-cierre/base.mp4')} muted startFrom={Math.round(6.6 * FPS)} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.5) 100%)'}} />
    <div style={{position: 'absolute', left: 70, top: 312, width: 830, ...glass, padding: '34px 40px'}}>
      <div style={T(34, 800, GOLD, 0.2)}>ANTES DEL 31 DE DICIEMBRE</div>
      <div style={{...T(96, 900, CREAM, -0.02), marginTop: 12}}>
        ¿CIERRAS EL AÑO <span style={{color: RED}}>PERDIENDO DINERO?</span>
      </div>
    </div>
    <div style={{position: 'absolute', left: 70, top: 1450}}>
      <BranMark size={64} />
    </div>
  </AbsoluteFill>
);
