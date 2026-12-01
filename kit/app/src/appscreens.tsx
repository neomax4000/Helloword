// Pantallas recreadas de la app Actinver (vector, 390×844 lógicos) con DATOS FICTICIOS.
// Se muestran dentro de un celular completo; el dedo y el recuadro ocre marcan dónde picar.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT, FPS} from './pro';

export const SW = 390;
export const SH = 844;
const BLUE = '#0F5BDB';
const INK = '#101828';
const MUTE = '#667085';
const LINE = '#E4E7EC';
const NAVY = '#041E42';
const OCRE = '#C9B97A';

export type R = {x: number; y: number; w: number; h: number; r?: number};

// ---------- primitivas ----------
const T: React.FC<{x: number; y: number; s?: number; w?: number; c?: string; a?: 'l' | 'c' | 'r'; wd?: number; lh?: number; children: React.ReactNode; st?: React.CSSProperties}> = ({x, y, s = 14, w = 500, c = INK, a = 'l', wd, lh, children, st}) => (
  <div style={{position: 'absolute', left: a === 'c' ? x - (wd ?? 300) / 2 : a === 'r' ? x - (wd ?? 300) : x, top: y, width: wd, fontFamily: FONT, fontSize: s, fontWeight: w, color: c, textAlign: a === 'l' ? 'left' : a === 'c' ? 'center' : 'right', lineHeight: lh ? `${lh}px` : 1.25, whiteSpace: wd ? 'normal' : 'nowrap', ...st}}>{children}</div>
);
const Box: React.FC<{x: number; y: number; w: number; h: number; bg?: string; r?: number; b?: string; sh?: string; children?: React.ReactNode; st?: React.CSSProperties}> = ({x, y, w, h, bg = '#fff', r = 14, b, sh, children, st}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: bg, borderRadius: r, border: b ? `1.5px solid ${b}` : undefined, boxShadow: sh, boxSizing: 'border-box', ...st}}>{children}</div>
);
const Ico: React.FC<{d: string; x: number; y: number; s?: number; c?: string; sw?: number; fill?: string}> = ({d, x, y, s = 24, c = INK, sw = 1.8, fill = 'none'}) => (
  <svg style={{position: 'absolute', left: x, top: y}} width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const P_BACK = 'M15 5l-7 7 7 7';
const P_X = 'M6 6l12 12M18 6L6 18';
const P_SEARCH = 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5';
const P_PLUS = 'M12 5v14M5 12h14';
const P_EDIT = 'M4 20h4L19 9l-4-4L4 16v4z';
const P_CHEV = 'M9 5l7 7-7 7';

const Status: React.FC<{c?: string}> = ({c = INK}) => (
  <>
    <T x={34} y={17} s={15} w={600} c={c}>9:41</T>
    <svg style={{position: 'absolute', right: 30, top: 19}} width="62" height="14" viewBox="0 0 62 14" fill={c}>
      <rect x="0" y="9" width="3" height="5" rx="1" /><rect x="5" y="6" width="3" height="8" rx="1" /><rect x="10" y="3" width="3" height="11" rx="1" /><rect x="15" y="0" width="3" height="14" rx="1" />
      <path d="M26 5a9 9 0 0113 0l-1.6 1.7a6.7 6.7 0 00-9.8 0zM29 8.5a5 5 0 017 0l-1.6 1.7a2.8 2.8 0 00-3.8 0zM32.5 12a1.4 1.4 0 110-.1z" />
      <rect x="44" y="1" width="17" height="11" rx="3" fill="none" stroke={c} strokeWidth="1" /><rect x="45.5" y="2.5" width="12" height="8" rx="1.8" />
    </svg>
  </>
);
const Back: React.FC<{x?: boolean}> = ({x}) => (
  <>
    <Ico d={P_BACK} x={16} y={56} s={26} />
    {x && <Ico d={P_X} x={352} y={57} s={24} />}
  </>
);
const Btn: React.FC<{y: number; on?: boolean; children: string}> = ({y, on = true, children}) => (
  <Box x={16} y={y} w={358} h={46} bg={on ? BLUE : '#E4E7EC'} r={23}>
    <T x={179} y={13} s={15} w={600} c={on ? '#fff' : '#98A2B3'} a="c" wd={358}>{children}</T>
  </Box>
);
const Field: React.FC<{y: number; label?: string; v: string; cur?: boolean; max?: number; x?: boolean; right?: React.ReactNode; w?: number; focus?: boolean}> = ({y, label, v, cur, max, x, right, w = 358, focus = true}) => (
  <>
    {label && <T x={18} y={y - 24} s={13} c={MUTE}>{label}</T>}
    <Box x={16} y={y} w={w} h={48} r={10} b={focus ? BLUE : '#D0D5DD'}>
      <T x={14} y={14} s={15}>{v}{cur && <span style={{display: 'inline-block', width: 2, height: 18, background: BLUE, verticalAlign: 'middle', marginLeft: 1}} />}</T>
      {x && v && <Ico d={P_X} x={w - 32} y={14} s={18} c={MUTE} />}
      {right}
    </Box>
    {max !== undefined && <T x={374} y={y + 54} s={11} c={MUTE} a="r" wd={80}>{`${v.length}/${max}`}</T>}
  </>
);

// ---------- teclados ----------
const KEY = '#fff';
export const Numpad: React.FC<{press?: string}> = ({press}) => {
  const L: Record<string, string> = {'2': 'ABC', '3': 'DEF', '4': 'GHI', '5': 'JKL', '6': 'MNO', '7': 'PQRS', '8': 'TUV', '9': 'WXYZ'};
  const rows = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['.', '0', '⌫']];
  return (
    <Box x={0} y={560} w={SW} h={284} bg="#D3D6DC" r={0}>
      {rows.map((r, i) => r.map((k, j) => (
        <Box key={k} x={6 + j * 127} y={8 + i * 52} w={124} h={46} bg={k === '.' ? 'transparent' : press === k ? '#B8BCC4' : KEY} r={8} sh={k === '.' ? undefined : '0 1px 0 rgba(0,0,0,.3)'}>
          {k !== '.' && <T x={62} y={k === '⌫' ? 11 : 6} s={k === '⌫' ? 20 : 22} w={400} a="c" wd={124}>{k}</T>}
          {L[k] && <T x={62} y={32} s={8} w={600} a="c" wd={124} c={INK}>{L[k]}</T>}
        </Box>
      )))}
    </Box>
  );
};
export const Qwerty: React.FC<{sug?: string[]}> = ({sug = ['', '', '']}) => {
  const R1 = 'qwertyuiop'.split(''), R2 = 'asdfghjklñ'.split(''), R3 = 'zxcvbnm'.split('');
  const kw = 35, g = 4.2;
  const row = (ks: string[], y: number, off: number) => ks.map((k, i) => (
    <Box key={k} x={off + i * (kw + g)} y={y} w={kw} h={44} bg={KEY} r={6} sh="0 1px 0 rgba(0,0,0,.3)"><T x={kw / 2} y={9} s={21} w={400} a="c" wd={kw}>{k}</T></Box>
  ));
  return (
    <Box x={0} y={520} w={SW} h={324} bg="#D3D6DC" r={0}>
      <div style={{position: 'absolute', left: 0, top: 6, width: SW, display: 'flex', justifyContent: 'space-around'}}>
        {sug.map((s, i) => <div key={i} style={{fontFamily: FONT, fontSize: 15, color: INK, width: SW / 3, textAlign: 'center'}}>{s}</div>)}
      </div>
      {row(R1, 42, 3)}
      {row(R2, 94, 3)}
      <Box x={3} y={146} w={46} h={44} bg="#AEB3BC" r={6}><Ico d="M12 4l8 9h-5v7H9v-7H4z" x={11} y={10} s={24} c={INK} /></Box>
      {row(R3, 146, 58)}
      <Box x={SW - 49} y={146} w={46} h={44} bg="#AEB3BC" r={6}><Ico d="M20 6H9l-6 6 6 6h11zM13 9l5 6M18 9l-5 6" x={11} y={10} s={24} c={INK} /></Box>
      <Box x={3} y={198} w={46} h={44} bg="#AEB3BC" r={6}><T x={23} y={11} s={15} a="c" wd={46}>123</T></Box>
      <Box x={55} y={198} w={SW - 55 - 110} h={44} bg={KEY} r={6} sh="0 1px 0 rgba(0,0,0,.3)" />
      <Box x={SW - 104} y={198} w={101} h={44} bg={BLUE} r={6}><Ico d="M5 12l5 5 9-10" x={39} y={10} s={24} c="#fff" sw={2.6} /></Box>
    </Box>
  );
};

