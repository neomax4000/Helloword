// NOTA ESTRUCTURADA · Call KO + Rebate sobre ANT (8 dic 2026) — video de producto, línea institucional Actinver.
// Todas las cifras salen de la ficha «ANT_call_ko_rebate» (semana 7–11 dic 2026). Cero cifras propias.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import data from '../public/nota-ant/words.json';
import {ACTINVER, Backdrop, Brand, Captions, FONT, FPS, Frame, Grain, P, Rise, Scene, Wd, buildGroups, cl, easeOut, lerp, spr} from './pro';

const words = data.words as Wd[];
const blocks = data.blocks as {s: number; e: number}[];
export const NANT_TOTAL = blocks[blocks.length - 1].e + 0.35;
const A = blocks.map((b, i) => (i === 0 ? 0 : b.s - 0.1));
const groups = buildGroups(words, blocks);
const KEYS = ['CAPITAL', 'CIEN', 'RENDIMIENTO', 'REBATE', 'VENCIMIENTO', 'EMISOR', 'MODERADAS', 'ESTRUCTURADAS', 'MERCADO', 'NOTA'];
const NOTA = 'Aviso: las condiciones anteriores son indicativas y están sujetas a cambios de mercado hasta el momento de la contratación. Consulte a su asesor Actinver antes de invertir. Documento informativo. Sujeto a condiciones de mercado. No constituye una recomendación de inversión. Consulta términos y condiciones de los productos en actinver.com.';