// ---------- pantallas ----------
const logoBox = (txt: string, bg: string, c = '#fff') => (
  <div style={{width: 40, height: 40, borderRadius: 20, background: bg, color: c, fontFamily: FONT, fontWeight: 800, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '0.02em'}}>{txt}</div>
);

export const ScrHome: React.FC = () => (
  <AbsoluteFill style={{background: '#fff'}}>
    <Box x={0} y={0} w={SW} h={410} r={0} bg="linear-gradient(180deg,#041E42 0%,#0A2F73 55%,#0E3C96 100%)" />
    <Status c="#fff" />
    <Box x={20} y={64} w={36} h={36} r={18} b="#fff" bg="transparent"><T x={18} y={9} s={12} w={700} c="#fff" a="c" wd={36}>AR</T></Box>
    <T x={66} y={73} s={15} w={600} c="#fff">Buenas tardes, Alex</T>
    <T x={20} y={118} s={20} w={700} c="#fff">Banco</T>
    <Box x={208} y={114} w={162} h={32} r={16} bg="rgba(255,255,255,.14)" b="rgba(255,255,255,.4)"><T x={14} y={8} s={12} w={600} c="#fff">Patrimonio total</T></Box>
    <Box x={20} y={160} w={350} h={200} r={20} bg="linear-gradient(135deg,#2A5BE0 0%,#0B2C96 100%)" sh="0 14px 30px rgba(0,0,0,.3)">
      <T x={18} y={18} s={12} w={500} c="#fff">1090 0439   TDD</T>
      <T x={18} y={88} s={11} w={600} c="#fff">Saldo disponible</T>
      <T x={18} y={106} s={26} w={700} c="#fff">$24,350.00<span style={{fontSize: 10}}> MXN</span></T>
      <div style={{position: 'absolute', right: 18, top: 86, width: 56, height: 56, borderRadius: 28, background: 'radial-gradient(circle at 35% 30%,#fff,#B8C4DC)', border: '3px solid rgba(255,255,255,.7)'}} />
      <Box x={14} y={156} w={110} h={30} r={15} bg="rgba(255,255,255,.18)"><T x={55} y={7} s={11} w={600} c="#fff" a="c" wd={110}>★ Principal</T></Box>
      <Box x={196} y={156} w={138} h={30} r={15} bg="rgba(255,255,255,.18)"><T x={69} y={7} s={11} w={600} c="#fff" a="c" wd={138}>Mis tarjetas</T></Box>
    </Box>
    <Box x={0} y={392} w={SW} h={460} r={26} bg="#fff" />
    <T x={20} y={420} s={15} w={700}>¿Qué quieres hacer hoy?</T>
    <T x={370} y={421} s={13} w={600} c={BLUE} a="r" wd={100}>Ver todo ›</T>
    {[['Transferir', 'M12 19V6M7 11l5-5 5 5M5 4h14'], ['Pagar servicios', 'M7 3h8l4 4v14H7zM10 12h6M10 16h6'], ['Consultar CLABE', 'M4 7h16v10H4zM8 11h8'], ['Ver estados de cuenta', 'M7 3h10v18H7zM10 8h4M10 12h4M10 16h4']].map(([l, d], i) => (
      <React.Fragment key={l}>
        <Box x={22 + i * 87.5 + 10} y={456} w={56} h={56} r={28} bg="#E8EEFB"><Ico d={d} x={16} y={16} s={24} c={BLUE} /></Box>
        <T x={22 + i * 87.5 + 38} y={522} s={11} w={500} a="c" wd={80} lh={13}>{l}</T>
      </React.Fragment>
    ))}
    <T x={20} y={596} s={15} w={700}>Pensados para ti</T>
    <Box x={20} y={628} w={350} h={96} r={18} bg="linear-gradient(120deg,#0A2F73,#2A5BE0)"><T x={18} y={50} s={13} w={600} c="#fff">Tu dinero merece estar protegido.</T></Box>
    <Box x={20} y={766} w={350} h={56} r={28} bg="#fff" sh="0 8px 24px rgba(16,24,40,.25)">
      <Box x={6} y={6} w={112} h={44} r={22} bg={BLUE}><T x={56} y={13} s={13} w={700} c="#fff" a="c" wd={112}>⌂ Banco</T></Box>
      <T x={174} y={18} s={12} c={MUTE} a="c" wd={100}>Inversiones</T>
      <T x={292} y={18} s={12} c={MUTE} a="c" wd={100}>Productos</T>
    </Box>
  </AbsoluteFill>
);

export const ScrMenu: React.FC = () => (
  <AbsoluteFill style={{background: '#fff'}}>
    <Status /><Back />
    <T x={20} y={118} s={22} w={700}>Transferir</T>
    <Box x={16} y={170} w={358} h={190} r={18} b={LINE} sh="0 2px 8px rgba(16,24,40,.06)">
      <Box x={18} y={22} w={46} h={46} r={23} bg="#EEF2FA"><Ico d="M4 10l8-6 8 6M6 10v8M10 10v8M14 10v8M18 10v8M4 20h16" x={11} y={11} s={24} c={BLUE} /></Box>
      <T x={80} y={36} s={15} w={500}>A otros Bancos</T><Ico d={P_CHEV} x={310} y={34} s={20} c={BLUE} />
      <Box x={18} y={104} w={46} h={46} r={23} bg="#EEF2FA"><T x={23} y={11} s={20} w={700} c={BLUE} a="c" wd={46}>A</T></Box>
      <T x={80} y={118} s={15} w={500}>A cuentas Actinver</T><Ico d={P_CHEV} x={310} y={116} s={20} c={BLUE} />
    </Box>
    <Box x={16} y={380} w={358} h={86} r={18} b={LINE} sh="0 2px 8px rgba(16,24,40,.06)">
      <Box x={18} y={20} w={46} h={46} r={23} bg="#EEF2FA"><Ico d="M12 12a4 4 0 100-8 4 4 0 000 8zM5 20a7 7 0 0114 0" x={11} y={11} s={24} c={BLUE} /></Box>
      <T x={80} y={34} s={15} w={500}>Administrar mis contactos</T><Ico d={P_CHEV} x={310} y={32} s={20} c={BLUE} />
    </Box>
    <Box x={16} y={490} w={358} h={90} r={18} bg="#E8EEFB">
      <T x={92} y={20} s={14} w={700}>Paga tus tarjetas a tiempo</T>
      <T x={92} y={42} s={11} c={MUTE} wd={240} lh={14}>Paga tus tarjetas de crédito desde nuestra app.</T>
      <Box x={18} y={22} w={56} h={44} r={8} bg={BLUE} />
    </Box>
  </AbsoluteFill>
);