const CREAM = '#F5F3EE';
const OCRE = '#C9B97A';
const OCRE_D = '#B3A369';
const NAVY = '#041E42';
const center = (y: number): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'});
const txt = (size: number, weight = 700, color = CREAM, ls = 0): React.CSSProperties => ({fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${ls}em`, lineHeight: 1.1});
const card: React.CSSProperties = {background: 'rgba(4,30,66,0.78)', border: '1.5px solid rgba(255,255,255,0.22)', borderRadius: 14, boxSizing: 'border-box'};
const VLine: React.FC<{x?: number}> = ({x = 70}) => <div style={{position: 'absolute', left: x, top: 330, width: 2, height: 100, background: 'rgba(255,255,255,0.55)'}} />;

/* ---------- 1a · gancho ---------- */
const S1a: React.FC = () => (
  <Scene a={A[0]} b={A[1]} kind="none" out="up">
    {() => (
      <AbsoluteFill>
        <VLine />
        <div style={{position: 'absolute', left: 100, top: 322, ...txt(34, 600, OCRE, 0.18)}}>CAPITAL PROTEGIDO A VENCIMIENTO</div>
        <Rise at={0.1} dy={30} style={{position: 'absolute', left: 90, top: 400}}>
          <div style={{...txt(330, 300, CREAM, -0.04), lineHeight: 0.95}}>100<span style={{fontWeight: 700, fontSize: 200}}> %</span></div>
        </Rise>
        <Rise at={0.35} dy={30} style={{position: 'absolute', left: 100, top: 760}}>
          <div style={{...txt(50, 400, CREAM, 0)}}>y una ganancia máxima de</div>
          <div style={{...txt(130, 700, OCRE, -0.02), marginTop: 10}}>17.50 %</div>
        </Rise>
        <Rise at={0.7} dy={20} style={{position: 'absolute', left: 100, top: 1060}}>
          <div style={{...card, padding: '18px 28px', ...txt(32, 600, CREAM, 0.06)}}>CALL KO CON REBATE · SUBYACENTE ANT · 12 MESES</div>
        </Rise>
      </AbsoluteFill>
    )}
  </Scene>
);

/* ---------- 1b · tercera vía ---------- */
const S1b: React.FC = () => (
  <Scene a={A[1]} b={A[2]} kind="up" out="up">
    {() => {
      const rows = [
        {t: 'MERCADO DE DEUDA', s: 'Tasas y plazos', hi: false},
        {t: 'MERCADO ACCIONARIO', s: 'Participación en alzas y caídas', hi: false},
        {t: 'NOTAS ESTRUCTURADAS', s: 'Capital protegido y ganancia acotada', hi: true},
      ];
      return (
        <AbsoluteFill>
          <VLine />
          <div style={{position: 'absolute', left: 100, top: 322, ...txt(34, 600, OCRE, 0.18)}}>MÁS ALLÁ DE DEUDA Y ACCIONES</div>
          {rows.map((r, i) => (
            <Rise key={i} at={A[1] + 0.25 + i * 0.55} dy={40} style={{position: 'absolute', left: 70, right: 190, top: 450 + i * 235}}>
              <div style={{...card, height: 200, padding: '0 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderColor: r.hi ? OCRE_D : 'rgba(255,255,255,0.22)', background: r.hi ? 'rgba(179,163,105,0.16)' : card.background}}>
                <div style={txt(46, 700, r.hi ? OCRE : CREAM, 0.03)}>{r.t}</div>
                <div style={{...txt(32, 400, 'rgba(245,243,238,0.7)'), marginTop: 10}}>{r.s}</div>
              </div>
            </Rise>
          ))}
        </AbsoluteFill>
      );
    }}
  </Scene>
);

/* ---------- 2 · ficha ---------- */
const S2: React.FC = () => {
  const rows = [
    ['Estructura', 'Call KO + Rebate'],
    ['Subyacente', 'Anthropic (ANT)'],
    ['Plazo', '12 meses'],
    ['Moneda', 'MXN'],
    ['Observación', 'Anual, a vencimiento'],
  ];
  return (
    <Scene a={A[2]} b={A[3]} kind="up" out="up">
      {() => (
        <AbsoluteFill>
          <VLine />
          <div style={{position: 'absolute', left: 100, top: 322, ...txt(34, 600, OCRE, 0.18)}}>FICHA DE LA ESTRUCTURA</div>
          <div style={{position: 'absolute', left: 70, right: 190, top: 450, ...card, padding: '14px 44px'}}>
            {rows.map(([k, v], i) => (
              <Rise key={i} at={A[2] + 0.2 + i * 0.5} dy={24} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '30px 0', borderBottom: i < rows.length - 1 ? '1px solid rgba(255,255,255,0.16)' : 'none'}}>
                <div style={txt(34, 400, 'rgba(245,243,238,0.65)', 0.04)}>{k}</div>
                <div style={txt(44, 700, CREAM)}>{v}</div>
              </Rise>
            ))}
          </div>
        </AbsoluteFill>
      )}
    </Scene>
  );
};

/* ---------- 3 · diagrama de pago ---------- */
const X0 = 150;
const X1 = 880;
const PX = (X1 - X0) / 50; // dominio -20 … +30
const xp = (v: number) => X0 + (v + 20) * PX;
const Y0 = 1040;
const PY = 30; // px por % de rendimiento
const yp = (r: number) => Y0 - r * PY;
const SEGS = [
  {d: `M${xp(-20)},${yp(0)} L${xp(0)},${yp(0)}`, len: 20 * PX, blk: 4, color: CREAM},
  {d: `M${xp(0)},${yp(0)} L${xp(17.5)},${yp(17.5)}`, len: Math.hypot(17.5 * PX, 17.5 * PY), blk: 5, color: OCRE},
  {d: `M${xp(17.5)},${yp(17.5)} L${xp(17.5)},${yp(5.8)} L${xp(30)},${yp(5.8)}`, len: 11.7 * PY + 12.5 * PX, blk: 6, color: OCRE},
];
const S3: React.FC = () => (
  <Scene a={A[3]} b={A[8]} kind="up" out="up">
    {(lt, f) => {
      const t = f / FPS;
      const zone = spr(f, A[7] + 0.1, 20, 120, 1);
      const head = t < A[4] ? 'CAPITAL PROTEGIDO · 100 %' : 'ASÍ SE PAGA A VENCIMIENTO';
      return (
        <AbsoluteFill>
          <VLine />
          <div style={{position: 'absolute', left: 100, top: 322, ...txt(34, 600, OCRE, 0.18)}}>{head}</div>
          <div style={{position: 'absolute', left: 100, top: 372, ...txt(30, 400, 'rgba(245,243,238,0.65)')}}>Rendimiento de la nota según la variación del subyacente</div>
          <svg width={1080} height={1250} viewBox="0 0 1080 1250" style={{position: 'absolute', left: 0, top: 0}}>
            {/* zona de alza moderada */}
            <rect x={xp(0)} y={yp(20)} width={17.5 * PX} height={20 * PY} fill="rgba(179,163,105,0.14)" opacity={zone} />
            {/* ejes */}
            <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="rgba(255,255,255,0.55)" strokeWidth={2} />
            <line x1={xp(0)} y1={yp(20)} x2={xp(0)} y2={Y0} stroke="rgba(255,255,255,0.25)" strokeWidth={2} strokeDasharray="6 8" />
            <line x1={X0} y1={yp(5.8)} x2={X1} y2={yp(5.8)} stroke="rgba(255,255,255,0.18)" strokeWidth={1.5} strokeDasharray="4 8" />
            <line x1={X0} y1={yp(17.5)} x2={X1} y2={yp(17.5)} stroke="rgba(255,255,255,0.18)" strokeWidth={1.5} strokeDasharray="4 8" />
            {[
              [-20, '−20 %'],
              [0, '0 %'],
              [17.5, '+17.5 % (CAP)'],
              [30, '+30 %'],
            ].map(([v, l]) => (
              <text key={String(v)} x={xp(v as number)} y={Y0 + 46} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={26} fill="rgba(245,243,238,0.75)">{l as string}</text>
            ))}
            <text x={(X0 + X1) / 2} y={Y0 + 96} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={24} letterSpacing={3} fill="rgba(245,243,238,0.5)">VARIACIÓN DEL SUBYACENTE</text>
            <text x={X0 - 12} y={yp(0) + 9} textAnchor="end" fontFamily={FONT} fontWeight={600} fontSize={26} fill="rgba(245,243,238,0.75)">0 %</text>
            <text x={X0 - 12} y={yp(5.8) + 9} textAnchor="end" fontFamily={FONT} fontWeight={600} fontSize={26} fill="rgba(245,243,238,0.75)">5.8 %</text>
            <text x={X0 - 12} y={yp(17.5) + 9} textAnchor="end" fontFamily={FONT} fontWeight={600} fontSize={26} fill="rgba(245,243,238,0.75)">17.5 %</text>
            {/* trazo de la estructura */}
            {SEGS.map((s, i) => {
              const p = cl((t - A[s.blk] - 0.1) / 1.4);
              return <path key={i} d={s.d} fill="none" stroke={s.color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={s.len} strokeDashoffset={s.len * (1 - easeOut(p))} />;
            })}
            {/* etiquetas */}
            {t >= A[4] + 0.9 && (
              <text x={xp(-10)} y={yp(0) - 22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={CREAM} opacity={cl((t - A[4] - 0.9) / 0.4)}>CAPITAL AL 100 %</text>
            )}
            {t >= A[5] + 1.0 && (
              <text x={xp(8.5) - 30} y={yp(8.5) - 36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={OCRE} opacity={cl((t - A[5] - 1.0) / 0.4)} transform={`rotate(-34 ${xp(8.5) - 30} ${yp(8.5) - 36})`}>PARTICIPA 1 : 1</text>
            )}
            {t >= A[5] + 1.3 && (
              <g opacity={cl((t - A[5] - 1.3) / 0.4)}>
                <circle cx={xp(17.5)} cy={yp(17.5)} r={13} fill={NAVY} stroke={OCRE} strokeWidth={5} />
                <text x={xp(17.5) + 24} y={yp(17.5) - 2} textAnchor="start" fontFamily={FONT} fontWeight={700} fontSize={26} fill={OCRE}>MÁXIMO</text>
                <text x={xp(17.5) + 24} y={yp(17.5) + 32} textAnchor="start" fontFamily={FONT} fontWeight={700} fontSize={34} fill={OCRE}>17.50 %</text>
              </g>
            )}
            {t >= A[6] + 1.2 && (
              <g opacity={cl((t - A[6] - 1.2) / 0.4)}>
                <circle cx={xp(17.5)} cy={yp(5.8)} r={13} fill={OCRE} />
                <text x={xp(17.5) + 24} y={yp(5.8) + 50} textAnchor="start" fontFamily={FONT} fontWeight={700} fontSize={30} fill={OCRE}>REBATE 5.80 %</text>
                <text x={xp(17.5) + 24} y={yp(5.8) + 84} textAnchor="start" fontFamily={FONT} fontWeight={400} fontSize={24} fill="rgba(245,243,238,0.75)">si llega al CAP</text>
              </g>
            )}
            {t >= A[7] + 0.1 && (
              <text x={xp(8.75)} y={yp(20) + 34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} letterSpacing={2} fill={OCRE} opacity={zone}>ALZA MODERADA</text>
            )}
          </svg>
        </AbsoluteFill>
      );
    }}
  </Scene>
);

/* ---------- 4 · cuidados ---------- */
const S4: React.FC = () => {
  const rows = [
    ['PROTECCIÓN A VENCIMIENTO', 'El 100 % del capital se devuelve solo al final del plazo.'],
    ['RIESGO DE EMISOR', 'El pago depende del cumplimiento del emisor.'],
    ['CIERRE FINAL DEL SUBYACENTE', 'No equivale a tener la acción.'],
  ];
  return (
    <Scene a={A[8]} b={A[9]} kind="up" out="up">
      {() => (
        <AbsoluteFill>
          <VLine />
          <div style={{position: 'absolute', left: 100, top: 322, ...txt(34, 600, OCRE, 0.18)}}>LO QUE DEBES TENER PRESENTE</div>
          {rows.map(([a, b], i) => (
            <Rise key={i} at={A[8] + 0.25 + i * 0.6} dy={40} style={{position: 'absolute', left: 70, right: 190, top: 450 + i * 235}}>
              <div style={{...card, height: 200, padding: '0 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                <div style={txt(40, 700, CREAM, 0.03)}>{a}</div>
                <div style={{...txt(30, 400, 'rgba(245,243,238,0.7)'), marginTop: 10}}>{b}</div>
              </div>
            </Rise>
          ))}
        </AbsoluteFill>
      )}
    </Scene>
  );
};

/* ---------- 5 · resumen ---------- */
const S5: React.FC = () => (
  <Scene a={A[9]} b={A[10]} kind="up" out="up">
    {() => (
      <AbsoluteFill>
        <VLine />
        <div style={{position: 'absolute', left: 100, top: 322, ...txt(34, 600, OCRE, 0.18)}}>EN RESUMEN</div>
        <Rise at={A[9] + 0.15} dy={30} style={{position: 'absolute', left: 100, top: 450, right: 190}}>
          <div style={txt(76, 300, CREAM, -0.02)}>Una buena manera de</div>
          <div style={{...txt(92, 700, OCRE, -0.02), marginTop: 6}}>participar en el mercado</div>
        </Rise>
        <Rise at={A[9] + 1.6} dy={30} style={{position: 'absolute', left: 70, right: 190, top: 880}}>
          <div style={{...card, padding: '30px 44px', borderColor: OCRE_D, background: 'rgba(179,163,105,0.14)'}}>
            <div style={txt(34, 600, OCRE, 0.14)}>CAPITAL PROTEGIDO</div>
            <div style={{...txt(110, 700, CREAM, -0.02), marginTop: 6}}>100 %</div>
            <div style={{...txt(30, 400, 'rgba(245,243,238,0.75)'), marginTop: 6}}>a vencimiento, sujeto al riesgo del emisor</div>
          </div>
        </Rise>
      </AbsoluteFill>
    )}
  </Scene>
);

/* ---------- 6 · llamada a la acción genérica ---------- */
const S6: React.FC = () => (
  <Scene a={A[10]} b={NANT_TOTAL} kind="up" out="none">
    {() => (
      <AbsoluteFill>
        <VLine />
        <Rise at={A[10] + 0.1} dy={30} style={{position: 'absolute', left: 100, top: 470}}>
          <div style={txt(110, 300, CREAM, -0.02)}>Escribe</div>
        </Rise>
        <Rise at={A[10] + 0.3} dy={30} style={{position: 'absolute', left: 100, top: 610}}>
          <div style={{...txt(190, 700, NAVY, -0.02), background: OCRE, padding: '8px 52px 4px', borderRadius: 18, display: 'inline-block'}}>NOTA</div>
        </Rise>
        <Rise at={A[10] + 0.7} dy={30} style={{position: 'absolute', left: 100, top: 880}}>
          <div style={txt(48, 400, CREAM)}>para recibir más información</div>
          <div style={{...txt(48, 700, OCRE), marginTop: 8}}>sobre esta nota estructurada.</div>
        </Rise>
      </AbsoluteFill>
    )}
  </Scene>
);

export const NotaAntMain: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: NAVY}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <S1a />
      <S1b />
      <S2 />
      <S3 />
      <S4 />
      <S5 />
      <S6 />
      <Grain />
      <Frame serie="NOTAS ESTRUCTURADAS" total={NANT_TOTAL} nota={NOTA} marca={false} />
      <Captions groups={groups} keys={KEYS} y={1290} />
      {audio && <Audio src={staticFile('nota-ant/voz_mix.wav')} />}
    </AbsoluteFill>
  </Brand>
);

export const NotaAntCover: React.FC = () => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: NAVY}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <VLine />
      <div style={{position: 'absolute', left: 100, top: 322, ...txt(34, 600, OCRE, 0.18)}}>NOTAS ESTRUCTURADAS</div>
      <div style={{position: 'absolute', left: 90, top: 400, ...txt(330, 300, CREAM, -0.04), lineHeight: 0.95}}>100<span style={{fontWeight: 700, fontSize: 200}}> %</span></div>
      <div style={{position: 'absolute', left: 100, top: 760, ...txt(50, 400, CREAM)}}>de tu capital protegido y</div>
      <div style={{position: 'absolute', left: 100, top: 840, ...txt(50, 400, CREAM)}}>una ganancia máxima de</div>
      <div style={{position: 'absolute', left: 100, top: 920, ...txt(150, 700, OCRE, -0.02)}}>17.50 %</div>
      <div style={{position: 'absolute', left: 70, top: 250}}>
        <img src={staticFile('logo_blanco.png')} style={{height: 44, position: 'absolute', left: 750}} />
      </div>
      <Grain />
    </AbsoluteFill>
  </Brand>
);