const CONTACTOS: [string, string, string, string, string][] = [
  ['BBVA', '#0B5CAB', 'Mamá BBVA', 'Rosa Díaz Soto', '*3320'],
  ['BBVA', '#0B5CAB', 'Renta depto', 'Luis Pérez Gil', '*1770'],
  ['SAN', '#E11D2A', 'Gimnasio', 'Fit Center SA', '*5039'],
  ['HSBC', '#DB0011', 'Hermana HSBC', 'Elena Ruiz Mora', '*9427'],
];
export const ScrQuien: React.FC<{buscar?: boolean}> = () => (
  <AbsoluteFill style={{background: '#fff'}}>
    <Status /><Back />
    <T x={18} y={116} s={18} w={700}>¿A quién quieres transferirle?</T>
    <Box x={16} y={160} w={358} h={46} r={10} b={BLUE}><T x={14} y={13} s={14} c={MUTE}>Buscar</T><Ico d={P_SEARCH} x={322} y={12} s={22} c={BLUE} /></Box>
    <T x={18} y={224} s={12} c={INK} wd={340} lh={16}>Si no encuentras el contacto, podría estar guardado en otra cuenta.</T>
    <Ico d={P_PLUS} x={22} y={292} s={20} c={BLUE} /><Box x={20} y={289} w={26} h={26} r={13} b={BLUE} bg="transparent" />
    <T x={58} y={292} s={14} w={600} c={BLUE}>Nuevo contacto</T>
    <Box x={16} y={336} w={358} h={1} r={0} bg={LINE} />
    {CONTACTOS.map(([lg, col, n, s, a], i) => (
      <React.Fragment key={n}>
        <div style={{position: 'absolute', left: 20, top: 366 + i * 76}}>{logoBox(lg, col)}</div>
        <T x={74} y={369 + i * 76} s={14} w={700}>{n}</T>
        <T x={74} y={390 + i * 76} s={12} c={MUTE}>{s}</T>
        <T x={372} y={380 + i * 76} s={12} c={MUTE} a="r" wd={80}>{a}</T>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);

export const ScrNumero: React.FC<{v: string}> = ({v}) => {
  const ok = v.length >= 18;
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <Status /><Back />
      <T x={18} y={112} s={18} w={700} wd={350} lh={24}>¿Cuál es el número de tarjeta de débito, CLABE o número de celular?</T>
      <T x={18} y={176} s={12} c={MUTE}>Escribe de 10 a 18 dígitos</T>
      <Field y={198} v={v} cur w={302} right={null} />
      <Box x={326} y={198} w={48} h={48} r={10} bg={BLUE}><Ico d="M12 12a4 4 0 100-8 4 4 0 000 8zM5 20a7 7 0 0114 0" x={12} y={12} s={24} c="#fff" /></Box>
      <Btn y={496} on={ok}>Continuar</Btn>
      <Numpad />
    </AbsoluteFill>
  );
};

export const ScrContacto: React.FC<{name: string; chk: boolean; alias: string; aliasOn: boolean; dim?: boolean; kb?: boolean}> = ({name, chk, alias, aliasOn, dim, kb = true}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    <Status /><Back x />
    <T x={18} y={100} s={18} w={700}>¿Cuáles son los datos de tu contacto?</T>
    <div style={{position: 'absolute', left: 20, top: 146}}>{logoBox('BBVA', '#0B5CAB')}</div>
    <T x={74} y={158} s={15} w={500}>0121 8001 2345 6789 01</T>
    <Field y={232} label="Nombre completo" v={name} cur={!aliasOn && name !== 'María López'} x max={40} focus={!aliasOn} />
    <Box x={16} y={316} w={358} h={64} r={12} b={LINE}>
      <Box x={16} y={20} w={24} h={24} r={6} bg={chk ? BLUE : '#fff'} b={chk ? BLUE : '#98A2B3'}>{chk && <Ico d="M5 12l5 5 9-10" x={2} y={2} s={20} c="#fff" sw={3} />}</Box>
      <T x={54} y={13} s={14} w={600}>Guardar contacto</T>
      <T x={54} y={35} s={11} c={MUTE}>Ahorra tiempo en tu próxima operación.</T>
    </Box>
    {chk && <Field y={420} label="Alias" v={alias} cur={aliasOn} x max={40} focus={aliasOn} />}
    <Btn y={470} on={name.length > 3 && (!chk || alias.length > 0)}>Continuar</Btn>
    {kb && <Qwerty sug={aliasOn ? ['"Renta"', 'Rentas', 'Rentar'] : ['', '', '']} />}
    {dim && <Box x={0} y={0} w={SW} h={SH} r={0} bg="rgba(16,24,40,.55)" />}
  </AbsoluteFill>
);

export const ScrLimite: React.FC<{v: string}> = ({v}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    <ScrContacto name="María López" chk alias="Renta" aliasOn={false} dim kb={false} />
    <Box x={0} y={330} w={SW} h={240} r={0} bg="#fff" st={{borderRadius: '22px 22px 0 0'}}>
      <T x={20} y={22} s={16} w={700}>Límite de transferencia</T>
      <T x={20} y={52} s={12} c={MUTE} wd={350} lh={16}>Establece el límite diario a transferir a tu nueva cuenta registrada, podrás editarlo después en el administrador de cuentas.</T>
      <Field y={106} v={`$ ${v}`} cur w={358} />
      <Btn y={170}>Confirmar</Btn>
    </Box>
    <Numpad />
  </AbsoluteFill>
);

export const ScrPin: React.FC<{n: number}> = ({n}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    <Box x={0} y={0} w={SW} h={SH} r={0} bg="rgba(16,24,40,.5)" />
    <Box x={0} y={44} w={SW} h={110} r={0} bg={NAVY} st={{borderRadius: '24px 24px 0 0'}}>
      <T x={195} y={52} s={19} w={500} c="#fff" a="c" wd={390}>ActiPass</T>
      <Box x={340} y={50} w={26} h={26} r={13} bg="#fff"><Ico d={P_X} x={5} y={5} s={16} c={NAVY} sw={2.6} /></Box>
    </Box>
    <Box x={0} y={154} w={SW} h={400} r={0} bg="#fff" />
    <T x={195} y={210} s={16} w={700} a="c" wd={390}>Solicitud de token digital</T>
    <T x={195} y={262} s={12} c={MUTE} a="c" wd={390}>Ingresa tu PIN</T>
    {[0, 1, 2, 3].map((i) => (
      <Box key={i} x={115 + i * 44} y={286} w={36} h={44} r={6} b={i === n ? BLUE : '#98A2B3'} bg="#fff"><T x={18} y={i < n ? 13 : 9} s={i < n ? 22 : 18} a="c" wd={36}>{i < n ? '•' : ''}</T></Box>
    ))}
    <T x={195} y={352} s={13} w={600} c={BLUE} a="c" wd={390}>Olvidé mi PIN</T>
    <T x={195} y={396} s={11} c={MUTE} a="c" wd={390}>Tu token digital se genera…</T>
    <Box x={0} y={512} w={195} h={48} r={0} bg="#E7EAF0"><T x={97} y={14} s={14} w={600} a="c" wd={195}>Borrar</T></Box>
    <Box x={195} y={512} w={195} h={48} r={0} bg={n === 4 ? NAVY : '#E7EAF0'}><T x={97} y={14} s={14} w={600} a="c" wd={195} c={n === 4 ? '#fff' : INK}>Validar</T></Box>
    <Numpad />
  </AbsoluteFill>
);

export const ScrMonto: React.FC<{v: string}> = ({v}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    <Status /><Back x />
    <T x={18} y={116} s={17} w={700}>¿Cuánto quieres transferir?</T>
    <T x={195} y={250} s={46} w={700} c={BLUE} a="c" wd={390}>{`$${v}`}<span style={{fontSize: 28}}>.00</span></T>
    <T x={195} y={330} s={13} a="c" wd={390}>Disponible en “Sin Alias”</T>
    <T x={195} y={352} s={13} w={600} a="c" wd={390}>$24,350.00</T>
    <Btn y={496} on={v !== '0'}>Continuar</Btn>
    <Numpad />
  </AbsoluteFill>
);

export const ScrResumen: React.FC<{concepto?: string; ref?: string; dim?: boolean}> = ({concepto = 'Transferencia Interbancaria', ref = '0000001', dim}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    <Status /><Back />
    <T x={18} y={112} s={15} w={700} wd={350}>Vas a transferir <span style={{color: BLUE}}>$500.00</span> a María López</T>
    <T x={18} y={180} s={14} w={700}>Cuenta origen</T>
    <T x={18} y={202} s={12} c={BLUE}>Sin Alias - 1234567</T>
    <T x={18} y={252} s={14} w={700}>Cuenta destino</T>
    <Box x={138} y={250} w={116} h={22} r={11} bg="#EAF1FF"><T x={58} y={4} s={9} w={600} c={BLUE} a="c" wd={116}>Contacto guardado ✓</T></Box>
    <T x={18} y={274} s={12} c={BLUE}>BBVA *8901 - Renta</T>
    <T x={18} y={330} s={14} w={700}>Concepto</T><T x={18} y={352} s={12} c={BLUE}>{concepto}</T><Ico d={P_EDIT} x={340} y={338} s={20} c={BLUE} />
    <T x={18} y={404} s={14} w={700}>Referencia</T><T x={18} y={426} s={12} c={BLUE}>{ref}</T><Ico d={P_EDIT} x={340} y={412} s={20} c={BLUE} />
    <T x={18} y={478} s={14} w={700}>Fecha</T><T x={18} y={500} s={12} c={BLUE}>1 diciembre 2026</T><Ico d={P_EDIT} x={340} y={486} s={20} c={BLUE} />
    <T x={195} y={728} s={13} w={600} c={BLUE} a="c" wd={390}>Editar monto</T>
    <Btn y={766}>Confirmar transferencia</Btn>
    {dim && <Box x={0} y={0} w={SW} h={SH} r={0} bg="rgba(16,24,40,.55)" />}
  </AbsoluteFill>
);

export const ScrModalTexto: React.FC<{title: string; v: string; max: number; num?: boolean; concepto?: string; ref?: string}> = ({title, v, max, num, concepto, ref}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    <ScrResumen dim concepto={concepto} ref={ref} />
    <Box x={0} y={num ? 340 : 330} w={SW} h={num ? 220 : 190} r={0} bg="#fff" st={{borderRadius: '22px 22px 0 0'}}>
      <T x={20} y={22} s={15} w={700}>{title}</T>
      <Field y={58} v={v} cur w={358} max={max} />
      <Btn y={num ? 132 : 128}>Confirmar</Btn>
    </Box>
    {num ? <Numpad /> : <Qwerty />}
  </AbsoluteFill>
);

export const ScrExito: React.FC = () => (
  <AbsoluteFill style={{background: '#F4F6FA'}}>
    <Box x={0} y={0} w={SW} h={290} r={0} bg={NAVY} />
    <Status c="#fff" />
    <Box x={168} y={78} w={54} h={54} r={27} bg="#2E7BF0"><T x={27} y={10} s={28} w={700} c="#fff" a="c" wd={54}>$</T></Box>
    <T x={195} y={150} s={15} w={600} c="#fff" a="c" wd={390}>Transferencia exitosa</T>
    <T x={195} y={180} s={38} w={700} c="#fff" a="c" wd={390}>$500<span style={{fontSize: 22}}>.00</span></T>
    <T x={195} y={240} s={12} c="#fff" a="c" wd={390}>01 diciembre 2026 - 14:46 h</T>
    <Box x={16} y={310} w={358} h={130} r={16} bg="#fff">
      <T x={80} y={22} s={14} w={700}>Origen</T><T x={80} y={44} s={11} c={MUTE}>Alex Ramos Díaz / 1234567</T>
      <T x={80} y={82} s={14} w={700}>Destino</T><T x={80} y={104} s={11} c={MUTE}>María López / **8901</T>
      <T x={18} y={34} s={11} w={500} c={NAVY}>Actinver</T>
    </Box>
    <Box x={16} y={456} w={358} h={246} r={16} bg="#fff">
      <T x={18} y={18} s={14} w={700}>Concepto</T><T x={18} y={40} s={11} c={MUTE}>Pago de renta</T>
      <T x={18} y={72} s={14} w={700}>Referencia</T><T x={18} y={94} s={11} c={MUTE}>0112226</T>
      <T x={18} y={126} s={14} w={700}>Folio</T><T x={18} y={148} s={11} c={MUTE}>00000000000012345678</T>
      <T x={18} y={180} s={14} w={700}>Clave de rastreo</T><T x={18} y={202} s={11} c={MUTE}>2026120140123456789012345678</T>
    </Box>
    <Box x={16} y={766} w={170} h={46} r={23} bg={BLUE}><T x={85} y={13} s={14} w={700} c="#fff" a="c" wd={170}>⇪ Compartir</T></Box>
    <Box x={204} y={766} w={170} h={46} r={23} bg="#DDE7FB"><T x={85} y={13} s={14} w={700} c={BLUE} a="c" wd={170}>Listo</T></Box>
  </AbsoluteFill>
);

// ---------- celular completo + dedo ----------
export const PHONE_S = 1.18;
export const PW = Math.round(SW * PHONE_S);
export const PH = Math.round(SH * PHONE_S);

export const Dedo: React.FC<{t: number; rect: R; at: number}> = ({t, rect, at}) => {
  const cx = rect.x + rect.w * 0.55, cy = rect.y + rect.h * 0.55;
  const k = Math.max(0, Math.min(1, (t - (at - 0.9)) / 0.7));
  const e = 1 - Math.pow(1 - k, 3);
  const px = cx + (1 - e) * 70, py = cy + (1 - e) * 130;
  const press = t >= at ? Math.min(1, (t - at) / 0.5) : 0;
  const vis = t > at - 1.0 && t < at + 0.7 ? 1 : 0;
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  if (t > at + 0.7 || t < at - 1.3) return null;
  return (
    <>
      <div style={{position: 'absolute', left: rect.x - 5, top: rect.y - 5, width: rect.w + 10, height: rect.h + 10, borderRadius: (rect.r ?? 12) + 5, border: `3.5px solid ${OCRE}`, boxShadow: `0 0 ${12 + 10 * pulse}px ${OCRE}`, opacity: t < at ? 0.75 + 0.25 * pulse : Math.max(0, 1 - press)}} />
      {press > 0 && <div style={{position: 'absolute', left: cx - 30, top: cy - 30, width: 60, height: 60, borderRadius: 30, border: `4px solid ${OCRE}`, transform: `scale(${0.4 + press * 1.4})`, opacity: 1 - press}} />}
      <div style={{position: 'absolute', left: px - 22, top: py - 22, width: 44, height: 44, borderRadius: 22, background: 'rgba(255,255,255,.55)', border: '3px solid rgba(255,255,255,.95)', boxShadow: '0 6px 16px rgba(0,0,0,.35)', transform: `scale(${1 - 0.18 * Math.min(1, press * 3) * (press < 1 ? 1 : 0)})`, opacity: vis}} />
    </>
  );
};

export const PhoneShell: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'relative', width: PW + 28, height: PH + 28, borderRadius: 72, background: 'linear-gradient(145deg,#2B2F38,#0C0E12)', boxShadow: '0 50px 100px rgba(0,0,0,.6), inset 0 0 0 3px #4A4F5A'}}>
    <div style={{position: 'absolute', left: 14, top: 14, width: PW, height: PH, borderRadius: 58, overflow: 'hidden', background: '#fff'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, transform: `scale(${PHONE_S})`, transformOrigin: 'top left', overflow: 'hidden'}}>{children}</div>
      <div style={{position: 'absolute', left: PW / 2 - 56, top: 12, width: 112, height: 33, borderRadius: 17, background: '#000'}} />
      <div style={{position: 'absolute', left: PW / 2 - 70, bottom: 9, width: 140, height: 5, borderRadius: 3, background: 'rgba(16,24,40,.75)'}} />
    </div>
  </div>
);
